import { chromium } from 'playwright';
import { strict as assert } from 'node:assert';
import { mkdirSync, writeFileSync } from 'node:fs';
const base='http://127.0.0.1:8765';
const out='artifacts/proba59-browser';
mkdirSync(out,{recursive:true});
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
const report=[];
try{
 for(const width of [1366,390]){
  const context=await browser.newContext({viewport:{width,height:900},acceptDownloads:true});
  const page=await context.newPage();
  for(let index=0;index<8;index++){
   const url=`${base}/sarrerak.html?jokoa=${index}`;
   const consoleErrors=[];
   page.on('pageerror', e=>consoleErrors.push(e.message));
   await page.goto(url,{waitUntil:'domcontentloaded',timeout:45000});
   await page.locator('#nav button').first().waitFor({state:'attached',timeout:15000});
   // The template button is inserted asynchronously after preparation DOM is built.
   await page.locator('#jt-txantiloia-proba58').waitFor({state:'attached',timeout:15000});
   await page.waitForTimeout(300);
   const v=await page.evaluate(()=>{
    const nav=[...document.querySelectorAll('#nav button')];
    const btn=document.querySelector('#jt-txantiloia-proba58');
    const box=btn?.getBoundingClientRect();
    const visible=(el)=>!!(el&&el.getBoundingClientRect().width>0&&el.getBoundingClientRect().height>0&&getComputedStyle(el).visibility!=='hidden');
    const buttons=[...document.querySelectorAll('#jtBankPilot .jt-bank-tabs button, #jtBankPilot .jt-bank-tabs a')].filter(visible);
    const overlaps=[];
    for(let i=0;i<buttons.length;i++)for(let j=i+1;j<buttons.length;j++){
     const a=buttons[i].getBoundingClientRect(),b=buttons[j].getBoundingClientRect();
     if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>3&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>3)
      overlaps.push([buttons[i].textContent.trim(),buttons[j].textContent.trim()]);
    }
    return {
     title:document.querySelector('#title')?.textContent?.trim()||'',
     nav:nav.length,active:nav.findIndex(x=>x.classList.contains('active')),
     buttonText:btn?.textContent?.trim(),href:btn?.getAttribute('href')||'',
     download:btn?.hasAttribute('download'),visible:visible(btn),
     withinViewport:!!box&&box.left>=-2&&box.right<=innerWidth+2,
     duplicates:document.querySelectorAll('#jt-txantiloia-proba58').length,
     overlappingBankButtons:overlaps
    };
   });
   const expected=index===6?'TXANTILOIAK · AZALPENA':'TXANTILOIA DESKARGATU';
   const result={width,index,...v,pageErrors:consoleErrors.slice(0,8)};
   report.push(result);
   assert.equal(v.nav,8,'8 nav buttons: '+JSON.stringify(result));
   assert.equal(v.active,index,'active index mismatch: '+JSON.stringify(result));
   assert.equal(v.buttonText,expected,'wrong template label: '+JSON.stringify(result));
   assert.ok(v.href,'missing template link: '+JSON.stringify(result));
   assert.equal(v.download,index!==6,'download mismatch: '+JSON.stringify(result));
   assert.equal(v.visible,true,'button invisible: '+JSON.stringify(result));
   assert.equal(v.duplicates,1,'duplicate template buttons: '+JSON.stringify(result));
   assert.equal(v.withinViewport,true,'template off screen: '+JSON.stringify(result));
   assert.equal(v.overlappingBankButtons.length,0,'buttons overlap: '+JSON.stringify(result));
   await page.screenshot({path:`${out}/game-${index}-${width}.png`,fullPage:true});
   console.log('PASS',width,index,v.title,expected,'runtime JS errors:',consoleErrors.length);
   page.removeAllListeners('pageerror');
  }
  await context.close();
 }
}finally{
 writeFileSync(`${out}/report.json`,JSON.stringify(report,null,2));
 await browser.close();
}
