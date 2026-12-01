from pathlib import Path
import re
s=Path('sarrerak.html').read_text(encoding='utf-8')
print('TOTAL',len(s),'HEAD CLOSE',s.find('</head>'),'BODY CLOSE',s.rfind('</body>'))
for t in ['id="nav"','id="material"','id="jtBankPilot"','jt-bank-tabs','id="gameStart"','class="config"','id="title"','class="actions"','id="jtTemplateDownload"','<base','jokoa']:
 print('TOKEN',repr(t),'COUNT',s.count(t))
 for m in list(re.finditer(re.escape(t),s))[:2]:print('CONTEXT',repr(s[max(0,m.start()-120):m.end()+200])[:600])
print('END',repr(s[-600:]))
