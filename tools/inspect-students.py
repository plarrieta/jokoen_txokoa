from pathlib import Path
import re
s=Path('sarrerak.html').read_text(encoding='utf-8')
for token in ['jokoa=6','?jokoa=6','student','ikasle','IKASLEA','ikaslea','view=student','mode=student','pin','PIN','join','sarrera','definizioak']:
 print('TOKEN',token,'COUNT',s.lower().count(token.lower()))
 for m in list(re.finditer(re.escape(token),s,re.I))[:7]:
  print('CONTEXT',repr(s[max(0,m.start()-165):m.end()+250])[:560])
