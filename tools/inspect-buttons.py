from pathlib import Path
import re
s=Path('sarrerak.html').read_text(encoding='utf-8')
for p in [r'#jtBankPilot',r"root.innerHTML=`<h3>JARDUEREN BANKUA",r"jtBankTabPublic",r"jtBankTabLocal",r"jtBankPilot",r"jt-txantiloia",r"function which",r"const templates=",r"jtArgi",r'function show\(i\)']:
 print('\n====',p,'count',len(list(re.finditer(p,s))))
 for m in list(re.finditer(p,s))[-4:]:
  print('OFFSET',m.start(),'SNIPPET',repr(s[max(0,m.start()-350):m.start()+1600])[:2000])
print('\n=== LAST SCRIPTS',repr(s[-2500:]))
print('\n=== EXTERNAL TEMPLATE JS')
print(Path('txantiloia-botoia.js').read_text(encoding='utf8'))
