import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:980,height:850}});
try{
 await page.goto('http://127.0.0.1:8765/ikasleak.html',{waitUntil:'domcontentloaded'});
 assert.equal(await page.locator('.game').count(),2);
 const links=await page.locator('.enter').evaluateAll(as=>as.map(a=>a.getAttribute('href')));
 assert.deepEqual(links,['definizioak_ikasleak.html','jokoak/08_irak/index.html']);
 await page.goto('http://127.0.0.1:8765/definizioak_ikasleak.html',{waitUntil:'domcontentloaded'});
 await page.locator('#join').waitFor();
 await page.waitForFunction(()=>!document.querySelector('#join').disabled,{timeout:35000});
 const sel=await page.frameLocator('#game').locator('#options select').inputValue();
 const selected=await page.frameLocator('#game').locator('#options select option:checked').innerText();
 assert.equal(selected,'Ikaslea');
 assert.equal(await page.frameLocator('#game').locator('#jtDefMail').count(),0);
 assert.equal(await page.frameLocator('#game').locator('#jtDefNick').count(),1);
 assert.equal(await page.locator('#pin').isVisible(),true);
 assert.equal(await page.locator('#nick').isVisible(),true);
 await page.locator('#join').click();
 assert.match(await page.locator('#state').innerText(),/PINa/);
 await page.locator('#pin').fill('123456');
 await page.locator('#nick').fill('Ikasle Proba');
 console.log('READY_FOR_REAL_SESSION',sel,selected);
 console.log('TWO_LOGIN_FIELDS_AND_NO_TEACHER_FIELDS_PASS');
} finally {await browser.close()}
