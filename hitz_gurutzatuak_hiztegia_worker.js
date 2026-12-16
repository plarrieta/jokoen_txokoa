// Xuxen-derived dictionary-eu 4.0.0 (GPL-2.0); nspell 2.1.5 (MIT).
// Dictionary files are loaded unchanged from the CDN. Words are checked in this worker.
let checker=null;
async function init(){
 const base="https://cdn.jsdelivr.net/npm/dictionary-eu@4.0.0/";
 const [module,aff,dic]=await Promise.all([import("https://cdn.jsdelivr.net/npm/nspell@2.1.5/+esm"),fetch(base+"index.aff"),fetch(base+"index.dic")]);
 if(!aff.ok||!dic.ok)throw Error("Hiztegiaren fitxategiak ezin dira kargatu.");
 const [a,d]=await Promise.all([aff.text(),dic.text()]);
 if(!a.includes("SFX")||!/^\s*\d+/.test(d))throw Error("Hiztegiaren formatua baliogabea.");
 checker=module.default(a,d);
 if(!checker.correct("etxe")||!checker.correct("mendi")||checker.correct("zzzqqqzzz"))throw Error("Hiztegiaren hasierako proba huts egin du.");
}
const ready=init().then(()=>{postMessage({type:"ready"});return true}).catch(()=>{postMessage({type:"error"});return false});
self.onmessage=async e=>{const {id,words}=e.data||{};if(!Array.isArray(words)||!await ready)return;try{postMessage({type:"results",id,results:words.map(word=>({word,valid:checker.correct(String(word).normalize("NFC").toLocaleLowerCase("eu"))}))})}catch{postMessage({type:"checkError",id})}};
