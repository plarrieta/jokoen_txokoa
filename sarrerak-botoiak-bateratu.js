/* JOKOEN TXOKOA — three consistent material buttons, collapsed by default.
   Only preparation presentation: all existing bank/XLSX click handlers remain untouched. */
(()=>{
'use strict';
const links=[
 'ARGI_UNITATEA_TXANTILOIA_XLSX.xlsx',
 'PANEL_EZKUTUAK_TXANTILOIA_XLSX_PROBA01.xlsx',
 'NOR_DA_NOR_TXANTILOIA_GALDERAK_XLSX.xlsx',
 'TRIVIAL_TXANTILOIA_XLSX_PROBA01.xlsx',
 'BINGO_TXANTILOIA_XLSX_PROBA01.xlsx',
 'LETREN_ERAZTUNAK_TXANTILOIA_XLSX.xlsx',
 null,
 'IRAKURKETA_PARTEKATUA_TXANTILOIA_XLSX.xlsx'
];
const panelIds=[null,'jtBankPilot','jtNorBank52','jtTrivialBank50','jtBingoBank48','jtLetrenBank47',null,'jtIrakBank53'];
const material=document.getElementById('material'),title=document.getElementById('title');
if(!material||!title)return;
const style=document.createElement('style');style.id='jtUnifiedButtonsStyle';
style.textContent=`
body.jt-argi-share-mode #jtArgiShare{border-color:#24e6ff!important}
#jtUnifiedButtons[hidden]{display:none!important}\n#jtUnifiedButtons{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin:6px 0 2px;max-width:100%}
#jtUnifiedButtons > button,#jtUnifiedButtons > a{box-sizing:border-box!important;display:flex!important;align-items:center!important;justify-content:center!important;min-width:0!important;width:100%!important;min-height:54px!important;height:54px!important;margin:0!important;padding:6px 7px!important;text-align:center!important;border:2px solid #65d8ff!important;border-radius:6px!important;background:#123d62!important;color:#fff!important;font:900 clamp(9px,.8vw,11px)/1.25 Consolas,monospace!important;text-decoration:none!important;letter-spacing:0!important;cursor:pointer!important}
#jtUnifiedButtons > button[aria-expanded="true"]{background:#176c80!important;border-color:#ffe67a!important;box-shadow:0 0 7px #ffe67a88!important}
#jtUnifiedButtons > a:hover,#jtUnifiedButtons > button:hover{filter:brightness(1.25)}
#jtUnifiedButtons > a:focus-visible,#jtUnifiedButtons > button:focus-visible{outline:2px solid #ffe67a;outline-offset:3px}
#material.jt-u-ready > *{display:none!important}\n#material.jt-u-ready > #materialTitle{display:block!important}\n#material.jt-u-ready > #jtUnifiedButtons{display:grid!important}
#material.jt-u-ready.jt-u-bank > [data-jt-u-active-panel],#material.jt-u-ready.jt-u-local > [data-jt-u-active-panel]{display:block!important}
#material.jt-u-ready.jt-u-local > .fields{display:block!important}
#material.jt-u-ready [data-jt-u-active-panel] > .tabs,#material.jt-u-ready [data-jt-u-active-panel] > .jt-bank-tabs{display:none!important}
#jtArgiShare.jt-u-argi-compact > .jt59-main,#jtArgiShare.jt-u-argi-compact > .jt59-advanced{display:none!important}
#jtArgiShare.jt-u-argi-compact.jt-u-argi-bank > .jt59-main{display:none!important}\n#jtArgiBankFrameWrap{display:none!important;margin:3px 0 0;padding:0}\n#jtArgiShare.jt-u-argi-compact.jt-u-argi-bank > #jtArgiBankFrameWrap{display:block!important}\n#jtArgiBankFrameWrap iframe{display:block;width:100%;height:600px;max-width:100%;border:0;border-radius:4px;background:#061b30}
#jtArgiShare.jt-u-argi-compact.jt-u-argi-local > .jt59-advanced{display:block!important}
#jtArgiShare.jt-u-argi-compact.jt-u-argi-local > .jt59-advanced > summary{display:none!important}
@media(max-width:590px){#jtUnifiedButtons{gap:4px}#jtUnifiedButtons > button,#jtUnifiedButtons > a{font-size:8px!important;min-height:55px!important;height:55px!important;padding:4px 3px!important}}
`;
document.head.appendChild(style);
const row=document.createElement('div');row.id='jtUnifiedButtons';
const b=document.createElement('button');b.type='button';b.id='jtUnifiedBank';b.textContent='BANKUKO JARDUERAK';
const l=document.createElement('button');l.type='button';l.id='jtUnifiedLocal';l.textContent='NIRE XLSX KARGATU';
row.append(b,l);
material.querySelector('#materialTitle')?.after(row);
let current=-1,mode='closed';
function which(){
 const arr=[...document.querySelectorAll('#nav > button')];
 const i=arr.findIndex(x=>x.classList.contains('active'));
 if(i>=0)return i;
 const n=Number(new URLSearchParams(location.search).get('jokoa')||0);
 return n>=0&&n<=7?n:0;
}
function target(){const id=panelIds[current];return id?document.getElementById(id):null}
function action(modeNext){
 if(current===6)return;
 mode=mode===modeNext?'closed':modeNext;
 material.classList.remove('jt-u-bank','jt-u-local');
 if(current===0){
  const root=document.getElementById('jtArgiShare'), select=document.getElementById('jtUnitMode');
  root?.classList.remove('jt-u-argi-bank','jt-u-argi-local');
  if(mode==='bank'||mode==='local'){
   if(select){select.value=mode==='bank'?'built':'local';select.dispatchEvent(new Event('change',{bubbles:true}));}
   if(mode==='local'){const advanced=root?.querySelector('.jt59-advanced');if(advanced)advanced.open=true;}
   root?.classList.add('jt-u-argi-'+mode);
  }
 }else if(mode==='bank'||mode==='local'){
  const p=target();
  const native=p?.querySelector(mode==='bank'?'#jtBankTabPublic,#lbBank,#bbBank,#tbBank':'#jtBankTabLocal,#lbLocal,#bbLocal,#tbLocal');
  if(native)native.click();
  material.classList.add('jt-u-'+mode);
 }
 b.setAttribute('aria-expanded',String(mode==='bank'));
 l.setAttribute('aria-expanded',String(mode==='local'));
}
b.addEventListener('click',()=>action('bank'));
l.addEventListener('click',()=>action('local'));
function sync(){
 const i=which();if(i===current)return;
 current=i;mode='closed';
 material.classList.remove('jt-u-ready','jt-u-bank','jt-u-local');
 material.querySelectorAll('[data-jt-u-active-panel]').forEach(x=>x.removeAttribute('data-jt-u-active-panel'));
 const argi=document.getElementById('jtArgiShare');
 argi?.classList.remove('jt-u-argi-compact','jt-u-argi-bank','jt-u-argi-local');
 if(!links[i]){row.hidden=true;return}
 row.hidden=false;
 target()?.setAttribute('data-jt-u-active-panel','');
 if(i===0){
  material.classList.remove('jt-u-argi');
  if(argi){
   const head=argi.querySelector('.jt59-head');
   if(head)head.after(row);else argi.prepend(row);
   if(!document.getElementById('jtArgiBankFrameWrap')){
    const wrap=document.createElement('div');wrap.id='jtArgiBankFrameWrap';
    const iframe=document.createElement('iframe');iframe.title='ARGI · JARDUEREN BANKUA';iframe.src='argi-bankua.html';iframe.loading='lazy';
    wrap.appendChild(iframe);row.after(wrap);
   }
   argi.classList.add('jt-u-argi-compact');
   const select=document.getElementById('jtUnitMode');
   if(select){select.value='built';select.dispatchEvent(new Event('change',{bubbles:true}));}
   const adv=argi.querySelector('.jt59-advanced');if(adv)adv.open=false;
  }
 }else{
  material.classList.remove('jt-u-argi');
  material.querySelector('#materialTitle')?.after(row);
  material.classList.add('jt-u-ready');
 }
 b.setAttribute('aria-expanded','false');
 l.setAttribute('aria-expanded','false');
 const link=document.getElementById('jt-txantiloia-soilik');
 if(link)row.appendChild(link);
}
const observer=new MutationObserver(()=>{if(which()!==current)requestAnimationFrame(sync)});
observer.observe(title,{childList:true});
document.querySelector('#nav')?.addEventListener('click',()=>requestAnimationFrame(sync));
sync();
})();


/* Ninth game: direct access to the existing teacher preparation screen.
   Keep the eight legacy button indices unchanged. */
(()=>{
 const nav=document.getElementById('nav');
 if(!nav||nav.querySelector('#jtPiezazEntry'))return;
 const a=document.createElement('a');
 a.id='jtPiezazEntry';
 a.href='piezaz_pieza.html?rola=irakaslea';
 a.setAttribute('aria-label','PIEZAZ PIEZA — Jokoa ireki');
 const img=document.createElement('img');img.src='irudiak/09_piezaz_pieza.png';img.alt='';
 const span=document.createElement('span');span.textContent='PIEZAZ PIEZA';
 a.append(img,span);nav.append(a);
 const css=document.createElement('style');
 css.textContent=`#nav #jtPiezazEntry{display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:0;background:#10243d;color:#bed7e8;border:2px solid #47617a;border-radius:7px;padding:8px 5px;min-height:80px;font:800 10px system-ui,Arial,sans-serif;text-align:center;text-decoration:none;box-sizing:border-box}#nav #jtPiezazEntry:hover,#nav #jtPiezazEntry:focus-visible{border-color:#ffd766;background:#1f3257;color:#ffe9a5}#nav #jtPiezazEntry img{flex:none}@media(min-width:821px){#nav{grid-template-columns:repeat(9,minmax(0,1fr))}}@media(max-width:820px){#nav{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:570px){#nav #jtPiezazEntry{min-height:70px;font-size:9px}}`;
 document.head.append(css);
})();
