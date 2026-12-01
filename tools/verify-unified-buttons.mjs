import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const b=await chromium.launch({headless:true,args:['--no-sandbox']});
const base='http://127.0.0.1:8765/sarrerak.html?jokoa=';
try {
 const p=await b.newPage({viewport:{width:1366,height:900}});
 for(let i=0;i<8;i++){
  await p.goto(base+i,{waitUntil:'domcontentloaded',timeout:45000});
  await p.waitForTimeout(300);
  const a=await p.evaluate(()=>{
   const material=document.getElementById('material');
   const shown=e=>!!e&&!!(e.offsetWidth||e.offsetHeight||e.getClientRects().length);
   const blocks=[...material.children].map(x=>({id:x.id,cls:x.className,vis:shown(x),tag:x.tagName}));
   const targ=document.getElementById('jtUnifiedButtons');
   const links=[...targ.children].map(x=>({tag:x.tagName,id:x.id,text:x.textContent,vis:shown(x),box:[x.getBoundingClientRect().x,x.getBoundingClientRect().y,x.getBoundingClientRect().width,x.getBoundingClientRect().height]}));
   return {game:document.querySelector('#title')?.textContent,blocks,links,mode:material.className,argi:[...document.querySelectorAll('[id*=Argi],[id*=argi]')].filter(shown).slice(0,40).map(x=>({id:x.id,tag:x.tagName,text:x.textContent?.trim().slice(0,80)}))};
  });
  console.log('INITIAL',i,JSON.stringify(a));
  if(i===0){
    assert.equal(a.links.filter(x=>x.vis).length,3,'ARGI initial three equal controls');
    const before=await p.evaluate(()=>({
      main:!!document.querySelector('#jtArgiShare .jt59-main')?.offsetWidth,
      advanced:!!document.querySelector('#jtArgiShare .jt59-advanced')?.offsetWidth
    }));
    assert.equal(before.main,false,'ARGI bank collapsed');
    assert.equal(before.advanced,false,'ARGI XLSX collapsed');
    await p.locator('#jtUnifiedBank').click();
    const bank=await p.evaluate(()=>({
      main:!!document.querySelector('#jtArgiShare .jt59-main')?.offsetWidth,
      mode:document.getElementById('jtUnitMode')?.value
    }));
    assert.ok(bank.main&&bank.mode==='built','ARGI bank opens built-in units');
    await p.locator('#jtUnifiedLocal').click();
    const local=await p.evaluate(()=>({
      advanced:!!document.querySelector('#jtArgiShare .jt59-advanced')?.offsetWidth,
      local:!!document.getElementById('jtArgiLocalBlock')?.offsetWidth,
      mode:document.getElementById('jtUnitMode')?.value
    }));
    assert.ok(local.advanced&&local.local&&local.mode==='local','ARGI XLSX opens local form');
    await p.locator('#jtUnifiedLocal').click();
    const closed=await p.evaluate(()=>({
      main:!!document.querySelector('#jtArgiShare .jt59-main')?.offsetWidth,
      advanced:!!document.querySelector('#jtArgiShare .jt59-advanced')?.offsetWidth
    }));
    assert.ok(!closed.main&&!closed.advanced,'ARGI collapsed again');
    console.log('ARGI_SWITCH_OK',JSON.stringify({before,bank,local,closed}));
    continue
   }
  if(i===6){assert.equal(a.links.filter(x=>x.vis).length,0);continue}
  assert.equal(a.links.filter(x=>x.vis).length,3,'initial buttons '+i);
  if(i!==0){
   const three=a.links.filter(x=>x.vis);
   assert.ok(three.every(x=>Math.abs(x.box[1]-three[0].box[1])<2),'alignment game '+i);
   assert.ok(three.every(x=>Math.abs(x.box[2]-three[0].box[2])<2),'width game '+i);
   assert.ok(three.every(x=>Math.abs(x.box[3]-three[0].box[3])<2),'height game '+i);
   assert.equal(a.blocks.filter(x=>x.vis&&x.id!=='materialTitle'&&x.id!=='jtUnifiedButtons').length,0,'closed initial '+i);
   await p.locator('#jtUnifiedBank').click();
   await p.waitForTimeout(120);
   const bank=await p.evaluate(()=>{
    let m=document.getElementById('material'),panel=m.querySelector('[data-jt-u-active-panel]');
    return {klass:m.className, visible:!!panel&&(panel.offsetWidth>0), listVisible:!!panel?.querySelector('[id$=List],#jtBankPublic')?.offsetWidth};
   });
   console.log('BANK',i,JSON.stringify(bank));
   assert.ok(bank.visible,'bank panel visible '+i);
   assert.ok(bank.listVisible,'bank list visible '+i);
   await p.locator('#jtUnifiedLocal').click();
   await p.waitForTimeout(120);
   const local=await p.evaluate(()=>({klass:document.getElementById('material').className,field:[...document.querySelectorAll('#material input[type=file]')].some(x=>x.offsetWidth>0)}));
   console.log('SWITCH',i,JSON.stringify({bank,local}));
   assert.ok(local.klass.includes('jt-u-local'),'local mode '+i);
   await p.locator('#jtUnifiedLocal').click();
   assert.ok((await p.locator('#material').getAttribute('class')).includes('jt-u-ready'),'collapse local '+i);
  }
 }
 await p.close();
}finally{await b.close()}
