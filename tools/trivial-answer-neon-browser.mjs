import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const b=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox']});
async function inspect(page,integrated){
 const result=await page.evaluate(integrated=>{
  const win=integrated?document.getElementById('jtTrivialGame')?.contentWindow:window;
  const doc=win?.document;
  if(!win||!doc||!doc.getElementById('optionsBox'))return {missing:true};
  const box=doc.getElementById('optionsBox');
  box.innerHTML=['A','B','C','D'].map((x,i)=>'<div class="option-card" data-index="'+i+'">'+x+'</div>').join('');
  win.eval("currentCorrect='C';paintAnswers(-1)");
  const shown=[...box.querySelectorAll('.option-card')].map(e=>({label:e.textContent,status:e.getAttribute('data-answer-reveal'),bg:e.style.background,border:e.style.border,opacity:e.style.opacity,shadow:e.style.boxShadow}));
  win.eval('resetOptionColors()');
  const reset=[...box.querySelectorAll('.option-card')].map(e=>({status:e.getAttribute('data-answer-reveal'),shadow:e.style.boxShadow,opacity:e.style.opacity}));
  return {shown,reset};
 },integrated);
 console.log(integrated?'INTEGRATED_NEON':'STANDALONE_NEON',JSON.stringify(result));
 assert.equal(result.shown.length,4);
 assert.deepEqual(result.shown.map(x=>x.status),['wrong','wrong','correct','wrong']);
 assert.ok(result.shown.every(x=>x.opacity==='1'));
 assert.ok(result.shown.every(x=>x.shadow.includes('rgb')));
 assert.ok(result.shown[2].bg.includes('0, 220, 116'));
 assert.ok(result.shown.filter(x=>x.status==='wrong').every(x=>x.bg.includes('255, 32, 78')));
 assert.ok(result.reset.every(x=>x.status===null&&!x.shadow&&x.opacity==='1'));
}
try{
 const page=await b.newPage({viewport:{width:1366,height:900}});
 await page.goto('http://127.0.0.1:8765/V02_JOKOAK/TRIVIAL_TXOKO_V02.html',{waitUntil:'domcontentloaded'});
 await inspect(page,false);
 await page.goto('http://127.0.0.1:8765/sarrerak.html?jokoa=3',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>!!document.getElementById('jtTrivialGame')?.contentWindow?.document?.getElementById('optionsBox'),null,{timeout:15000});
 await inspect(page,true);
 console.log('TRIVIAL_GREEN_RED_NEON_BOTH_VERSIONS_OK');
}finally{await b.close()}
