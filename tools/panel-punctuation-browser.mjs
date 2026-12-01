import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox']});
try {
 const page=await browser.newPage({viewport:{width:1366,height:900}});
 await page.goto('http://127.0.0.1:8765/V02_JOKOAK/PANEL_EZKUTUAK_V2_BATERATUA.html',{waitUntil:'domcontentloaded'});
 const result=await page.evaluate(()=>{
  const cells=makeGrid('ZIRKUITUAREN HIRU MAGNITUDE NAGUSIAK TENTSIOA (V), INTENTSITATEA (A) ETA ERRESISTENTZIA (Ω) DIRA');
  const example=cells.filter(c=>c.char && ['(',')',',','Ω','A','V','T','Z'].includes(c.char)).map(c=>({char:c.char,shown:c.revealed}));
  return {example,lettersHidden:cells.filter(c=>/[A-ZÑ]/.test(c.char)).every(c=>!c.revealed),symbolsShown:cells.filter(c=>c.char&&!/[A-ZÑ]/.test(c.char)).every(c=>c.revealed)};
 });
 console.log('PANEL_PUNCTUATION_GRID_TEST',JSON.stringify(result));
 assert.equal(result.lettersHidden,true,'letters still begin hidden');
 assert.equal(result.symbolsShown,true,'all non-keyboard characters begin visible');
 assert.ok(result.example.some(x=>x.char==='Ω'&&x.shown));
 assert.ok(result.example.some(x=>x.char==='('&&x.shown));
 assert.ok(result.example.some(x=>x.char===','&&x.shown));
 await page.goto('http://127.0.0.1:8765/sarrerak.html?jokoa=1',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>!!document.querySelector('#jtPanelGame')?.contentWindow?.makeGrid,{timeout:15000});
 const integrated=await page.evaluate(()=>{
  const frame=document.querySelector('#jtPanelGame').contentWindow;
  const cells=frame.makeGrid('PILA (V), KORRONTEA (A), ERRESISTENTZIA (Ω) ETA 230 V');
  return {lettersHidden:cells.filter(c=>/[A-ZÑ]/.test(c.char)).every(c=>!c.revealed),symbolsShown:cells.filter(c=>c.char&&!/[A-ZÑ]/.test(c.char)).every(c=>c.revealed)};
 });
 console.log('PANEL_INTEGRATED_PUNCTUATION',JSON.stringify(integrated));
 assert.equal(integrated.lettersHidden,true);
 assert.equal(integrated.symbolsShown,true);
 console.log('PANEL_PUNCTUATION_BOTH_VERSIONS_OK');
}finally{await browser.close()}
