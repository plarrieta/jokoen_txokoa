import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const base='http://127.0.0.1:8765/sarrerak.html?jokoa=';
const files=[
 'ARGI_UNITATEA_TXANTILOIA_XLSX.xlsx',
 'PANEL_EZKUTUAK_TXANTILOIA_XLSX_PROBA01.xlsx',
 'NOR_DA_NOR_TXANTILOIA_XLSX_PROBA01.xlsx',
 'TRIVIAL_TXANTILOIA_XLSX_PROBA01.xlsx',
 'BINGO_TXANTILOIA_XLSX_PROBA01.xlsx',
 'LETREN_ERAZTUNAK_TXANTILOIA_XLSX.xlsx',
 null,
 'IRAKURKETA_PARTEKATUA_TXANTILOIA_XLSX.xlsx'
];
const b=await chromium.launch({headless:true,args:['--no-sandbox']});
try {
 for(const width of [1280,390]) {
  const page=await b.newPage({viewport:{width,height:900}});
  for(let i=0;i<8;i++){
   await page.goto(base+i,{waitUntil:'domcontentloaded',timeout:45000});
   await page.locator('#nav button').nth(i).waitFor({state:'attached',timeout:15000});
   if(i===6){
    await page.waitForTimeout(300);
    assert.equal(await page.locator('#jt-txantiloia-soilik').count(),0);
   } else {
    const link=page.locator('#jt-txantiloia-soilik');
    await link.waitFor({state:'visible',timeout:15000});
    assert.equal(await link.count(),1);
    assert.match(await link.getAttribute('href'),new RegExp(files[i].replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'$'));
    assert.notEqual(await link.getAttribute('download'),null);
    const box=await link.boundingBox();
    assert.ok(box && box.width>0 && box.height>=40, 'invisible button');
    console.log('PASS',width,'game',i,(await link.textContent()).trim());
   }
  }
  await page.close();
 }
} finally { await b.close(); }
