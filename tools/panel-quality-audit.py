from pathlib import Path
from zipfile import ZipFile
from xml.etree import ElementTree as ET
import re,collections
flag=re.compile(r'\b(TESTUKO|PDFKO|DOKUMENTUAK|IRAKURGAIAN|ESKEMAN|HONAKO|AURREKO PROBAN|IRAKURRI|HEMEN|GALDERAN|JARRAIAN)\b')
for p in sorted(Path('JARDUEREN_BANKUA/02_PANEL_EZKUTUAK/UNITATEAK_50').glob('PANEL_*.xlsx')):
 z=ZipFile(p);d=ET.fromstring(z.read('xl/worksheets/sheet1.xml'))
 for row in d.findall('.//{*}row')[1:]:
  cells={re.match(r'[A-Z]+',c.attrib['r']).group(0):''.join(t.text or '' for t in c.findall('.//{*}t')) for c in row.findall('{*}c')}
  t=cells.get('E','')
  if flag.search(t):print('FLAG',p.stem,cells.get('D'),t[:160])
