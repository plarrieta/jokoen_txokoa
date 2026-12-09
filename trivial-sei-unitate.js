/* GURE TRIVIAL PURSUIT — Six curriculum units, one per board colour.
   Leave the current game engine, its manual dice and controls, and local XLSX upload intact.
   Feed six categories to the original CSV input inside the iframe.
*/
(()=>{
'use strict';
const BANK='JARDUEREN_BANKUA/04_TRIVIAL_PURSUIT/trivial-50-unitateak.json';
const FRAME_ID='jtTrivialGame',GAME_INDEX=3;
const titles=['GORRIA','LARANJA','URDINA','BERDEA','MOREA','ARROSA'];
const colors=['#ee5869','#e7ad43','#389fe6','#47be76','#a976df','#e89dcb'];
const nav=document.getElementById('nav'),options=document.getElementById('options'),material=document.getElementById('material'),begin=document.getElementById('begin');
if(!nav||!options||!material||!begin)return;
let db=null,choices=['','','','','',''],generation=0,uploadedSignature='',loadedSignature='',pending=false;
const active=()=>Array.from(nav.querySelectorAll('button')).findIndex(b=>b.classList.contains('active'))===GAME_INDEX;
const source=document.currentScript?.src||location.href;
function el(tag,props){
 const e=document.createElement(tag);for(const [k,v] of Object.entries(props||{})){if(k==='text')e.textContent=v;else e[k]=v;}return e;
}
const wrap=el('section',{id:'jtTrivialSix'});
wrap.innerHTML='<h4>50 UNITATE · 6 GAIA HAUTATU</h4><p class="jt-trivial-guide">Hautatu sei unitate desberdin, baita arlo desberdinetakoak ere. Kolore bakoitzak unitate bat izango du.</p><div class="jt-six-grid" id="jtSixGrid"></div><div class="jt-six-actions"><strong id="jtSixCount" class="jt-six-count">0 / 6 unitate</strong><button type="button" class="jt-six-reset" id="jtSixReset">GARBITU</button><button type="button" class="jt-six-reset" id="jtSixDownload" disabled>PARTIDA XLSX DESKARGATU</button></div><p id="jtSixStatus" class="jt-six-status" role="status" aria-live="polite">Aukeratu sei unitateak.</p>';
const selects=[];
const grid=wrap.querySelector('#jtSixGrid'),msg=wrap.querySelector('#jtSixStatus'),num=wrap.querySelector('#jtSixCount');
for(let i=0;i<6;i++){
 const cell=el('label',{className:'jt-six-box'});
 const cap=el('span',{className:'jt-six-label'});
 const dot=el('span',{className:'jt-six-color'});dot.style.background=colors[i];
 cap.append(dot,document.createTextNode((i+1)+'. '+titles[i]));
 const select=el('select');select.id='jtSixUnit'+i;select.setAttribute('aria-label',(i+1)+'. '+titles[i]+' · unitatea');
 select.addEventListener('change',()=>{choices[i]=select.value;update()});
 cell.append(cap,select);grid.append(cell);selects.push(select);
}
wrap.querySelector('#jtSixReset').addEventListener('click',()=>{choices=choices.map(()=> '');updateSelectors();update()});
wrap.querySelector('#jtSixDownload').addEventListener('click',()=>{
 if(!db||!readySelection())return;
 const url=URL.createObjectURL(xlsxSix()),a=document.createElement('a');
 a.href=url;a.download='TRIVIAL_'+choices.join('_')+'.xlsx';
 a.style.display='none';document.body.appendChild(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),2000);
 status('Partida XLSX deskargatuta · 6 unitate.');
});
function status(text,bad=false){msg.textContent=text;msg.classList.toggle('jt-six-warning',bad)}
function mount(){
 const panel=document.getElementById('jtTrivialBank50');
 if(!panel)return;
 const native=panel.querySelector('#tbList');
 if(!panel.contains(wrap)){if(native)native.before(wrap);else panel.append(wrap);}
 const oldGame=options.querySelector('select');
 if(oldGame){
  const block=oldGame.closest('label')||oldGame.parentElement;
  if(block)block.classList.add('jt-six-legacy');
 }
}
function updateSelectors(){for(let i=0;i<6;i++)selects[i].value=choices[i]||''}
function populate(){
 if(!db)return;
 const possible=db.units.slice().sort((a,b)=>a.code.localeCompare(b.code,'eu'));
 for(let i=0;i<6;i++){
  selects[i].replaceChildren(el('option',{value:'',text:'— Aukeratu unitatea —'}));
  for(const u of possible){
   const o=el('option',{value:u.code,text:u.code+' · '+u.title+' ('+u.subject+')'});
   selects[i].append(o);
  }
 }
 updateSelectors();
}
function csvCell(v){
 const s=String(v??'');
 return /[",\r\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;
}
function makeCSV(){
 const selected=choices.map(c=>db.units.find(u=>u.code===c));
 const rows=[['JOKOA','IZENA','GAIA','GALDERA','A','B','C','D','ZUZENA']];
 for(const u of selected){
  const title=u.code+' · '+u.title;
  for(const item of u.questions){
   rows.push(['TRIMESTRE50','6 unitateko TRIVIAL',title,item.q,...item.options,item.correct]);
  }
 }
 return '\ufeff'+rows.map(r=>r.map(csvCell).join(',')).join('\r\n')+'\r\n';
}

function xlsxSix(){
 const rows=[['JOKOA','IZENA','GAIA','GALDERA','A','B','C','D','ZUZENA']];
 for(const code of choices){
  const u=db.units.find(x=>x.code===code),topic=u.code+' · '+u.title;
  for(const q of u.questions)rows.push(['TRIMESTRE50','6 unitateko TRIVIAL',topic,q.q,...q.options,q.correct]);
 }
 const enc=new TextEncoder();
 const xe=x=>String(x??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'}[c]));
 function col(n){let out='';for(n++;n;n=Math.floor((n-1)/26))out=String.fromCharCode(65+(n-1)%26)+out;return out}
 function sheet(lines){
  let s='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>';
  lines.forEach((row,i)=>{
   s+='<row r="'+(i+1)+'">';
   row.forEach((val,j)=>{
    if(val===null||val===undefined||val==='')return;
    s+='<c r="'+col(j)+(i+1)+'" t="inlineStr"><is><t xml:space="preserve">'+xe(val)+'</t></is></c>';
   });
   s+='</row>';
  });
  return s+'</sheetData></worksheet>';
 }
 function crc32(bytes){
  let c=-1;
  for(const byte of bytes){
   c^=byte;
   for(let j=0;j<8;j++)c=(c>>>1)^(-(c&1)&0xEDB88320);
  }
  return (c^-1)>>>0;
 }
 function zip(files){
  const local=[],central=[];let offset=0;
  const u16=v=>[v&255,(v>>>8)&255],u32=v=>[v&255,(v>>>8)&255,(v>>>16)&255,(v>>>24)&255];
  const bytes=v=>Uint8Array.from(v);
  for(const [name,xml] of files){
   const filename=enc.encode(name),data=enc.encode(xml),crc=crc32(data);
   const head=bytes([0x50,0x4B,0x03,0x04,...u16(20),...u16(0x0800),...u16(0),...u16(0),...u16(0),...u32(crc),...u32(data.length),...u32(data.length),...u16(filename.length),...u16(0)]);
   local.push(head,filename,data);
   central.push(bytes([0x50,0x4B,0x01,0x02,...u16(20),...u16(20),...u16(0x0800),...u16(0),...u16(0),...u16(0),...u32(crc),...u32(data.length),...u32(data.length),...u16(filename.length),...u16(0),...u16(0),...u16(0),...u16(0),...u32(0),...u32(offset)]),filename);
   offset+=head.length+filename.length+data.length;
  }
  const size=central.reduce((n,x)=>n+x.length,0);
  const end=bytes([0x50,0x4B,0x05,0x06,...u16(0),...u16(0),...u16(files.length),...u16(files.length),...u32(size),...u32(offset),...u16(0)]);
  return new Blob([...local,...central,end],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
 }
 const types='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>';
 const rels='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>';
 const wb='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="GALDERAK" sheetId="1" r:id="rId1"/><sheet name="JARRAIBIDEAK" sheetId="2" r:id="rId2"/></sheets></workbook>';
 const wbRels='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/></Relationships>';
 return zip([['[Content_Types].xml',types],['_rels/.rels',rels],['xl/workbook.xml',wb],['xl/_rels/workbook.xml.rels',wbRels],['xl/worksheets/sheet1.xml',sheet(rows)],['xl/worksheets/sheet2.xml',sheet([['6 UNITATEKO TRIVIAL'],['6 unitate · 6 GAIA · '+(rows.length-1)+' galdera']])]]);
}
function readySelection(){const ids=choices.filter(Boolean);return ids.length===6&&new Set(ids).size===6}
function update(){
 if(!db)return;
 loadedSignature='';
 // The shared start button belongs to the currently selected game.
 if(active() && material.classList.contains('jt-u-bank')) begin.disabled=true;
 wrap.querySelector('#jtSixDownload').disabled=!readySelection();
 const cnt=choices.filter(Boolean).length;
 num.textContent=cnt+' / 6 unitate';
 const unique=new Set(choices.filter(Boolean)).size===cnt;
 if(!unique){status('Ezin da unitate bera bi koloretan aukeratu.',true);uploadedSignature='';return}
 if(!readySelection()){status('Hautatu sei unitate desberdinak.');uploadedSignature='';return}
 status('6 unitate hautatuta. Galderak prestatzen…');
 queueUpload();
}
function queueUpload(){
 if(pending)return;
 pending=true;
 requestAnimationFrame(()=>{pending=false;upload()});
}
function upload(){
 if(!db||!active()||!readySelection()||!material.classList.contains('jt-u-bank'))return;
 const frame=document.getElementById(FRAME_ID);
 const doc=frame?.contentDocument;
 const inner=doc?.getElementById('txokoFile'),start=doc?.getElementById('startButton');
 if(!inner||!start){status('Jokoa prestatzen…');return}
 const signature=choices.join('|');
 if(uploadedSignature===signature&&!start.disabled)return;
 const book=xlsxSix();
 const file=new File([book],'TRIVIAL_SEI_UNITATE.xlsx',{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
 const transfer=new DataTransfer();transfer.items.add(file);
 const ticket=++generation;
 try{
  inner.files=transfer.files;
  inner.dispatchEvent(new Event('change',{bubbles:true}));
  uploadedSignature=signature;
  status(choices.join(' · ')+' — galderak kargatzen…');
  const startTime=Date.now();
  function check(){
   if(ticket!==generation||!active()||!readySelection()||choices.join('|')!==signature)return;
   if(start.disabled){
    if(Date.now()-startTime>12000){status('Galderak ezin izan dira kargatu. Saiatu berriro.',true);uploadedSignature='';return}
    setTimeout(check,130);return;
   }
   const loaded=doc.getElementById('gameSelect');
   if(!loaded||!Array.from(loaded.options).some(o=>o.value==='TRIMESTRE50')){
    if(Date.now()-startTime<12000){setTimeout(check,130);return}
    status('Jokoaren hautagailua ez da prest.',true);uploadedSignature='';return;
   }
   loaded.value='TRIMESTRE50';
   const oldGame=options.querySelector('select');if(oldGame)oldGame.value='TRIMESTRE50';
   loadedSignature=signature;
   begin.disabled=false;
   const total=choices.reduce((n,c)=>n+(db.units.find(u=>u.code===c)?.questions.length||0),0);
   status('✓ '+total+' galdera prest · 6 unitate. Sakatu JOKOA HASI.');
  }
  setTimeout(check,180);
 }catch(e){status('Kargatzean errorea: '+e.message,true);uploadedSignature=''}
}
function sync(){
 mount();
 options.classList.toggle('jt-six-bank-active',active()&&material.classList.contains('jt-u-bank'));
 if(!db||!active())return;
 if(readySelection()&&material.classList.contains('jt-u-bank'))queueUpload();
}
const search=new URL(BANK,source);
fetch(search,{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.json()}).then(json=>{
 if(!Array.isArray(json.units)||json.units.length!==50)throw Error('50 unitateko katalogoa ez dago osorik');
 if(json.units.some(u=>!u.code||!Array.isArray(u.questions)||u.questions.length<10))throw Error('Galdera-bankua ez da zuzena');
 db=json;populate();mount();update();
}).catch(e=>status('Katalogoa kargatzean errorea: '+e.message,true));
document.addEventListener('click',event=>{
 if(!active()||!material.classList.contains('jt-u-bank'))return;
 if(event.target.closest('#begin') && (!readySelection()||loadedSignature!==choices.join('|'))){
  event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();
  status('Hautatu sei gai desberdin eta itxaron galderak prest egon arte.',true);
 }
},true);
nav.addEventListener('click',()=>setTimeout(sync,0),true);
material.addEventListener('click',e=>{if(e.target.closest('#jtUnifiedBank,#jtUnifiedLocal'))setTimeout(sync,0)},true);
const attach=()=>document.getElementById(FRAME_ID)?.addEventListener('load',()=>setTimeout(sync,100));
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',attach,{once:true});else attach();
new MutationObserver(()=>{if(active()&&!wrap.isConnected)mount()}).observe(options,{childList:true});
mount();
})();