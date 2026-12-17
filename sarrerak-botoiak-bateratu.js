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
#material.jt-u-argi-empty{display:none!important}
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
 material.classList.remove('jt-u-ready','jt-u-bank','jt-u-local','jt-u-argi-empty');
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
   material.classList.add('jt-u-argi-empty');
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


/* DEFINIZIOEN TXAPELKETA — teacher-only presentation adapter.
   Original controls remain in place; proxy buttons call their existing click handlers.
   No changes to session state, Firebase, voting rules or student screens. */
(()=>{
 'use strict';
 const frame=document.getElementById('jtDefGame');
 if(!frame)return;
 function attach(){
  const d=frame.contentDocument;
  if(!d||!d.head||d.getElementById('jtDefNextPanel'))return;
  const nav=d.querySelector('.stage>nav.side'),scene=d.getElementById('scene');
  if(!nav||!scene)return;
  const el=id=>d.getElementById(id);
  const ids=['v38open','v39start','v39reveal','v39close','v40start','v40reveal','v40close','v41start','v41reveal','v41close','v42start','v42reveal','v43start','v43reveal','v43close','v44download'];
  if(ids.some(id=>!el(id))||!el('v38teacherbox')||!el('v39controls')||!el('v44reportbox'))return;
  const css=d.createElement('style');css.id='jtDefNextStyle';
  css.textContent=
  'body.jt-def-guided .projection-mode .stage>nav.side{display:flex!important;flex-direction:column!important;gap:8px!important;justify-content:flex-start!important;overflow-y:auto!important;scrollbar-width:thin}'+
  'body.jt-def-guided .projection-mode .stage>nav.side>[data-p],body.jt-def-guided .projection-mode #rounds,body.jt-def-guided .projection-mode .jt-def-original-action,body.jt-def-guided .projection-mode #v38teacherbox,body.jt-def-guided .projection-mode .stage>nav.side>.statusline{display:none!important}'+
  'body.jt-def-guided .projection-mode .stage>nav.side>h2{font-size:13px!important;flex:none!important;margin:0!important;padding:5px 0!important}'+
  'body.jt-def-guided .projection-mode .stage>nav.side>.teacher-only{flex:none!important;min-height:0!important;margin:2px 0 0!important;padding:0!important}'+
  'body.jt-def-guided .projection-mode #v34requests{background:#0b2038!important;color:#dcecff!important;border:0!important;font:12px/1.35 system-ui,sans-serif!important;overflow-wrap:anywhere}'+
  'body.jt-def-guided .projection-mode #v34requests p,body.jt-def-guided .projection-mode #v34requests span,body.jt-def-guided .projection-mode #v34requests b{color:#dcecff!important}'+
  '#jtDefNextPanel[hidden],#jtDefProgress[hidden],#jtDefNextPanel button[hidden]{display:none!important}'+
  '#jtDefNextPanel{position:sticky;top:0;z-index:3;flex:none;min-width:0;background:#091b30;border:2px solid #ffd766;border-radius:4px;padding:8px;box-shadow:0 3px 9px #0007}'+
  '#jtDefNextPanel .jt-def-heading{font:900 13px/1.3 Consolas,monospace;color:#ffd766;text-align:center;margin:0 0 8px}'+
  'body.jokoa-irekita .projection-mode #jtDefNextPanel #jtDefNextAction{display:block;width:100%;margin:0!important;min-height:52px;padding:9px 5px!important;border:2px solid #fff4aa!important;border-radius:4px!important;color:#071225!important;background:#ffe000!important;box-shadow:0 0 8px #ffd70066!important;text-shadow:none!important;font:900 clamp(12px,1.05vw,16px)/1.25 Consolas,monospace!important;white-space:normal!important;cursor:pointer}'+
  'body.jokoa-irekita .projection-mode #jtDefNextPanel #jtDefNextAction:disabled{background:#344a5d!important;color:#e0e9f4!important;border-color:#7890a6!important;opacity:1!important;cursor:not-allowed!important;box-shadow:none!important}'+
  'body.jokoa-irekita .projection-mode #jtDefNextPanel #jtDefSecondaryAction{width:100%;min-height:32px;margin:6px 0 0!important;padding:5px!important;font:800 11px/1.3 Consolas,monospace!important;white-space:normal!important;border-color:#5ac2ff!important;background:#123d62!important;color:#edfaff!important;box-shadow:none!important}'+
  '#jtDefNextHint{color:#d4e4f3!important;font:12px/1.4 system-ui,sans-serif!important;margin:8px 0 0;white-space:pre-wrap;overflow-wrap:anywhere}'+
  '#jtDefProgress{flex:none;display:grid;gap:3px;margin:0;padding:0;list-style:none}'+
  '#jtDefProgress li{display:flex;align-items:center;gap:7px;min-height:23px;border-left:3px solid #38536a;padding:3px 7px;font:12px/1.25 system-ui,sans-serif;color:#9eb3c9;background:transparent}'+
  '#jtDefProgress li[data-state="done"]{color:#8ce4b5;border-color:#54e6aa}'+
  '#jtDefProgress li[data-state="current"]{color:#ffd766;border-color:#ffd766;background:#2c2b21;font-weight:800}'+
  '#jtDefProgress .jt-def-symbol{width:16px;flex:none;text-align:center}'+
  '#jtDefNextPanel button:focus-visible{outline:2px solid #fff!important;outline-offset:3px}';
  d.head.append(css);
  const box=d.createElement('section');box.id='jtDefNextPanel';box.hidden=true;
  box.setAttribute('aria-label','Hurrengo pausoa');
  box.innerHTML='<div class="jt-def-heading">HURRENGO PAUSOA</div><button id="jtDefNextAction" type="button" disabled></button><button id="jtDefSecondaryAction" type="button" hidden></button><p id="jtDefNextHint" role="status" aria-live="polite"></p>';
  nav.prepend(box);
  const list=d.createElement('ol');list.id='jtDefProgress';list.hidden=true;
  list.setAttribute('aria-label','Jokoaren faseak');
  const labels=['Hasiera','Definizioak','1. bozketa · 4','2. bozketa · 2','3. bozketa · 1','Hobekuntzak','Azken bozketa','Amaiera'];
  labels.forEach(label=>{
   const li=d.createElement('li'),symbol=d.createElement('span'),name=d.createElement('span');
   symbol.className='jt-def-symbol';symbol.setAttribute('aria-hidden','true');name.textContent=label;
   li.append(symbol,name);list.append(li);
  });
  const title=nav.querySelector('h2');title.after(list);
  ids.forEach(id=>el(id).classList.add('jt-def-original-action'));
  const otherTitle=nav.querySelector('.teacher-only h3');
  const main=el('jtDefNextAction'),secondary=el('jtDefSecondaryAction'),hint=el('jtDefNextHint');
  let activeMain='',activeSecondary='',queued=false,enabled=false;
  const text=(node,value)=>{if(node.textContent!==value)node.textContent=value};
  const shown=id=>el(id).style.display!=='none'&&!el(id).hidden;
  const voting=(reveal,close,stage)=>el(close).disabled?{main:reveal,stage}:{main:close,secondary:reveal,stage};
  function current(){
   if(!el('v44reportbox').classList.contains('v34hide'))return {main:'v44download',stage:7};
   if(el('v39controls').classList.contains('v34hide'))return {main:'v38open',stage:0};
   if(shown('v39start'))return {main:'v39start',stage:1};
   if(shown('v39reveal'))return voting('v39reveal','v39close',2);
   if(shown('v40start'))return {main:'v40start',stage:3};
   if(shown('v40reveal'))return voting('v40reveal','v40close',3);
   if(shown('v41start'))return {main:'v41start',stage:4};
   if(shown('v41reveal'))return voting('v41reveal','v41close',4);
   if(shown('v42start'))return {main:'v42start',stage:5};
   if(shown('v43start'))return {main:'v43start',secondary:shown('v42reveal')?'v42reveal':'',stage:5};
   if(shown('v43reveal'))return voting('v43reveal','v43close',6);
   return {main:'',stage:-1};
  }
  function sync(){
   const live=scene.classList.contains('projection-mode')&&d.body.classList.contains('jokoa-irekita')&&el('v38open').parentElement===nav&&!el('v38teacherbox').classList.contains('v34hide');
   const state=live?current():null;
   enabled=!!(state&&state.main);
   d.body.classList.toggle('jt-def-guided',enabled);
   box.hidden=!enabled;list.hidden=!enabled;
   if(!enabled)return;
   if(otherTitle&&otherTitle.firstChild?.nodeType===3&&otherTitle.firstChild.textContent.trim()!=='BESTE KONTROLAK')otherTitle.firstChild.textContent='BESTE KONTROLAK ';
   activeMain=state.main;activeSecondary=state.secondary||'';
   const source=el(activeMain),extra=activeSecondary?el(activeSecondary):null;
   text(main,source.textContent.trim());main.disabled=source.disabled;
   secondary.hidden=!extra;
   if(extra){text(secondary,extra.textContent.trim());secondary.disabled=extra.disabled;}
   const writeHint=el('v38teacherhint').textContent.trim(),roundHint=el('v39hint')?.textContent.trim()||'';
   const message=el('v34message')?.textContent.trim()||'';
   let note=state.stage===0?writeHint:state.stage===1?[writeHint,roundHint].filter(Boolean).join('\n'):roundHint;
   if(state.stage===7)note=[roundHint,el('v44status')?.textContent.trim()].filter(Boolean).join('\n');
   if(/^Errorea:/i.test(message)&&!note.includes(message))note=[note,message].filter(Boolean).join('\n');
   text(hint,note);
   [...list.children].forEach((li,i)=>{
    const status=i<state.stage||state.stage===7?'done':i===state.stage?'current':'pending';
    if(li.dataset.state!==status)li.dataset.state=status;
    if(i===state.stage)li.setAttribute('aria-current','step');else li.removeAttribute('aria-current');
    text(li.firstElementChild,status==='done'?'✓':status==='current'?'●':'○');
   });
  }
  function forward(id){
   if(!enabled||!id)return;
   const source=el(id);
   if(source&&!source.disabled&&source.isConnected)source.click();
  }
  main.addEventListener('click',()=>forward(activeMain));
  secondary.addEventListener('click',()=>forward(activeSecondary));
  function queue(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;sync()});}
  const ob=new MutationObserver(records=>{
   if(records.some(r=>!box.contains(r.target)&&!list.contains(r.target)))queue();
  });
  ob.observe(nav,{childList:true,subtree:true,attributes:true,attributeFilter:['class','style','disabled','hidden'],characterData:true});
  ob.observe(scene,{attributes:true,attributeFilter:['class']});
  ob.observe(d.body,{attributes:true,attributeFilter:['class']});
  const message=el('v34message');if(message)ob.observe(message,{childList:true,characterData:true,subtree:true});
  sync();
 }
 frame.addEventListener('load',attach);
 attach();
})();


/* Consistent bank headings, row layout and verified catalogue download links.
   Native select/load callbacks and filters are preserved. */
(()=>{
 'use strict';
 const banks=[
 ['jtBankPilot','PANEL EZKUTUAK','.jt-bank-card','#jtBankCards','#jtBankSource'],
 ['jtNorBank52','NOR DA NOR?','.tb-card','#tbCards','#tbSource'],
 ['jtBingoBank48','BINGO!','.bb-card','#bbCards','#bbSource'],
 ['jtLetrenBank47','LETREN ERAZTUNAK','.lb-card','#lbCards','#lbSource'],
 ['jtIrakBank53','IRAKURKETA PARTEKATUA','.tb-card','#tbCards','#tbSource'],
 ['jtTrivialBank50','GURE TRIVIAL PURSUIT','.tb-card','#tbCards','#tbSource']
 ];
 const material=document.getElementById('material');
 if(!material)return;
 let catalog=[],queued=false;
 const same=(a,b)=>a===b;
 function decorate(){
  for(const [id,game,cardSelector,listSelector,sourceSelector] of banks){
   const root=document.getElementById(id);if(!root)continue;
   root.classList.add('jt-common-bank');
   const head=root.querySelector('h3');
   if(head&&head.textContent!=='JARDUEREN BANKUA')head.textContent='JARDUEREN BANKUA';
   const source=root.querySelector(sourceSelector);if(source)source.classList.add('jt-catalog-source');
   const list=root.querySelector(listSelector);if(list)list.classList.add('jt-common-bank-list');
   for(const row of root.querySelectorAll(cardSelector)){
    row.classList.add('jt-common-bank-row');
    const caption=row.querySelector('strong')?.parentElement;
    if(caption)caption.classList.add('jt-common-bank-caption');
    const select=row.querySelector('button');if(select)select.classList.add('jt-common-select');
    let dl=row.querySelector('a[download],a.tb-download,a.jt-bank-xlsx-download,a.jt-common-download');
    if(!dl){
     const title=row.querySelector('strong')?.textContent;
     const desc=row.querySelector('small')?.textContent;
     const matches=catalog.filter(e=>e.jokoa===game&&e.egoera==='ARGITARATUA'&&same(e.izenburua,title)&&same([e.arloa,e.maila,e.gaia].filter(Boolean).join(' · '),desc));
     if(matches.length!==1)continue;
     const entry=matches[0];
     if(typeof entry.fitxategia!=='string'||!/^JARDUEREN_BANKUA\/.*\.xlsx$/i.test(entry.fitxategia))continue;
     const url=new URL(entry.fitxategia,document.baseURI);if(url.origin!==location.origin)continue;
     dl=document.createElement('a');dl.href=url.href;dl.download=entry.fitxategia.split('/').pop();row.append(dl);
    }
    dl.classList.add('jt-common-download');
    if(dl.textContent!=='↓ XLSX DESKARGATU')dl.textContent='↓ XLSX DESKARGATU';
   }
  }
  const six=document.getElementById('jtSixDownload');
  if(six){six.classList.add('jt-common-download');if(six.textContent!=='↓ XLSX DESKARGATU')six.textContent='↓ XLSX DESKARGATU';six.title='Hautatutako sei unitateak XLSX bakarrean deskargatu';}
 }
 function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;decorate()})}
 new MutationObserver(schedule).observe(material,{childList:true,subtree:true});
 fetch(new URL('JARDUEREN_BANKUA/katalogoa.json',document.baseURI),{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.json()}).then(data=>{catalog=Array.isArray(data.jarduerak)?data.jarduerak:[];schedule()}).catch(()=>{});
 decorate();
})();


/* PANEL EZKUTUAK — choose all or select specific panels in the shared entrance.
   Use the existing engine's selection and start functions, not a new game engine. */
(()=>{
 'use strict';
 const opts=document.getElementById('options'),title=document.getElementById('title'),begin=document.getElementById('begin'),frame=document.getElementById('jtPanelGame'),file=document.querySelector('#material input[type=file]'),notice=document.getElementById('notice');
 if(!opts||!title||!begin||!frame||!file||!notice)return;
 const active=()=>title.textContent.trim()==='PANEL EZKUTUAK';
 const el=id=>document.getElementById(id);
 let selection=new Set(),lastSignature='',queued=false;
 const style=document.createElement('style');style.textContent=
 '#options.jt-panel-pick-options{grid-template-columns:1fr!important}#jtPanelManual[hidden]{display:none!important}'+
 '#jtPanelManual{grid-column:1/-1;border:1px solid #458ba4;border-radius:5px;padding:10px;background:#081b32;min-width:0}'+
 '#jtPanelManual .jt-panel-tools{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:8px}'+
 '#jtPanelManual .jt-panel-tools button{border:1px solid #65d8ff;border-radius:4px;padding:7px 10px;background:#123d62;color:#fff;font:800 12px Consolas,monospace;cursor:pointer}'+
 '#jtPanelManualCount{color:#ffd766;font:800 12px Consolas,monospace;margin-left:auto}'+
 '#jtPanelManualList{display:grid;gap:5px;max-height:300px;overflow:auto;scrollbar-color:#4bc1e6 #082344}'+
 '#jtPanelManualList label{display:flex;gap:10px;align-items:center;padding:9px;border:1px solid #458ba4;border-radius:4px;background:#0b2440;color:#e5f1ff;font:13px/1.35 system-ui,sans-serif;cursor:pointer;overflow-wrap:anywhere}'+
 '#jtPanelManualList label:has(input:checked){border-color:#54e6aa;background:#103d39}'+
 '#jtPanelManualList input[type=checkbox]{appearance:auto;width:20px!important;height:20px!important;flex:none;margin:0!important;accent-color:#54e6aa}'+
 '#jtPanelManualHint{font:12px/1.4 system-ui,sans-serif;color:#c5d8e9;margin:6px 0 0}';
 document.head.append(style);
 function native(){
  if(!active()||begin.disabled||!file.files.length)return null;
  try{
   const w=frame.contentWindow,d=frame.contentDocument,feedback=d?.getElementById('csvFeedback')?.textContent||'';
   if(!/^✓/.test(feedback)||!feedback.includes('panel kargatu')||typeof w.selectAllUnit!=='function'||typeof w.renderSetup!=='function'||typeof w.clearSelection!=='function'||typeof w.startSession!=='function')return null;
   // Reset the old internal subject/search filters so all imported rows are available.
   const a=d.getElementById('areaFilter'),q=d.getElementById('searchPanels');if(a)a.value='';if(q)q.value='';
   w.renderSetup();
   const buttons=[...d.querySelectorAll('#allPanels .panelPick')];
   return buttons.length?{w,d,buttons,signature:feedback+'\n'+buttons.map(b=>b.title+'\t'+b.textContent.replace(/^[✓＋]\s*/, '')).join('\n')}:null;
  }catch(_){return null}
 }
 function updateCount(){
  const p=el('jtPanelManual');if(!p)return;
  const boxes=[...p.querySelectorAll('input[type=checkbox]')];
  for(const b of boxes)b.checked=selection.has(Number(b.value));
  el('jtPanelManualCount').textContent=selection.size+' / '+boxes.length+' hautatuta';
  el('jtPanelManualHint').textContent=boxes.length?(selection.size?'Sakatu JOKOA HASI aukeratutako panelekin jolasteko.':'Aukeratu gutxienez panel bat.'):'Lehenik kargatu XLSX materiala.';
 }
 function refresh(){
  const panel=el('jtPanelManual'),mode=el('jtPanelSelectionMode');
  if(!active()||!panel||!mode)return;
  panel.hidden=mode.value!=='manual';
  if(panel.hidden)return;
  const n=native(),list=el('jtPanelManualList');
  if(!n){selection.clear();lastSignature='';list.replaceChildren();updateCount();return}
  if(n.signature!==lastSignature){
   selection.clear();lastSignature=n.signature;list.replaceChildren();
   n.buttons.forEach((b,i)=>{
    const label=document.createElement('label'),check=document.createElement('input'),span=document.createElement('span');
    check.type='checkbox';check.value=String(i);
    const clue=b.textContent.replace(/^[✓＋]\s*/, '').trim(),answer=b.title||'';
    span.textContent=(i+1)+'. '+clue+(answer&&answer!==clue?' — '+answer:'');
    check.addEventListener('change',()=>{if(check.checked)selection.add(i);else selection.delete(i);updateCount()});
    label.append(check,span);list.append(label);
   });
  }
  updateCount();
 }
 function configure(){
  if(!active()){opts.classList.remove('jt-panel-pick-options');return}
  opts.classList.add('jt-panel-pick-options');
  if(!el('jtPanelSelectionMode')){
   const labels=[...opts.querySelectorAll('label.field')];
   if(!labels[0])return;
   const field=labels[0],mode=field.querySelector('select');
   if(!mode)return;
   if(field.firstChild?.nodeType===3)field.firstChild.textContent='PANELAK AUKERATU';
   mode.id='jtPanelSelectionMode';
   mode.replaceChildren(new Option('Guztiak aukeratu','all'),new Option('Eskuz aukeratu','manual'));
   labels.slice(1).forEach(l=>l.remove());
   const panel=document.createElement('div');panel.id='jtPanelManual';panel.hidden=true;
   panel.innerHTML='<div class="jt-panel-tools"><button type="button" id="jtPanelAll">GUZTIAK MARKATU</button><button type="button" id="jtPanelNone">GARBITU</button><span id="jtPanelManualCount"></span></div><div id="jtPanelManualList"></div><p id="jtPanelManualHint" role="status"></p>';
   opts.append(panel);selection.clear();lastSignature='';
   mode.addEventListener('change',refresh);
   el('jtPanelAll').addEventListener('click',()=>{selection=new Set([...panel.querySelectorAll('input[type=checkbox]')].map(b=>Number(b.value)));updateCount()});
   el('jtPanelNone').addEventListener('click',()=>{selection.clear();updateCount()});
  }
  refresh();
 }
 function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;configure()})}
 new MutationObserver(schedule).observe(opts,{childList:true});
 new MutationObserver(schedule).observe(title,{childList:true});
 new MutationObserver(schedule).observe(notice,{childList:true,subtree:true,characterData:true});
 new MutationObserver(schedule).observe(begin,{attributes:true,attributeFilter:['disabled']});
 file.addEventListener('change',()=>{selection.clear();lastSignature='';schedule()});
 frame.addEventListener('load',schedule);
 document.addEventListener('click',e=>{
  if(!active()||!e.target.closest('#begin')||!el('jtPanelSelectionMode'))return;
  e.preventDefault();e.stopImmediatePropagation();
  const n=native();if(!n)return;
  const manual=el('jtPanelSelectionMode').value==='manual';
  try{
   if(manual){
    if(n.signature!==lastSignature){refresh();return}
    if(!selection.size){el('jtPanelManualHint').textContent='Aukeratu gutxienez panel bat.';return}
    n.w.clearSelection();
    // Clicking the original panel controls retains the original index/order logic.
    for(const i of selection){const b=n.d.querySelectorAll('#allPanels .panelPick')[i];if(!b)throw Error('Panela ez da aurkitu.');b.click();}
   }else n.w.selectAllUnit();
   const expected=manual?selection.size:n.buttons.length;
   if(Number(n.d.getElementById('selectionCount').textContent)!==expected||!expected)throw Error('Panel kopurua ez dator bat.');
   n.w.startSession();
   frame.style.display='block';document.documentElement.style.overflow='hidden';
  }catch(err){notice.classList.add('show');notice.textContent='Jokoa hasteko errorea: '+err.message;notice.style.color='#ff9fac'}
 },true);
 configure();
})();

/* Tenth game and current standalone NOR entry. */
(()=>{const nav=document.getElementById('nav');if(!nav||document.getElementById('jtHitzEntry'))return;const a=document.createElement('a');a.id='jtHitzEntry';a.href='hitz_gurutzatuak_maketa13.html';a.innerHTML='<img src="irudiak/10_hitz_gurutzatuak.svg" alt=""><span>HITZ GURUTZATUAK</span>';nav.append(a);const css=document.createElement('style');css.textContent='#nav #jtHitzEntry{display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:0;background:#10243d;color:#bed7e8;border:2px solid #47617a;border-radius:7px;padding:8px 5px;min-height:80px;font:800 10px system-ui,Arial,sans-serif;text-align:center;text-decoration:none;box-sizing:border-box}#nav #jtHitzEntry img{height:40px;width:100%;object-fit:contain}#nav #jtHitzEntry:hover,#nav #jtHitzEntry:focus-visible{border-color:#ffd766;color:#ffe9a5}@media(min-width:821px){#nav{grid-template-columns:repeat(10,minmax(0,1fr))}}';document.head.append(css);const nor=nav.querySelectorAll(':scope > button')[2];if(nor)nor.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();location.href='V02_JOKOAK/NOR_DA_NOR_12_GALDERA_PROBA.html'},true);})();

/* Baimendutako irakasleen sarrera ofizialak. Mantendu gainerako jokoen nabigazioa. */
(()=>{
 const page=location.pathname.split('/').pop();
 const routes={6:'definizioak_irakasle_proba.html?v=20261216',7:'irakurketa.html?v=20261216'};
 const isShared=page==='sarrerak.html';
 const isReading=page==='irakurketa.html'||page==='irakurketa_irakasle_proba02.html';
 if(!isShared&&!isReading)return;
 const q=new URLSearchParams(location.search).get('jokoa');
 if(isShared&&Object.hasOwn(routes,q)){location.replace(routes[q]);return;}
 document.addEventListener('click',e=>{
  const b=e.target.closest('#nav > button');
  if(!b)return;
  const i=[...document.querySelectorAll('#nav > button')].indexOf(b);
  if(!Object.hasOwn(routes,i)||(isReading&&i===7))return;
  e.preventDefault();e.stopImmediatePropagation();location.href=routes[i];
 },true);
})();

/* Erabilera estatistikak: soilik benetako joko-pantailaren irekiera. */
(()=>{if(location.pathname.split('/').pop()!=='sarrerak.html')return;const s=document.createElement('script');s.src='jt-erabilera.js?v=3';s.defer=true;document.head.appendChild(s)})();

/* Jokoaren gida: prestaketa-pantailan soilik. */
(()=>{if(!['sarrerak.html','irakurketa.html','irakurketa_irakasle_proba02.html'].includes(location.pathname.split('/').pop()))return;const s=document.createElement('script');s.src='jokoen_gidak.js?v=3';document.head.appendChild(s)})();
