import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const b=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox']});
try {
 const p=await b.newPage({viewport:{width:1366,height:900},acceptDownloads:true});
 await p.goto('http://127.0.0.1:8765/sarrerak.html?jokoa=1',{waitUntil:'domcontentloaded'});
 await p.locator('#jtUnifiedBank').click();
 await p.locator('#jtBankPilot').waitFor({state:'visible',timeout:15000});
 await p.waitForFunction(()=>document.querySelector('#jtBankCount')?.textContent?.includes('54'),{timeout:15000});
 const n=await p.locator('#jtBankCards .jt-bank-card').count();
 assert.equal(n,54,'all 50 new and 4 original resources should show');
 const links=p.locator('#jtBankCards .jt-bank-xlsx-download');
 assert.equal(await links.count(),54,'every bank card has exactly one download link');
 for(const a of await links.all()){
  const href=await a.getAttribute('href');
  assert.ok(href&&href.endsWith('.xlsx'),href);
 }
 const cards=p.locator('#jtBankCards .jt-bank-card');
 assert.equal(await cards.first().locator('button').count(),1,'original HAUTATU should be preserved');
 const fileEvent=p.waitForEvent('download',{timeout:15000});
 await links.first().click();
 const dl=await fileEvent;
 await dl.saveAs('/tmp/panel-recurso-descargado.xlsx');
 assert.match(dl.suggestedFilename(),/\.xlsx$/i);
 console.log('PANEL_XLSX_DOWNLOAD_OK',dl.suggestedFilename());
 await p.locator('#jtFilterSubject').selectOption({label:'Teknologia eta Digitalizazioa'});
 await p.waitForTimeout(300);
 assert.equal(await p.locator('#jtBankCards .jt-bank-card').count(),11,'11 technology units visible');
 assert.equal(await p.locator('#jtBankCards .jt-bank-xlsx-download').count(),11);
 const one=p.locator('#jtBankCards .jt-bank-card').first();
 await one.locator('button').click();
 await p.locator('#jtBankFeedback').getByText(/hautatuta/).waitFor({timeout:20000}).catch(()=>{});
 assert.match(await p.locator('#jtBankFeedback').innerText(),/hautatuta/,'HAUTATU still works after patch');
 console.log('PANEL_11_TECHNOLOGY_CARDS_OK');
 console.log('PANEL_ALL_54_LINKS_AND_SELECTION_OK');
}finally{await b.close()}
