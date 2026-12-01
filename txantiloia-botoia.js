/* JOKOEN TXOKOA — soilik XLSX txantiloia deskargatzeko esteka.
   Ez du jokoen logika, Firebase, bankua edo estilo orokorra aldatzen. */
(()=>{
 'use strict';
 const templates=[
  'adibideak/ARGI_UNITATEA_TXANTILOIA_XLSX.xlsx',
  'adibideak/PANEL_EZKUTUAK_TXANTILOIA_XLSX_PROBA01.xlsx',
  'adibideak/NOR_DA_NOR_TXANTILOIA_GALDERAK_XLSX.xlsx',
  'adibideak/TRIVIAL_TXANTILOIA_XLSX_PROBA01.xlsx',
  'adibideak/BINGO_TXANTILOIA_XLSX_PROBA01.xlsx',
  'adibideak/LETREN_ERAZTUNAK_TXANTILOIA_XLSX.xlsx',
  null,
  'adibideak/IRAKURKETA_PARTEKATUA_TXANTILOIA_XLSX.xlsx'
 ];
 const source=document.currentScript?.src||location.href;
 const link=document.createElement('a');
 link.id='jt-txantiloia-soilik';
 link.textContent='TXANTILOIA DESKARGATU';
 link.style.cssText='display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;min-height:44px;padding:10px 14px;margin:6px 0;border:2px solid #65d8ff;border-radius:8px;background:#134b64;color:#fff;text-decoration:none;font:800 12px Consolas,monospace;text-align:center;max-width:100%;';
 function which(){
   const nav=[...document.querySelectorAll('#nav button')];
   const i=nav.findIndex(b=>b.classList.contains('active')||b.getAttribute('aria-pressed')==='true');
   if(i>=0)return i;
   const q=new URLSearchParams(location.search).get('jokoa');
   return q!==null&&/^[0-7]$/.test(q)?Number(q):0;
 }
 function visible(el){return !!el&&!el.hidden&&getComputedStyle(el).display!=='none';}
 function refresh(){
   const i=which();
   if(!templates[i]){link.remove();return;}
   const tabs=document.querySelector('#jtBankPilot .jt-bank-tabs');
   const material=document.getElementById('material');
   const config=document.querySelector('.config');
   const target=document.getElementById('jtUnifiedButtons') || (visible(tabs)&&visible(tabs.closest('#jtBankPilot'))?tabs:visible(material)?material:config);
   if(!target)return;
   const href=new URL(templates[i],source).href;
   if(link.href!==href)link.href=href;
   if(!link.hasAttribute('download'))link.setAttribute('download','');
   if(link.parentElement!==target){
     if(target===config&&config.querySelector('.actions'))config.insertBefore(link,config.querySelector('.actions'));
     else target.appendChild(link);
   }
 }
 let pending=false;
 function queue(){
   if(pending)return;
   pending=true;
   requestAnimationFrame(()=>{pending=false;refresh();});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',refresh,{once:true});
 else refresh();
 const start=()=>new MutationObserver(queue).observe(document.documentElement,{
   subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden','aria-pressed']
 });
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});
 else start();
 document.addEventListener('click',queue,true);
})();
