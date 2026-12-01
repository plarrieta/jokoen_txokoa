import { chromium } from 'playwright';
const b=await chromium.launch({headless:true,args:['--no-sandbox']});
try {
 const p=await b.newPage({viewport:{width:1366,height:900}});
 for(let i=0;i<8;i++){
  await p.goto('http://127.0.0.1:8765/sarrerak.html?jokoa='+i,{waitUntil:'domcontentloaded'});
  await p.waitForTimeout(1000);
  const x=await p.evaluate(()=>{
   let vis=e=>!!e&&!!(e.offsetWidth||e.offsetHeight||e.getClientRects().length);
   const material=document.getElementById('material');
   let buttons=[...material.querySelectorAll('button,a')].filter(e=>/BANKU|XLSX|TXANTILOI|HAUTATU/i.test(e.textContent||'')).slice(0,20);
   return {
     title:document.querySelector('#title')?.textContent,
     materialHTML:material?.outerHTML.slice(0,2000),
     btns:buttons.map(e=>({id:e.id,txt:e.textContent.trim().slice(0,75),parent:e.parentElement?.id||e.parentElement?.className,shown:vis(e),bbox:(r=>({x:r.x,y:r.y,w:r.width,h:r.height}))(e.getBoundingClientRect())})),
     root:document.getElementById('jtBankPilot')?.hidden,\n     controls:[...document.querySelectorAll('#material button')].filter(e=>/BANKUKO JARDUERAK|NIRE XLSX KARGATU/.test(e.textContent||'')).map(e=>({id:e.id,vis:vis(e),anc:[e.parentElement,e.parentElement?.parentElement,e.parentElement?.parentElement?.parentElement].filter(Boolean).map(a=>({tag:a.tagName,id:a.id,cls:a.className,hidden:a.hidden,display:getComputedStyle(a).display,childIds:[...a.children].slice(0,12).map(x=>x.id||x.className)}))})),
     publicHidden:document.getElementById('jtBankPublic')?.hidden,
     localHidden:document.getElementById('jtBankLocal')?.hidden
   }
  });
  console.log('GAME',i,JSON.stringify(x));
 }
 await p.close();
}finally{await b.close()}
