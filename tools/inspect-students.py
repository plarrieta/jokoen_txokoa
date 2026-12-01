from pathlib import Path
import re
s=Path('sarrerak.html').read_text(encoding='utf-8')
pats=[
  r"07_def",r"getElementById\('options'\)",r"getElementById\('begin'\)",
  r"IKASLEA",r"Ikaslea",r"definizioak",r"select.*SARBIDEA",
  r"function render",r"function start",r"activeIndex"
]
for pattern in pats:
 ms=list(re.finditer(pattern,s,re.I))
 print('\n====',pattern,'TOTAL',len(ms))
 for m in ms[-6:]:
  a=max(0,m.start()-650);b=min(len(s),m.end()+950)
  print('OFFSET',m.start(),'SNIPPET',repr(s[a:b])[:1800])
