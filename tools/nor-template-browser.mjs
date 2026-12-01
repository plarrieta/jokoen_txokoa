import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const b=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox']});
try {
 const p=await b.newPage({viewport:{width:1366,height:900},acceptDownloads:true});
 p.on('pageerror',e=>console.log('PARENT_PAGE_ERROR',String(e)));
 await p.goto('http://127.0.0.1:8765/sarrerak.html?jokoa=2',{waitUntil:'domcontentloaded'});
 await p.locator('#jtUnifiedLocal').click();
 await p.waitForTimeout(500);
 const inspection=await p.evaluate(()=>({
  visibleInputs:[...document.querySelectorAll('input[type=file]')].map(e=>({id:e.id,outer:e.outerHTML.slice(0,200),visible:!!(e.offsetWidth||e.offsetHeight||e.getClientRects().length)})),
  notice:document.querySelector('#notice')?.innerText,
  localShown:document.querySelector('#material')?.className,
  templateUrl:[...document.querySelectorAll('a')].find(a=>a.textContent?.includes('TXANTILOIA DESKARGATU'))?.getAttribute('href')
 }));
 console.log('NOR_SETUP_INSPECTION',JSON.stringify(inspection));
 assert.match(inspection.templateUrl||'',/NOR_DA_NOR_TXANTILOIA_GALDERAK_XLSX.xlsx$/);
 const input=p.locator('#material input[type=file]').first();
 await input.setInputFiles('adibideak/NOR_DA_NOR_TXANTILOIA_GALDERAK_XLSX.xlsx');
 await p.waitForFunction(()=>String(document.getElementById('notice')?.innerText||'').includes('12 txartel'),null,{timeout:16000});
 console.log('NOR_NEW_TEMPLATE_IMPORTED',await p.locator('#notice').innerText());
 assert.equal(await p.locator('#begin').isDisabled(),false,'original game enabled');
 await p.locator('#begin').click();
 const f=p.frameLocator('#jtNorGame');
 await f.locator('#board .tile').first().waitFor({timeout:15000});
 assert.equal(await f.locator('#board .tile').count(),12);
 const q=await f.locator('#questionButtons .option').allInnerTexts();
 console.log('NOR_NEW_FULL_QUESTIONS',JSON.stringify(q.slice(0,4)));
 assert.equal(q.length,11);
 assert.ok(q.includes('Gas bat al da 20 °C-an eta 1 atm-an?'),'question preserved with capitals');
 assert.ok(q.every(x=>x.endsWith('?')&&!x.endsWith('??')),'question mark not duplicated');
 const description=await f.locator('#board .tile .formula').first().innerText();
 assert.match(description,/Formula:/,'explanation appears on card');
 console.log('NOR_FULL_QUESTION_TEMPLATE_OK');
 // Standalone V7 still accepts the old chemistry CSV with FORMULA and abbreviated field labels.
 await p.goto('http://127.0.0.1:8765/V02_JOKOAK/NOR_DA_NOR_V7.html',{waitUntil:'domcontentloaded'});
 await p.locator('#file').setInputFiles('V02_JOKOAK/TXANTILOIAK/NOR_DA_NOR_KIMIKA_TXANTILOIA.csv');
 await p.locator('#loadNotice').getByText(/12 txartel/).waitFor({timeout:10000});
 console.log('NOR_LEGACY_CSV_IMPORTED',await p.locator('#loadNotice').innerText());
 await p.locator('#start').click();
 const legacyQ=await p.locator('#questionButtons .option').allInnerTexts();
 assert.ok(legacyQ.includes('Metal elementua al da?'));
 console.log('NOR_BACKWARDS_COMPATIBILITY_OK');
}finally{await b.close()}
