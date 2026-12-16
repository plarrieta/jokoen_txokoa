// dictionary-eu 4.0.0 (GPL-2.0); Espells 0.4.1 (MPL-2.0).
// The parent stays responsive while the nested worker parses the morphological rules.
const norm=w=>String(w).normalize("NFC").toLocaleLowerCase("eu");
const bases=["https://cdn.jsdelivr.net/npm/dictionary-eu@4.0.0/","https://unpkg.com/dictionary-eu@4.0.0/"];
async function getFile(name){const errors=[];for(const base of bases){try{const r=await fetch(base+name,{signal:AbortSignal.timeout(20000)});if(!r.ok)throw Error("HTTP "+r.status);const t=await r.text();if(t.length<10000)throw Error("Fitxategi txikiegia");return t}catch(e){errors.push(String(e.message||e))}}throw Error(name+": "+errors.join(" / "))}
function parseEntries(d){const lines=d.replace(/^\uFEFF/,"").split(/\r?\n/);if(!/^\s*\d+\s*$/.test(lines.shift()||""))throw Error("DIC formatua");const set=new Set();for(const line of lines){const word=line.trim().split(/[\/\s]/)[0];if(/^[a-zñ]+$/i.test(word))set.add(norm(word))}if(set.size<1000)throw Error("DIC osatu gabe");return set}
const params=new URL(self.location.href).searchParams;
if(params.get("engine")==="1"){
 let engine=null,started=false;
 const valid=(instance,w)=>{const r=instance.lookup(norm(w));return r.correct===true&&r.forbidden!==true&&r.warn!==true};
 self.onmessage=async e=>{const m=e.data||{};if(m.type==="init"&&!started){started=true;try{
  postMessage({type:"progress",stage:"AFF arauak deskargatzen"});
  const aff=await getFile("index.aff");let last;
  for(const url of ["https://cdn.jsdelivr.net/npm/espells@0.4.1/+esm","https://esm.sh/espells@0.4.1?bundle"]){
   try{postMessage({type:"progress",stage:"Espells motorra kargatzen"});const mod=await import(url);const Espells=mod.Espells||mod.default?.Espells;if(typeof Espells!=="function")throw Error("Espells esportazioa ez dago erabilgarri");
    postMessage({type:"progress",stage:"Arau morfologikoak interpretatzen"});
    const candidate=new Espells({aff,dic:m.dic});
    const tests=[["etxe",true],["mendi",true],["etxean",true],["mendian",true],["zzzqqqzzz",false]];
    if(!tests.every(([w,expected])=>valid(candidate,w)===expected))throw Error("Oinarrizko hitzen proba huts egin du");
    engine=candidate;postMessage({type:"engineReady"});return;
   }catch(e){last=e}
  }throw last||Error("Espells ez dago erabilgarri");
 }catch(e){postMessage({type:"engineError",detail:String(e.message||e)})}}
 else if(m.type==="check"&&engine){try{postMessage({type:"results",id:m.id,mode:"full",results:m.words.map(word=>({word,valid:valid(engine,word)}))})}catch(e){postMessage({type:"engineError",detail:String(e.message||e)})}}};
}else{
 let entries=null,child=null,mode="entries",timer=null;
 function limited(detail){clearTimeout(timer);child?.terminate();child=null;mode="entries";postMessage({type:"limited",detail:String(detail||"Hitz-zerrendaren egiaztapena")})}
 function startEngine(dic){try{const url=new URL(self.location.href);url.searchParams.set("engine","1");url.searchParams.delete("entries");const current=new Worker(url,{type:"module"});child=current;
 timer=setTimeout(()=>limited("Motor osoaren karga-denbora gaindituta"),60000);
 current.onerror=e=>{if(child!==current)return;const detail=e.message||"Motorreko errorea";if(mode==="full"){clearTimeout(timer);child?.terminate();child=null;mode="entries";postMessage({type:"checkError",detail})}else limited(detail)};
 current.onmessage=e=>{if(child!==current)return;const m=e.data||{};if(m.type==="progress"){postMessage(m)}else if(m.type==="engineReady"){clearTimeout(timer);mode="full";postMessage({type:"ready",mode,count:entries.size})}else if(m.type==="engineError"){if(mode==="full"){clearTimeout(timer);child?.terminate();child=null;mode="entries";postMessage({type:"checkError",detail:m.detail})}else limited(m.detail)}else if(m.type==="results"&&mode==="full")postMessage(m)};
 current.postMessage({type:"init",dic});
 }catch(e){limited(e.message||e)}}
 self.onmessage=e=>{const {id,words}=e.data||{};if(!entries||!Array.isArray(words))return;if(mode==="full"&&child){child.postMessage({type:"check",id,words});return}postMessage({type:"results",id,mode:"entries",results:words.map(word=>({word,valid:entries.has(norm(word))}))})};
 (async()=>{try{postMessage({type:"progress",stage:"DIC deskargatzen"});const d=await getFile("index.dic");entries=parseEntries(d);postMessage({type:"ready",mode:"entries",count:entries.size});if(params.get("entries")==="1"){limited("Hitz-zerrendaren egiaztapena");return}startEngine(d)}catch(e){postMessage({type:"error",detail:String(e.message||e)})}})();
}
