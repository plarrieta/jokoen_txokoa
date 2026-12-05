/* Jokoen Txokoa: ikasleen pantaila osoko kontrola. */
(()=>{
'use strict';
let active=false, count=0, outside=false, overlay, target, info, button, lastFocus;
function valid(){return !!document.fullscreenElement && !document.hidden;}
function refresh(){
 if(!active)return;
 const bad=!valid();
 if(bad&&!outside){count++;outside=true;}
 if(!bad)outside=false;
 if(bad && overlay.hidden)lastFocus=document.activeElement;
 overlay.hidden=!bad;
 for(const el of target)el.inert=bad;
 info.textContent='Pantaila osotik irteteak: '+count;
 if(bad&&!document.hidden)button.focus();
 else if(!bad&&lastFocus){lastFocus.focus();lastFocus=null;}
}
async function request(){
 try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen();return !!document.fullscreenElement;}
 catch(e){return false;}
}
function start(){
 if(active)return;
 target=Array.from(document.body.children).filter(el=>!['SCRIPT','STYLE','LINK'].includes(el.tagName));
 overlay=document.createElement('section');overlay.hidden=true;
 overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');
 overlay.setAttribute('aria-label','Pantaila osoaren kontrola');
 overlay.style.cssText='position:fixed;inset:0;z-index:2147483647;background:#071225;color:white;align-items:center;justify-content:center;text-align:center;padding:24px;';
 const css=document.createElement('style');css.textContent='#jt-fullscreen-guard:not([hidden]){display:flex}#jt-fullscreen-guard[hidden]{display:none!important}';
 document.head.append(css);overlay.id='jt-fullscreen-guard';
 overlay.innerHTML='<div style="max-width:620px"><h1 style="color:#ffd05c">PANTAILA OSORA ITZULI</h1><p>Jokoan jarraitzeko, pantaila osoa aktibatu behar duzu.</p><button type="button" style="font:inherit;padding:16px;background:#15803d;color:white;border:2px solid white;border-radius:8px;cursor:pointer">PANTAILA OSORA ITZULI</button><p aria-live="polite"></p><small>Irteerak ez dira berez iruzurraren froga.</small></div>';
 document.body.append(overlay);button=overlay.querySelector('button');info=overlay.querySelector('[aria-live]');
 button.onclick=async()=>{if(!await request())info.textContent='Nabigatzaileak ez du pantaila osoa baimendu. Eskatu laguntza irakasleari.';else refresh();};
 active=true;count=0;outside=!valid();refresh();
}
function stop(){if(!active)return;active=false;for(const el of target)el.inert=false;overlay.remove();if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});}
document.addEventListener('fullscreenchange',refresh);document.addEventListener('visibilitychange',refresh);
window.JTScreenGuard={request,start,stop,get count(){return count;}};
})();