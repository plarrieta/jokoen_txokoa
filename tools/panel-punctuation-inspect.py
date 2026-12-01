from pathlib import Path
for fn in ['sarrerak.html','V02_JOKOAK/PANEL_EZKUTUAK_V2_BATERATUA.html']:
 s=Path(fn).read_text(encoding='utf-8')
 for term in ['function makeGrid(text){','cells.push({char:ch===','function renderBoard(){','function normalize(s){']:
  print('FILE',fn,'TERM',term,'COUNT',s.count(term))
  p=s.find(term)
  if p>=0: print('SNIP',repr(s[p:p+750]))
