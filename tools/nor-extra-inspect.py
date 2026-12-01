from pathlib import Path
import re
s=Path("sarrerak.html").read_text()
for term in ['<section id="options','id="optionsTitle"','function finish(won,guessIndex)','head.className=won','const IDX=2','function sync()','jtNorBank52','jtNorBank']:
 print('\n',term)
 for m in list(re.finditer(re.escape(term),s))[:3]:
  print(repr(s[max(0,m.start()-350):m.start()+1450])[:1850])
print("INTEGRATED_HEAD_CSS",s[1350000:1350500][:500])
