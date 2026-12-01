from pathlib import Path
import re
src=Path('sarrerak.html').read_text(encoding='utf8')
for needle in ["jtTrivialGame","const frame=document.createElement('iframe')","window.XLSX","XLSX.read","function show(i)","const file=document.querySelector('#material input[type=\"file\"]')","const go=document.getElementById('begin')"]:
 ms=list(re.finditer(re.escape(needle),src))
 print('\nTOKEN',needle,'COUNT',len(ms))
 for m in ms[-4:]:
  p=m.start()
  print('OFFSET',p,'CONTEXT',repr(src[max(0,p-1100):min(len(src),p+4400)])[:5500])
print('DOC START',repr(src[:6200]))
