from pathlib import Path
import json,re,zipfile,xml.etree.ElementTree as ET,collections
db=json.loads(Path('JARDUEREN_BANKUA/01_ARGI/argi-50-iturria.json').read_text())
print('ENTRY',db['entries'][:3])
print('STANDARD_COUNTS',collections.Counter(len(u['erronkak']) for u in db['units'].values()))
print('TYPES',collections.Counter(e['mota'] for u in db['units'].values() for e in u['erronkak']))
print('QUESTION_COUNTS',[(k,sum(e['mota']=='aukeratu' for e in u['erronkak']),sum(e['mota']=='lotu' for e in u['erronkak'])) for k,u in list(db['units'].items())[:18]])
for k in ['MA01','BG01','FK07','TE01']:
 u=db['units'][k]
 print('U',k, 'top',list(u.keys()))
 for e in u['erronkak'][:6]:print('R',e['id'],e['mota'],json.dumps(e,ensure_ascii=False)[:900])
p=Path('adibideak/TRIVIAL_TXANTILOIA_XLSX_PROBA01.xlsx')
with zipfile.ZipFile(p) as z:
 ns={'x':'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
 strings=[]
 if 'xl/sharedStrings.xml' in z.namelist():
  strings=[''.join(t.text or '' for t in x.findall('.//x:t',ns)) for x in ET.fromstring(z.read('xl/sharedStrings.xml')).findall('x:si',ns)]
 wb=ET.fromstring(z.read('xl/workbook.xml'))
 print('TRIVIAL_SHEETS',[(x.attrib.get('name'),x.attrib.get('{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id')) for x in wb.findall('.//x:sheet',ns)])
 for sn in [q for q in z.namelist() if re.fullmatch('xl/worksheets/sheet[0-9]+.xml',q)]:
  doc=ET.fromstring(z.read(sn))
  for row in doc.findall('.//x:sheetData/x:row',ns)[:12]:
   a=[]
   for cell in row.findall('x:c',ns):
    v=cell.find('x:v',ns); inline=cell.find('x:is',ns)
    value=v.text if v is not None else ''.join(t.text or '' for t in inline.findall('.//x:t',ns)) if inline is not None else ''
    if cell.attrib.get('t')=='s' and value:value=strings[int(value)]
    a.append((cell.attrib.get('r'),str(value)[:100]))
   print('TRIVIAL_ROW',a)
s=Path('sarrerak.html').read_text(encoding='utf8')
for key in ["case 3:","GURE TRIVIAL PURSUIT","function makeTrivial","function startTrivial","trivial","jtTrivialBank50","loadGameMenu()","txokoFile","TRIVIAL","theme","gaia"]:
 ms=list(re.finditer(re.escape(key),s,re.I))
 print('\nTOKEN',key,len(ms))
 for m in ms[:3]:
  print('CONTEXT',m.start(),repr(s[max(0,m.start()-350):m.start()+1450])[:1850])
print('ROOT_END',repr(s[-1000:]))
