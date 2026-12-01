from pathlib import Path
import re
s=Path('sarrerak.html').read_text(encoding='utf8')
for needle in ["root.id='jtArgiShare'","jtArgiShare","jtArgiMode","jtArgiUnitCode","jtArgiLocalBlock"]:
 hits=[m.start() for m in re.finditer(re.escape(needle),s)]
 print('\n====',needle, len(hits))
 for p in hits[-3:]: print('AT',p,'CONTEXT',s[max(0,p-700):min(len(s),p+4000)])
