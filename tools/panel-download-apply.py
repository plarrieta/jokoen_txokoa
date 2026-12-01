from pathlib import Path
p=Path('sarrerak.html')
s=p.read_text(encoding='utf-8')
anchor="card.append(info,btn);cards.append(card);}"
replacement="""  info.append(strong,small);const btn=document.createElement('button');btn.type='button';btn.textContent='▶ HAUTATU';btn.addEventListener('click',()=>load(e));
  const dl=document.createElement('a');dl.className='jt-bank-xlsx-download';dl.textContent='↓ XLSX DESKARGATU';
  const fileURL=new URL(e.fitxategia,document.baseURI);
  if(fileURL.origin!==location.origin){dl.removeAttribute('href');dl.setAttribute('aria-disabled','true');}
  else {dl.href=fileURL.href;dl.download=e.fitxategia.split('/').pop();dl.title=e.izenburua+' · XLSX deskargatu';}
  card.append(info,btn,dl);cards.append(card);}"""
assert s.count(anchor)==1,('missing Panel card-render anchor',s.count(anchor))
s=s.replace(anchor,\"card.append(info,btn,dl);cards.append(card);}\",1)
start=s.index("info.append(strong,small);const btn=document.createElement('button');")
end=s.index("card.append(info,btn,dl);cards.append(card);}",start)
new_block=s[start:end]
new_block=new_block.replace("btn.addEventListener('click',()=>load(e));", """btn.addEventListener('click',()=>load(e));
  const dl=document.createElement('a');dl.className='jt-bank-xlsx-download';dl.textContent='↓ XLSX DESKARGATU';
  const fileURL=new URL(e.fitxategia,document.baseURI);
  if(fileURL.origin!==location.origin){dl.removeAttribute('href');dl.setAttribute('aria-disabled','true');}
  else {dl.href=fileURL.href;dl.download=e.fitxategia.split('/').pop();dl.title=e.izenburua+' · XLSX deskargatu';}""")
s=s[:start]+new_block+s[end:]
style="#jtBankPilot .jt-bank-info{flex:1;min-width:160px}"
dlstyle="""#jtBankPilot .jt-bank-xlsx-download{display:inline-flex;align-items:center;justify-content:center;text-decoration:none;min-height:37px;box-sizing:border-box;cursor:pointer;font-family:inherit;font-weight:900;font-size:.81rem;border-radius:8px;border:2px solid #5ac2ff;color:#e5faff;background:#124b59;padding:8px 11px;white-space:nowrap}
#jtBankPilot .jt-bank-xlsx-download:hover{background:#176c78;border-color:#ffe67a}
#jtBankPilot .jt-bank-xlsx-download[aria-disabled=true]{opacity:.4;pointer-events:none}
"""
assert s.count(style)==1,s.count(style)
s=s.replace(style,dlstyle+style,1)
p.write_text(s,encoding='utf-8')
assert 'jt-bank-xlsx-download' in s
print('PANEL DOWNLOAD PATCH OK: only one bank card render and one CSS block changed')
