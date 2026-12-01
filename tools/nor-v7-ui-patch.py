from pathlib import Path
p=Path('sarrerak.html')
s=p.read_text(encoding='utf-8')
game=Path('V02_JOKOAK/NOR_DA_NOR_V7.html')
t=game.read_text(encoding='utf-8')
old="""const summary=document.createElement('div');summary.className='result';const head=document.createElement('h3');head.textContent=won?'KONTZEPTUA ASMATU DUZU!':'EZ DUZU KONTZEPTUA ASMATU';summary.append(head);"""
new="""const summary=document.createElement('div');summary.className='result';summary.style.cssText=won?'background:#063c2c;border:4px solid #35ff9d;border-radius:12px;padding:24px;box-shadow:0 0 25px #0f9':'background:#490c22;border:4px solid #ff416d;border-radius:12px;padding:24px;box-shadow:0 0 25px #f25';const head=document.createElement('h3');head.textContent=won?'✓ KONTZEPTUA ASMATU DUZU!':'✕ EZ DUZU KONTZEPTUA ASMATU!';head.style.cssText='font-size:clamp(32px,5vw,64px);line-height:1.15;text-align:center;margin:0 0 18px;font-weight:1000;letter-spacing:.035em;text-shadow:0 0 14px currentColor;';head.style.color=won?'#7dffb4':'#ff829c';summary.append(head);"""
old2="summary.append(d);box.append(summary);"
new2="d.style.cssText='font-size:clamp(17px,2.1vw,26px);font-weight:850;text-align:center;line-height:1.5;color:#fff';summary.append(d);box.append(summary);"
for filename,content in [(p,s),(game,t)]:
 if filename==p:
  assert content.count(old)==1,(filename,'head',content.count(old))
  content=content.replace(old,new,1)
 else:
  st="summary.className='result';"
  assert content.count(st)==1
  content=content.replace(st,st+"summary.style.cssText=won?'background:#063c2c;border:4px solid #35ff9d;border-radius:12px;padding:24px;box-shadow:0 0 25px #0f9':'background:#490c22;border:4px solid #ff416d;border-radius:12px;padding:24px;box-shadow:0 0 25px #f25';",1)
  hn="head.className=won?'victory':'defeat';"
  assert content.count(hn)==1
  content=content.replace(hn,hn+"head.style.cssText='font-size:clamp(32px,5vw,64px);line-height:1.15;text-align:center;margin:0 0 18px;font-weight:1000;letter-spacing:.035em;text-shadow:0 0 14px currentColor;';head.style.color=won?'#7dffb4':'#ff829c';",1)
 assert content.count(old2)==1,(filename,'summary',content.count(old2))
 content=content.replace(old2,new2,1)
 if filename==p:
  sel="choices:[['MODALITATEA','select','Makinaren aurka']]"
  assert content.count(sel)==1
  content=content.replace(sel,"choices:[]",1)
  # hide empty options block only for NOR and never for the other games.
  needle='function show(i){let g=games[i];'
  assert content.count(needle)==1
  content=content.replace(needle,"function show(i){document.getElementById('optionsTitle').parentElement.style.display=i===2?'none':'';let g=games[i];",1)
 filename.write_text(content,encoding='utf-8')
 print('PATCHED',filename)
assert 'choices:[]' in p.read_text()
