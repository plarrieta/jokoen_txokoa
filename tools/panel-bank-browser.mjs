import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:1366,height:900}});
try {
 await page.goto('http://127.0.0.1:8765/sarrerak.html?jokoa=1',{waitUntil:'domcontentloaded'});
 await page.locator('#jtUnifiedBank').click();
 await page.waitForTimeout(900);
 const panel=page.locator('#jtBankPilot');
 const snap=await panel.evaluate(e=>({
  text:e.innerText.slice(0,2000),
  buttons:[...e.querySelectorAll('button')].map(b=>({id:b.id,txt:b.innerText.slice(0,70)})).slice(0,20),
  selects:[...e.querySelectorAll('select')].map(b=>({id:b.id,options:b.options.length})),
  cards:[...e.querySelectorAll('[class*=card],[class*=item],li')].length
 }));
 console.log('PANEL_BROWSER_AUDIT',JSON.stringify(snap));
 assert.match(snap.text,/54 jarduera|54 actividades|54 jardu/i);
 await page.getByText('BG01 ·', {exact:false}).first().waitFor({timeout:15000});
 const target=page.getByText('BG01 ·',{exact:false}).first();
 console.log('BG01_ROW',await target.innerText());
 console.log('PANEL_50_CATALOG_VISIBLE');
} finally {await browser.close()}
