/* JOKOEN TXOKOA — erabilera-estatistikak.
   Aktibatu soilik Firestore-ko baimenak eta ikastetxeko pribatutasun-irizpideak egiaztatu ondoren.
   Ez da ezizenik, emaitzarik, ikastetxerik, PINik edo erabiltzaile-IDrik gordetzen gertaeretan.
   Firebase Authentication-ek identitate teknikoa erabiltzen du.
*/
(function(){
"use strict";
if(window.JT_USAGE_LOADED)return;
window.JT_USAGE_LOADED=true;
const PILOT=location.pathname.endsWith("/NOR_DA_NOR_12_GALDERA_PROBA.html")&&new URLSearchParams(location.search).get("jt_usage_test")==="1";
if(location.protocol!=="https:")return;
const script=document.currentScript;if(!script?.src)return;
const root=new URL(".",script.src);
const page=location.pathname.split("/").pop();
if(!["sarrerak.html","argi_ikaslea.html","NOR_DA_NOR_12_GALDERA_PROBA.html"].includes(page))return;
try{if(window.parent!==window&&window.parent.location.origin===location.origin&&["sarrerak.html","argi_ikaslea.html"].includes(window.parent.location.pathname.split("/").pop()))return}catch(e){}
const valid=new Set(["argi","nor","panel","trivial","bingo","letren"]);
let connection=null,queue=Promise.resolve();const last=new Map();
async function connect(){
 if(!connection)connection=(async()=>{
  await import(new URL("V02_JOKOAK/IRAKURKETA_PARTEKATUA/firebase-config.js",root).href);
  const [appApi,authApi,dbApi]=await Promise.all([
    import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js"),
    import("https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js"),
    import("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js")]);
  const app=appApi.getApps().find(x=>x.name==="jt-usage")||appApi.initializeApp(window.IP_FIREBASE_CONFIG,"jt-usage");
  return {db:dbApi.getFirestore(app),api:dbApi,app,authApi};
 })().catch(e=>{connection=null;throw e});
 return connection;
}
function event(game){
 if(!valid.has(game))return;
 const now=Date.now();if(now-(last.get(game)||0)<1500)return;last.set(game,now);
 const id=crypto.randomUUID?.();if(!id)return;
 queue=queue.then(async()=>{try{const {db,api,app,authApi}=await connect();const settings=await api.getDocFromServer(api.doc(db,"jt_usage_settings","config"));if(!settings.exists()||settings.data().enabled!==true||(!PILOT&&settings.data().general!==true))return;const auth=authApi.getAuth(app);await authApi.setPersistence(auth,authApi.browserSessionPersistence);await auth.authStateReady();if(!auth.currentUser)await authApi.signInAnonymously(auth);if(!auth.currentUser?.isAnonymous)return;await api.setDoc(api.doc(db,"jt_usage",game,"events",id),{createdAt:api.serverTimestamp()})}catch(e){/* Never interrupt a game. */}});
}
function watch(el,test,game,initial=false){
 if(!el)return;let old=test(el);
 if(initial&&old)event(game);
 new MutationObserver(()=>{const on=test(el);if(on&&!old)event(game);old=on}).observe(el,{attributes:true,attributeFilter:["class","style","hidden"]});
}
function install(){
 if(page==="sarrerak.html"){
  const frames={jtArgiGame:"argi",jtNorGame:"nor",jtPanelGame:"panel",jtTrivialGame:"trivial",jtBingoGame:"bingo",jtRealGame:"letren"};
  const attached=new Set();
  const scan=()=>{for(const [id,game] of Object.entries(frames)){const el=document.getElementById(id);if(el&&!attached.has(el)){attached.add(el);watch(el,x=>x.style.display==="block"&&!x.hidden,game,true)}}};
  scan();const observer=new MutationObserver(scan);observer.observe(document.body,{childList:true,subtree:true});window.addEventListener("load",scan,{once:true});
 }else if(page==="argi_ikaslea.html"){
  watch(document.getElementById("launchScreen"),x=>x.classList.contains("is-hidden"),"argi",true);
 }else if(page==="NOR_DA_NOR_12_GALDERA_PROBA.html"){
  watch(document.getElementById("game"),x=>!x.classList.contains("hidden")&&!x.hidden,"nor",true);
 }
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",install,{once:true});else install();
})();
