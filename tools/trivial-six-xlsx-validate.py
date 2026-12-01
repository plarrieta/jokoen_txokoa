from pathlib import Path
from zipfile import ZipFile
from xml.etree import ElementTree as ET
p=Path('/tmp/selected-trivial.xlsx')
assert p.exists()
with ZipFile(p) as z:
 assert z.testzip() is None
 wb=ET.fromstring(z.read('xl/workbook.xml'))
 ns={'x':'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
 sheets=[v.attrib['name'] for v in wb.findall('.//x:sheet',ns)]
 assert sheets==['GALDERAK','JARRAIBIDEAK'],sheets
 d=ET.fromstring(z.read('xl/worksheets/sheet1.xml'))
 rows=d.findall('.//x:sheetData/x:row',ns)
 themes=set()
 for row in rows[1:]:
  cells={}
  for c in row.findall('x:c',ns):
   text=''.join(v.text or '' for v in c.findall('.//x:t',ns))
   cells[''.join(x for x in c.attrib['r'] if x.isalpha())]=text
  assert all(cells.get(c) for c in 'ABCDEFGHI')
  assert cells['I'] in 'ABCD'
  themes.add(cells['C'])
 assert len(themes)==6,(len(themes),themes)
 assert len(rows)>=61,len(rows)
 print('SIX_UNIT_XLSX_VALID',len(rows)-1,'questions',len(themes),'unique colours/themes')
