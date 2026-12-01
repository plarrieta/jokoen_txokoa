from pathlib import Path
from zipfile import ZipFile
from xml.etree import ElementTree as ET
import json,re
cat=json.loads(Path('JARDUEREN_BANKUA/katalogoa.json').read_text())
new=[x for x in cat['jarduerak'] if x['id'].startswith('nor-50-')]
assert len(new)==50,len(new)
assert len([x for x in cat['jarduerak'] if x['jokoa']=='NOR DA NOR?'])==51
for x in new:
 p=Path(x['fitxategia'])
 assert p.exists()
 with ZipFile(p) as z:
  assert z.testzip() is None
  doc=ET.fromstring(z.read('xl/worksheets/sheet1.xml'))
  rows=doc.findall('.//{*}row')
  assert len(rows)==13,(p,len(rows))
  matrix=[]
  for row in rows:
   cells={}
   for c in row.findall('{*}c'):
    key=re.match(r'[A-Z]+',c.attrib['r']).group(0)
    cells[key]=''.join(v.text or '' for v in c.findall('.//{*}t'))
   matrix.append(cells)
  heads=matrix[0]
  assert len(heads)==15
  features=[]
  for row in matrix[1:]:
   assert all(row.get(c) for c in ['A','B','C'])
   v=tuple(row.get(chr(68+i)) for i in range(12))
   assert set(v)<={'BAI','EZ'}
   assert v.count('BAI')==1
   features.append(v)
  assert len(set(features))==12
print('ALL_50_NOR_XLSX_VALID: 600 cards, all distinct; 12 valid yes/no source prompts per unit')
with ZipFile('/tmp/nor-sample.xlsx') as z:
 assert z.testzip() is None
 print('NOR_BROWSER_XLSX_OPENXML_OK')
