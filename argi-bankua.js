/* ARGI: 50-unit resource bank; original content never modified.
   XLSX exports retain the spreadsheet importer's three-sheet structure. */
(()=>{
'use strict';
const dataURL='JARDUEREN_BANKUA/01_ARGI/argi-50-iturria.json';
const state={db:null,filter:'',q:''};
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const textEncoder=new TextEncoder();
const xml=s=>String(s??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'}[c]));
const headers=['ID','SOLAIRUA','IZENBURUA','MOTA','IRAKURGAIA','GALDERA','AUKERA_1','AUKERA_2','AUKERA_3','AUKERA_4','ZUZENA_1_4','BIKOTEA_1_EZK','BIKOTEA_1_ESK','BIKOTEA_2_EZK','BIKOTEA_2_ESK','BIKOTEA_3_EZK','BIKOTEA_3_ESK','BIKOTEA_4_EZK','BIKOTEA_4_ESK','BIKOTEA_5_EZK','BIKOTEA_5_ESK','BIKOTEA_6_EZK','BIKOTEA_6_ESK','MEMORIA_ESALDIA','AZALPENA','ITURRIA','PDF_ORRIALDEA'];
function letter(n){let out='';for(n++;n;n=Math.floor((n-1)/26))out=String.fromCharCode(65+(n-1)%26)+out;return out}
function worksheet(rows){
 let out='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"/></sheetViews><sheetFormatPr defaultRowHeight="18"/><sheetData>';
 for(let r=0;r<rows.length;r++){
  out+='<row r="'+(r+1)+'">';
  for(let c=0;c<rows[r].length;c++){
   const val=rows[r][c];if(val===null||val===undefined||val==='')continue;
   const addr=letter(c)+(r+1);
   if(typeof val==='number'&&Number.isFinite(val))out+='<c r="'+addr+'"><v>'+val+'</v></c>';
   else out+='<c r="'+addr+'" t="inlineStr"><is><t xml:space="preserve">'+xml(val)+'</t></is></c>';
  }
  out+='</row>';
 }
 return out+'</sheetData></worksheet>';
}
function crc32(bytes){
 let c=-1;
 for(const byte of bytes){
  c^=byte;
  for(let j=0;j<8;j++)c=(c>>>1)^(-(c&1)&0xEDB88320);
 }
 return(c^-1)>>>0;
}
function zipStore(files){
 const locals=[],centrals=[];let offset=0;
 const u16=(v)=>[v&255,(v>>>8)&255],u32=v=>[v&255,(v>>>8)&255,(v>>>16)&255,(v>>>24)&255];
 const bytes=(numbers)=>Uint8Array.from(numbers);
 for(const [name,content] of files){
  const filename=textEncoder.encode(name),data=textEncoder.encode(content),crc=crc32(data);
  const local=bytes([0x50,0x4B,0x03,0x04,...u16(20),...u16(0x0800),...u16(0),...u16(0),...u16(0),...u32(crc),...u32(data.length),...u32(data.length),...u16(filename.length),...u16(0)]);
  locals.push(local,filename,data);
  centrals.push(bytes([0x50,0x4B,0x01,0x02,...u16(20),...u16(20),...u16(0x0800),...u16(0),...u16(0),...u16(0),...u32(crc),...u32(data.length),...u32(data.length),...u16(filename.length),...u16(0),...u16(0),...u16(0),...u16(0),...u32(0),...u32(offset)]),filename);
  offset+=local.length+filename.length+data.length;
 }
 let centralSize=0;for(const c of centrals)centralSize+=c.length;
 const end=bytes([0x50,0x4B,0x05,0x06,...u16(0),...u16(0),...u16(files.length),...u16(files.length),...u32(centralSize),...u32(offset),...u16(0)]);
 return new Blob([...locals,...centrals,end],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
}
function workbook(unit,entry){
 const id=entry.xlsx_id;
 const unitRows=[['EREMUA','BALIOA'],['ID',id],['IZENBURUA',entry.code+' · '+entry.title],['ITURRIAREN_IZAERA',unit.iturriaren_izaera??'ARGI 50 unitateak · '+entry.code]];
 const challengeRows=[headers];
 unit.erronkak.forEach((e,i)=>{
  const at=e.atazak||{},row=Array(27).fill('');
  row[0]=id+'-'+String(i+1).padStart(2,'0');
  row[1]=Number(e.solairua)||1;row[2]=e.izenburua||'';row[3]=e.mota||'';row[4]=e.irakurgaia||'';row[5]=e.galdera||'';
  if(e.mota==='aukeratu'){
   (at.aukerak||[]).slice(0,4).forEach((a,j)=>row[6+j]=String(a));
   row[10]=Number(at.zuzena)+1;
  }
  if(e.mota==='lotu')(at.bikoteak||[]).slice(0,6).forEach((pair,j)=>{row[11+j*2]=String(pair[0]??'');row[12+j*2]=String(pair[1]??'')});
  if(e.mota==='memoria')row[23]=at.esaldia||'';
  row[24]=e.azalpena||'';row[25]=e.iturria?.fitxategia||'';row[26]=Number(e.iturria?.pdf_orrialdea)||'';
  challengeRows.push(row);
 });
 const help=[
  ['ARGI — XLSX ERABILERA'],
  ['UNITATEA: ID PX formatuan erabiltzen da, integratutako MA/FK/BG/TE kodeekin talka ez egiteko.'],
  ['JATORRIZKO UNITATEA: '+entry.code+' — '+entry.title],
  ['ERRONKAK: aukeratu / lotu / memoria.'],
  ['aukeratu: AUKERA_1..4 eta ZUZENA_1_4 (1, 2, 3 edo 4).'],
  ['lotu: gehienez 6 bikote.'],
  ['memoria: MEMORIA_ESALDIA.'],
  ['Iturria: https://github.com/plarrieta/jokoen_txokoa/tree/main/V02_JOKOAK/ARGI/unitateak'],
  ['OHARRA: deskargatutako kopia editagarria da; galderak aldatu ondoren, NIRE XLSX KARGATU erabili.']
 ];
 const types='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'+[1,2,3].map(i=>'<Override PartName="/xl/worksheets/sheet'+i+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>').join('')+'</Types>';
 const rels='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>';
 const wb='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="UNITATEA" sheetId="1" r:id="rId1"/><sheet name="ERRONKAK" sheetId="2" r:id="rId2"/><sheet name="LAGUNTZA" sheetId="3" r:id="rId3"/></sheets></workbook>';
 const wbRels='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+[1,2,3].map(i=>'<Relationship Id="rId'+i+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet'+i+'.xml"/>').join('')+'<Relationship Id="rId4" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>';
 const styles='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="1"><font><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/></cellXfs></styleSheet>';
 return zipStore([['[Content_Types].xml',types],['_rels/.rels',rels],['xl/workbook.xml',wb],['xl/_rels/workbook.xml.rels',wbRels],['xl/styles.xml',styles],['xl/worksheets/sheet1.xml',worksheet(unitRows)],['xl/worksheets/sheet2.xml',worksheet(challengeRows)],['xl/worksheets/sheet3.xml',worksheet(help)]]);
}
async function download(entry){
 const unit=state.db.units[entry.code];
 if(!unit){$('state').textContent=entry.code+' unitatea berezia da; XLSX egokitzapena egiteke dago.';return}
 const file=workbook(unit,entry);
 const url=URL.createObjectURL(file),a=document.createElement('a');
 a.href=url;a.download='ARGI_'+entry.code+'_'+entry.xlsx_id+'.xlsx';a.style.display='none';document.body.appendChild(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),2000);
 $('state').textContent=entry.code+' · XLSX sortua ('+unit.erronkak.length+' erronka).';
}
async function copy(url){
 try{await navigator.clipboard.writeText(url);$('state').textContent='Esteka kopiatuta.'}
 catch{$('state').textContent='Kopiatu esteka: '+url}
}
function render(){
 const list=$('list');list.replaceChildren();
 const q=state.q.toLocaleLowerCase('eu');
 const entries=state.db.entries.filter(e=>(!state.filter||e.subject===state.filter)&&(!q||(e.code+' '+e.subject+' '+e.title).toLocaleLowerCase('eu').includes(q)));
 $('count').textContent=entries.length+' / 50 unitate';
 for(const entry of entries){
  const item=document.createElement('article');item.className='item';
  const info=document.createElement('div');info.className='description';
  const main=document.createElement('div');main.className='main';main.textContent=entry.code+' · '+entry.title;
  const sub=document.createElement('div');sub.className='sub';sub.textContent=entry.subject;
  info.append(main,sub);
  const actions=document.createElement('div');actions.className='actions';
  const play=document.createElement('a');play.href=entry.url;play.target='_blank';play.rel='noopener';play.className='act play';play.textContent='▶ JOKATU';actions.append(play);
  const cp=document.createElement('button');cp.type='button';cp.className='act';cp.textContent='ESTEKA KOPIATU';cp.addEventListener('click',()=>copy(entry.url));actions.append(cp);
  if(entry.source_format==='standard'){
   const dl=document.createElement('button');dl.type='button';dl.className='act dl';dl.textContent='↓ XLSX DESKARGATU';dl.addEventListener('click',()=>download(entry));actions.append(dl);
  }else{
   const span=document.createElement('span');span.className='special';span.textContent='XLSX egokitzapena egiteke';actions.append(span);
  }
  item.append(info,actions);list.append(item);
 }
}
fetch(dataURL,{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('Katalogoa ezin kargatu');return r.json()}).then(db=>{
 if(db.entries.length!==50||Object.keys(db.units).length!==49)throw Error('Katalogoaren datuak osatu gabe');
 state.db=db;
 const subject=$('subject');
 for(const value of [...new Set(db.entries.map(e=>e.subject))]){
  const option=document.createElement('option');option.value=value;option.textContent=value;subject.append(option);
 }
 subject.addEventListener('change',()=>{state.filter=subject.value;render()});
 $('query').addEventListener('input',e=>{state.q=e.target.value;render()});
 $('state').textContent='50 unitate. 49 XLSX editagarri; FK06 joko berezia da.';
 render();
}).catch(e=>{$('state').textContent='ERROREA: '+e.message});
})();
