from pathlib import Path
from zipfile import ZipFile
from xml.etree import ElementTree as ET
import json,re,collections
for filename in ['adibideak/ARGI_UNITATEA_TXANTILOIA_XLSX.xlsx','adibideak/ARGI_UNITATEA_ADIBIDEA_XLSX.xlsx']:
 print('FILE',filename)
 z=ZipFile(filename); ns={'x':'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
 strings=[]
 if 'xl/sharedStrings.xml' in z.namelist():
  root=ET.fromstring(z.read('xl/sharedStrings.xml'))
  strings=[''.join(t.text or '' for t in si.findall('.//x:t',ns)) for si in root.findall('x:si',ns)]
 wb=ET.fromstring(z.read('xl/workbook.xml'))
 print('SHEETS',[(x.attrib.get('name'),x.attrib.get('{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id')) for x in wb.findall('.//x:sheet',ns)])
 for sn in [n for n in z.namelist() if re.fullmatch('xl/worksheets/sheet[0-9]+.xml',n)][:5]:
  root=ET.fromstring(z.read(sn))
  rows=[]
  for row in root.findall('.//x:sheetData/x:row',ns)[:7]:
   cells=[]
   for cell in row.findall('x:c',ns):
    v=cell.find('x:v',ns)
    inline=cell.find('x:is',ns)
    value=v.text if v is not None else ''.join(t.text or '' for t in inline.findall('.//x:t',ns)) if inline is not None else ''
    if cell.attrib.get('t')=='s' and value:value=strings[int(value)]
    cells.append((cell.attrib.get('r'),str(value)[:100]))
   rows.append(cells)
  print('SHEET',sn,'ROWS',rows)
files=sorted(Path('V02_JOKOAK/ARGI/unitateak').glob('*.js'))
print('UNIT_FILES',len(files))
for p in [files[0],*[x for x in files if 'fk06-' in x.name][:1]]:
 text=p.read_text(encoding='utf8')
 m=re.search(r'window\.EZD_UNITS\.([A-Z0-9]+)\s*=\s*(\{.*\})\s*;?\s*$',text,re.S)
 print('UNIT',p.name,'REGEX',bool(m))
 if m:
  u=json.loads(m.group(2))
  print('TOP',list(u),'CHALLENGES',len(u.get('erronkak',[])),'TYPES',collections.Counter(x.get('mota') for x in u['erronkak']))
  print('EXAMPLE',json.dumps(u['erronkak'][0],ensure_ascii=False)[:1750])
