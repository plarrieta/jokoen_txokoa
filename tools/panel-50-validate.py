from pathlib import Path
from zipfile import ZipFile
from xml.etree import ElementTree as ET
import json,re
base=Path('JARDUEREN_BANKUA/02_PANEL_EZKUTUAK/UNITATEAK_50')
cat=json.loads(Path('JARDUEREN_BANKUA/katalogoa.json').read_text())
assert len(cat['jarduerak'])==60,len(cat['jarduerak'])
entries=[e for e in cat['jarduerak'] if e['id'].endswith('-50')]
assert len(entries)==50
assert len(list(base.glob('PANEL_EZKUTUAK_*.xlsx')))==50
for e in entries:
 path=Path(e['fitxategia'])
 assert path.exists(),path
 with ZipFile(path) as z:
  assert z.testzip() is None
  doc=ET.fromstring(z.read('xl/worksheets/sheet1.xml'))
  rows=doc.findall('.//{*}row')
  assert len(rows)==11,(path,len(rows))
  vals=[]
  for row in rows[1:]:
   cells=row.findall('{*}c')
   data={re.match(r'[A-Z]+',c.attrib['r']).group(0):''.join(t.text or '' for t in c.findall('.//{*}t')) for c in cells}
   assert all(data.get(k) for k in ['A','B','C','D','E']), (path,data)
   assert len(data['E'])>=28,(path,data)
   vals.append(data['E'])
  assert len(set(vals))==10,path
print('ALL_50_XLSX_VALID: 50 files, 500 nonempty unique source-derived panel texts')
