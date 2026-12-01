from pathlib import Path
import re,zipfile,xml.etree.ElementTree as ET,json
p=Path("adibideak/NOR_DA_NOR_TXANTILOIA_XLSX_PROBA01.xlsx")
ns={'x':'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
with zipfile.ZipFile(p) as z:
 st=[]
 if 'xl/sharedStrings.xml' in z.namelist():st=[''.join(t.text or '' for t in n.findall('.//x:t',ns)) for n in ET.fromstring(z.read('xl/sharedStrings.xml')).findall('x:si',ns)]
 for fn in [x for x in z.namelist() if re.fullmatch(r'xl/worksheets/sheet[0-9]+.xml',x)]:
  doc=ET.fromstring(z.read(fn)); rows=[]
  for row in doc.findall('.//x:sheetData/x:row',ns)[:15]:
   cells=[]
   for c in row.findall('x:c',ns):
    v=c.find('x:v',ns); inline=c.find('x:is',ns)
    value=v.text if v is not None else ''.join(t.text or '' for t in inline.findall('.//x:t',ns)) if inline is not None else ''
    if c.attrib.get('t')=='s' and value:value=st[int(value)]
    cells.append((c.attrib.get('r'),str(value)[:100]))
   rows.append(cells)
  print('SHEET',fn,'ROWS',len(doc.findall('.//x:sheetData/x:row',ns)),'SAMPLE',json.dumps(rows,ensure_ascii=False))
s=Path('sarrerak.html').read_text(encoding='utf8')
for key in ["function buildData(rows)","function finish(won,guessIndex)","function show(i)","const IDX=2","jtNorBank","nor da nor","MODALITATEA","function renderNor","jtNorMode"]:
 p=s.find(key)
 print('MARKER',key,'INDEX',p,'COUNT',s.count(key),'SNIP',repr(s[max(0,p-300):p+1000]) if p>=0 else '-')
for key in ["function finish(won,guessIndex)","function buildData(rows)"]:
 for m in list(re.finditer(re.escape(key),s))[-3:]:
  print('FUNCTION',key,'AT',m.start(),'SNIP',repr(s[m.start():m.start()+3100])[:3200])
