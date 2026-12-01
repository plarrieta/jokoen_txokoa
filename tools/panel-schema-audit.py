from pathlib import Path
import re, json, zipfile, xml.etree.ElementTree as ET
ns={'x':'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
for p in ['adibideak/PANEL_EZKUTUAK_TXANTILOIA_XLSX_PROBA01.xlsx','JARDUEREN_BANKUA/02_PANEL_EZKUTUAK/PANEL_EZKUTUAK_BIOLOGIA_ZELULA.xlsx']:
 z=zipfile.ZipFile(p)
 print('FILE',p,'PARTS',[n for n in z.namelist() if n.startswith('xl/worksheets/')][:4])
 ss=[]
 if 'xl/sharedStrings.xml' in z.namelist():ss=[''.join(t.text or '' for t in x.findall('.//x:t',ns)) for x in ET.fromstring(z.read('xl/sharedStrings.xml')).findall('x:si',ns)]
 for part in [n for n in z.namelist() if re.fullmatch(r'xl/worksheets/sheet\d+\.xml',n)][:3]:
  root=ET.fromstring(z.read(part))
  rs=[]
  for row in root.findall('.//x:sheetData/x:row',ns)[:14]:
   cs=[]
   for c in row.findall('x:c',ns):
    v=c.find('x:v',ns); inline=c.find('x:is',ns)
    value=v.text if v is not None else ''.join(t.text or '' for t in inline.findall('.//x:t',ns)) if inline is not None else ''
    if c.attrib.get('t')=='s' and value:value=ss[int(value)]
    cs.append([c.attrib.get('r'),str(value)[:100]])
   rs.append(cs)
  print('SHEET',part,'ROWS',len(root.findall('.//x:sheetData/x:row',ns)),'SAMPLE',json.dumps(rs,ensure_ascii=False))
t=Path('sarrerak-botoiak-bateratu.js').read_text(encoding='utf8')
print('BANK JS FILES')
for path in ['sarrerak.html','JARDUEREN_BANKUA/katalogoa.json']:
 s=Path(path).read_text(encoding='utf8')
 for token in ['PANEL EZKUTUAK','jtBankPilot','bankuko','PANEL_KOPURUA','HITZA','DEFINIZIOA','panel-bank']:
  print('TOKEN',path,token,s.lower().count(token.lower()))
