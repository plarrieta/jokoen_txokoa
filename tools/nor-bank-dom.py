from pathlib import Path
import re
s=Path("sarrerak.html").read_text()
for term in ['jt-nor-bank','NOR_DA_NOR','norBank','NORK','PROBA52','id="jtBank','bankpilot','bank-proba']:
 m=list(re.finditer(re.escape(term),s,re.I))
 print('\nTOKEN',term,'COUNT',len(m))
 for x in m[-3:]:print('AT',x.start(),'TEXT',repr(s[max(0,x.start()-210):x.start()+520])[:800])
