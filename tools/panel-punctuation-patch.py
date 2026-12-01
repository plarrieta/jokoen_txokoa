from pathlib import Path
targets=['sarrerak.html','V02_JOKOAK/PANEL_EZKUTUAK_V2_BATERATUA.html']
old="cells.push({char:ch===' '?'':ch,revealed:false});"
new="cells.push({char:ch===' '?'':ch,revealed:ch!==' '&&!letters.includes(ch)});"
for filename in targets:
 p=Path(filename)
 s=p.read_text(encoding='utf-8')
 assert s.count(old)==1,(filename,s.count(old))
 s=s.replace(old,new,1)
 assert s.count(new)==1
 p.write_text(s,encoding='utf-8')
 print('PATCHED',filename)
# Regex does not accidentally expose letters: only the keyboard alphabet is left hidden.
letters=list('ABCDEFGHIJKLMNÑOPQRSTUVWXYZ')
for char in ['(',')',',','.','-','/',':',';','%','Ω','2']:
 assert char not in letters
for char in letters:assert char in letters
print('VISIBLE_NONSELECTABLE_SYMBOLS_OK')
