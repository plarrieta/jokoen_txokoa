// PROBA59: static regression smoke tests. Run: node --test tests/proba59-smoke.test.mjs
// No account, external package, browser or Firebase access required.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const root = new URL('../', import.meta.url);
const file = p => readFileSync(new URL(p, root), 'utf8');
const exists = p => existsSync(new URL(p, root));
const names = [
  'ARGI','PANEL EZKUTUAK','NOR DA NOR?','GURE TRIVIAL PURSUIT',
  'BINGO!','LETREN ERAZTUNAK','DEFINIZIOEN TXAPELKETA','IRAKURKETA PARTEKATUA'
];
const templates = [
  'adibideak/ARGI_UNITATEA_TXANTILOIA_XLSX.xlsx',
  'adibideak/PANEL_EZKUTUAK_TXANTILOIA_XLSX_PROBA01.xlsx',
  'adibideak/NOR_DA_NOR_TXANTILOIA_XLSX_PROBA01.xlsx',
  'adibideak/TRIVIAL_TXANTILOIA_XLSX_PROBA01.xlsx',
  'adibideak/BINGO_TXANTILOIA_XLSX_PROBA01.xlsx',
  'adibideak/LETREN_ERAZTUNAK_TXANTILOIA_XLSX.xlsx',
  null,
  'adibideak/IRAKURKETA_PARTEKATUA_TXANTILOIA_XLSX.xlsx'
];
test('menu: exactly eight game cards, valid logos and destinations', () => {
  const page=file('index.html');
  const cards=[...page.matchAll(/<a class="game" href="([^"]+)"/g)];
  assert.equal(cards.length,8);
  cards.forEach((card,i)=>{
    assert.equal(card[1],`sarrerak.html?jokoa=${i}`);
    assert.ok(page.includes(names[i]),`Missing game title ${names[i]}`);
    const logo=`irudiak/${String(i+1).padStart(2,'0')}_${['argi','panel','nor','trivial','bingo','letren','def','irak'][i]}.png`;
    assert.ok(exists(logo),`Missing logo ${logo}`);
  });
  assert.ok(exists('sarrerak.html'));
});
test('all seven download paths exist and are used in catalog and prep',()=>{
  const catalog=file('txantiloiak.html');
  const prep=file('txantiloiak-prestaketa.js');
  const main=file('sarrerak.html');
  assert.equal(templates.filter(Boolean).length,7);
  for(const p of templates.filter(Boolean)){
    assert.ok(exists(p),`Missing XLSX: ${p}`);
    assert.ok(catalog.includes(p),`Missing in catalog: ${p}`);
    assert.ok(prep.includes(p),`Missing in preparation: ${p}`);
    const sig=readFileSync(new URL(p,root)).subarray(0,4);
    assert.equal(sig.toString('hex'),'504b0304',`Invalid ZIP signature: ${p}`);
  }
  assert.ok(prep.includes('isLiveDefinition=i===6'));
  assert.ok(catalog.includes('Definizioak zuzenean sortzen dira'));
  assert.ok(main.includes('txantiloiak-prestaketa.js'));
  assert.ok(main.includes('txantiloiak-prestaketa.css'));
  assert.ok(!/<base\s+href=["']https:\/\/plarrieta\.github\.io/i.test(main),'Hardcoded production base URL would defeat previews');
});
test('published-rule baseline retained in repo for definitions and shared reading',()=>{
 const rules=file('V02_JOKOAK/IRAKURKETA_PARTEKATUA/FIRESTORE_ARAUAK_V24_OSOAK.txt');
 const required=[
  'match /saioak/{id}','match /ezizenak/{key}','match /ikasleak/{uid}',
  'match /eskaerak/{uid}','match /recuperaciones/{uid}',
  "sessionPhase(id) in ['vote0','vote1','vote2','improvedvote']",
  "data.secondFinalists","data.winnerId",
  'match /irakurketa_saioak/{pin}',
  'match /partehartzaileak/{uid}',
  'match /irakurketa_saioak/{pin}/galdera_artxiboa/{questionId}',
  'allow read, write: if false;'
 ];
 for(const item of required)assert.ok(rules.includes(item),`Missing rule constraint: ${item}`);
});
test('definition game retains all voting phases and original competing in final',()=>{
 const game=file('V02_JOKOAK/DEFINIZIOAK_V47_IKASLEEN_PANTAILA_PROBA.html');
 for(const phase of ["'vote0'","'vote1'","'vote2'","'improve'","'improvedvote'","'finished'"])
   assert.ok(game.includes(phase),`Missing phase: ${phase}`);
 assert.ok(game.includes("const choices=[...liveDefs.filter(d=>d.id===liveWinnerId),...liveImprovements]"));
 assert.ok(game.includes("votePhase==='vote2'&&!liveSecondFinalists.includes(id)"));
});
test('shared-reading student/teacher retain registration confirmations',()=>{
 const student=file('jokoak/08_irak/index.html');
 const teacher=file('jokoak/08_irak/irakaslea.html');
 assert.ok(student.includes('getDocFromServer(pr)'));
 assert.ok(student.includes('ANON_UID_COLLISION'));
 assert.ok(teacher.includes('participantSnapshotFromCache===true || sessionSnapshotFromCache===true'));
 assert.ok(teacher.includes('{includeMetadataChanges:true}'));
});

test('mobile: preparation template and bank buttons cannot be forced into one row',()=>{
 const css=file('txantiloiak-prestaketa.css');
 assert.ok(css.includes('#jtBankPilot .jt-bank-tabs'));
 assert.ok(css.includes('flex-wrap:wrap'));
 assert.ok(css.includes('flex-direction:column'));
 assert.ok(css.includes('overflow-wrap:anywhere'));
 assert.ok(css.includes('min-height:44px'));
});

test('shared-reading teacher fullscreen works standalone and embedded',()=>{
 const teacher=file('jokoak/08_irak/irakaslea.html');
 assert.ok(teacher.includes("if(window.parent!==window)"),'Embedded path must defer to parent');
 assert.ok(teacher.includes("parent.postMessage({type:'jt-irak-toggle-fullscreen'},'*')"),'Keep integration event');
 assert.ok(teacher.includes('document.documentElement.requestFullscreen()'),'Standalone entry needs requestFullscreen');
 assert.ok(teacher.includes('document.exitFullscreen()'),'Standalone exit needs exitFullscreen');
 assert.ok(teacher.includes("document.addEventListener('fullscreenchange',refreshLabel)"),'Keep label in sync with Esc');
});

test('shared-reading does not show previous paragraph question over a new summary',()=>{
 const teacher=file('jokoak/08_irak/irakaslea.html');
 assert.ok(teacher.includes("questionPhase.paragraphIndex!==summaryPhase.paragraphIndex||questionPhase.phase==='done'"));
 assert.ok(teacher.includes("questionPhase.paragraphIndex===summaryPhase.paragraphIndex)) renderQuestionDisplay()"));
 assert.ok(teacher.includes("if(!questionPhase||questionPhase.phase==='done'||(summaryPhase&&questionPhase.paragraphIndex!==summaryPhase.paragraphIndex))return;"));
 assert.ok(teacher.includes("const isCurrent=!!state&&(!summaryPhase||state.paragraphIndex===summaryPhase.paragraphIndex)"));
});

test('integrated shared-reading game protects new paragraph summaries',()=>{
 const integrated=file('sarrerak.html');
 assert.ok(integrated.includes("questionPhase.paragraphIndex!==summaryPhase.paragraphIndex||questionPhase.phase==='done'"),
   'A question from the previous paragraph must not conceal a current summary');
 assert.ok(integrated.includes("const isCurrent=!!state&&(!summaryPhase||state.paragraphIndex===summaryPhase.paragraphIndex)"),
   'Teacher question controls must match the current paragraph');
 assert.ok(integrated.includes("if(!questionPhase||questionPhase.phase==='done'||(summaryPhase&&questionPhase.paragraphIndex!==summaryPhase.paragraphIndex))return;"),
   'Previous questions must not render in the current paragraph');
});
