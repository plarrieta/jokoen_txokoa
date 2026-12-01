from pathlib import Path
import re
s=Path('sarrerak.html').read_text(encoding='utf8')
for term in ['jtPanelBank','PANEL EZKUTUAK','panel-bank44','JARDUEREN BANKUA · PROBA44','HAUTATU','catalogo.json']:
 matches=list(re.finditer(re.escape(term),s,re.I))
 print('\nTERM',term,'total',len(matches))
 for m in matches[-6:]:
  a=max(0,m.start()-1200);b=min(len(s),m.start()+2300)
  print('OFFSET',m.start(),'SNIP',repr(s[a:b])[:4100])
