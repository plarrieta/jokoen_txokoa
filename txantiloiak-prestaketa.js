/* PROBA58: Prestaketa bateratuko txantiloi-botoia.
   Ez aldatu Firebase, jokoko kontrolak edo XLSX inportatzailea. */
(() => {
  'use strict';
  // Resolve downloads beside this module, never against an unrelated <base> tag.
  const moduleBase = document.currentScript?.src || document.baseURI;
  const files=[
    'adibideak/ARGI_UNITATEA_TXANTILOIA_XLSX.xlsx',
    'adibideak/PANEL_EZKUTUAK_TXANTILOIA_XLSX_PROBA01.xlsx',
    'adibideak/NOR_DA_NOR_TXANTILOIA_XLSX_PROBA01.xlsx',
    'adibideak/TRIVIAL_TXANTILOIA_XLSX_PROBA01.xlsx',
    'adibideak/BINGO_TXANTILOIA_XLSX_PROBA01.xlsx',
    'adibideak/LETREN_ERAZTUNAK_TXANTILOIA_XLSX.xlsx',
    null,
    'adibideak/IRAKURKETA_PARTEKATUA_TXANTILOIA_XLSX.xlsx'
  ];
  const btn = document.createElement('a');
  btn.id='jt-txantiloia-proba58';
  btn.className='jt-txantiloia-proba58';
  btn.textContent='TXANTILOIA DESKARGATU';
  btn.setAttribute('aria-label','Joko honen XLSX txantiloia deskargatu edo azalpena ikusi');
  function gameIndex() {
    const all=[...document.querySelectorAll('#nav button')];
    const a=all.findIndex(b=>b.classList.contains('active')||b.getAttribute('aria-pressed')==='true');
    if(a>=0)return a;
    const q=new URLSearchParams(location.search).get('jokoa');
    const n=Number(q);return q!==null && Number.isInteger(n) && n>=0 && n<8?n:0;
  }
  function update() {
    const i=gameIndex();
    const isExample=false;
    const isLiveDefinition=i===6;
    const destination=files[i] || 'txantiloiak.html#jokoa-'+i;
    const href=new URL(destination,moduleBase).href;
    if(btn.href!==href)btn.href=href;
    if(files[i]){
      if(!btn.hasAttribute('download'))btn.setAttribute('download','');
    }else if(btn.hasAttribute('download')){
      btn.removeAttribute('download');
    }
    const label=isLiveDefinition?'TXANTILOIAK · AZALPENA':
      isExample?'ADIBIDEA DESKARGATU':'TXANTILOIA DESKARGATU';
    if(btn.textContent!==label)btn.textContent=label;
    const info=isLiveDefinition?'Definizioak zuzenean sortzen dira jolasean; ez du XLSX kargarik behar.':
      isExample?'XLSX adibidea deskargatu; ez da txantiloi huts egiaztatua.':
      'Joko honen XLSX txantiloia deskargatu.';
    if(btn.getAttribute('aria-label')!==info)btn.setAttribute('aria-label',info);
    if(btn.title!==info)btn.title=info;
    const bank=document.getElementById('jtBankPilot');
    const tabs=bank && !bank.hidden && bank.querySelector('.jt-bank-tabs');
    const material=document.getElementById('material');
    const config=document.querySelector('.config');
    const target=tabs || ((i===6 || (material && getComputedStyle(material).display==='none'))?config:material);
    if(!target) return;
    if(btn.parentElement!==target) {
      if(target===config && material && material.parentElement===config) config.insertBefore(btn,material);
      else target.appendChild(btn);
    }
  }
  let scheduled=false;
  function schedule(){if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;update();});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',update,{once:true});else update();
  new MutationObserver(schedule).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden','aria-pressed','style']});
  document.addEventListener('click',schedule,true);
})();