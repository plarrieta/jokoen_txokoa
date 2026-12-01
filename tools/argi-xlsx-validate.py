from pathlib import Path
from zipfile import ZipFile
from xml.etree import ElementTree as ET
import re, glob
ns={'x':'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
for filename in glob.glob('/tmp/ARGI_*.xlsx'):
 z=ZipFile(filename);assert z.testzip() is None
 wb=ET.fromstring(z.read('xl/workbook.xml'))
 sheets=[x.attrib['name'] for x in wb.findall('.//x:sheet',ns)]
 assert sheets==['UNITATEA','ERRONKAK','LAGUNTZA'],(filename,sheets)
 doc=ET.fromstring(z.read('xl/worksheets/sheet2.xml'))
 rows=doc.findall('.//x:sheetData/x:row',ns)
 assert len(rows)==19,(filename,len(rows))
 heads=[c.find('.//x:t',ns).text for c in rows[0]]
 assert len(heads)==27,(filename,len(heads))
 print('VALID_XLSX',Path(filename).name,'18 retos','27 columns')
print('ALL_XLSX_TESTS_PASSED')
