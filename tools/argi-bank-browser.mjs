import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
const b=await chromium.launch({headless:true,args:['--no-sandbox']});
try {
 const p=await b.newPage({viewport:{width:1366,height:900},acceptDownloads:true});
 p.on('pageerror',e=>console.log('PAGE_ERROR',String(e)));
 p.on('console',m=>{if(m.type()==='error')console.log('BROWSER_CONSOLE_ERROR',m.text())});
 const url='http://127.0.0.1:8765/argi-bankua.html';
 await p.goto(url,{waitUntil:'domcontentloaded'});
 await p.getByText('50 / 50 unitate').waitFor({timeout:18000});
 assert.equal(await p.locator('.item').count(),50,'catalog must list 50 units');
 assert.equal(await p.locator('.item .dl').count(),49,'exactly 49 standard xlsx downloads');
 assert.equal(await p.locator('.item .special').count(),1,'FK06 custom is explicitly recognized');
 for(const code of ['MA01','BG01','FK07','TE11']){
  await p.locator('#query').fill(code);
  assert.equal(await p.locator('.item').count(),1,'search '+code);
  const event=p.waitForEvent('download',{timeout:15000});
  await p.locator('.item .dl').click();
  const download=await event;
  const filename=download.suggestedFilename();
  assert.match(filename,new RegExp('^ARGI_'+code+'_PX\\d\\d\\.xlsx$'));
  await download.saveAs('/tmp/'+filename);
  console.log('XLSX_DOWNLOAD_OK',filename);
 }
 await p.locator('#query').fill('');
 const standard=await p.locator('.item .main').allTextContents();
 const codes=standard.map(x=>(x.match(/^([A-Z]{2}\d{2})/)||[])[1]).filter(x=>x&&x!=='FK06');
 assert.equal(codes.length,49,'49 source-compatible ARGI units');
 const remaining=codes.filter(x=>!['MA01','BG01','FK07','TE11'].includes(x));
 for(let k=0;k<remaining.length;k+=5){
   // Fresh browser context avoids Chrome's automatic-download quota per origin.
   const ctx=await b.newContext({acceptDownloads:true});
   const q=await ctx.newPage();
   await q.goto(url,{waitUntil:'domcontentloaded'});
   await q.getByText('50 / 50 unitate').waitFor({timeout:15000});
   for(const code of remaining.slice(k,k+5)){
     await q.locator('#query').fill(code);
     const event=q.waitForEvent('download',{timeout:12000});
     await q.locator('.item .dl').click();
     const file=await event;
     assert.equal(file.suggestedFilename().startsWith('ARGI_'+code+'_'),true);
     await file.saveAs('/tmp/'+file.suggestedFilename());
     console.log('DOWNLOADED',code);
   }
   await ctx.close();
 }
 console.log('ALL_49_XLSX_DOWNLOADS_OK');
 await p.locator('#query').fill('FK06');
 assert.equal(await p.locator('.item').count(),1);
 assert.equal(await p.locator('.item .dl').count(),0);
 assert.equal(await p.locator('.item .play').count(),1);
 const gameHref=await p.locator('.item .play').getAttribute('href');
 assert.match(gameHref,/argi_ikaslea\.html\?unit=FK06/);
 await p.goto('http://127.0.0.1:8765/sarrerak.html?jokoa=0',{waitUntil:'domcontentloaded'});
 await p.locator('#jtUnifiedBank').click();
 await p.locator('#jtArgiBankFrameWrap iframe').waitFor({state:'visible',timeout:15000});
 const view=p.frameLocator('#jtArgiBankFrameWrap iframe');
 await view.getByText('50 / 50 unitate').waitFor({timeout:15000});
 assert.equal(await view.locator('.item').count(),50);
 console.log('ARGI_INTEGRATED_BANK_50_OK');
 await p.locator('#jtUnifiedLocal').click();
 const fileInput=p.locator('#jtArgiLocalBlock input[type=file]');
 console.log('ARGI_LOCAL_INPUT_COUNT',await fileInput.count());
 if(await fileInput.count()){
   await fileInput.setInputFiles('/tmp/ARGI_MA01_PX01.xlsx');
   await p.waitForTimeout(450);
   const detail=await p.evaluate(()=>({
     notice:document.getElementById('jtArgiLocalBlock')?.innerText.slice(-1300),
     option:document.getElementById('jtUnitMode')?.value,
     buttonIds:[...document.querySelectorAll('#jtArgiLocalBlock button')].map(e=>[e.id,e.textContent.trim().slice(0,50)])
   }));
   console.log('ARGI_XLSX_LOCAL_IMPORT_RESULT',JSON.stringify(detail));
 }
 await p.close();
} finally {await b.close()}
