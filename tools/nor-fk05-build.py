from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
from xml.etree import ElementTree as ET
import json,re,html
# Verified against FK05 instructional source and independently validated in
# artifact_tool locally: 16 species, 14 science-based YES/NO questions.
cards=[
("K01","Oxigenoa","O₂",1,1,0,1,0,0,0,0,0,0,0,0,0,1),
("K02","Hidrogenoa","H₂",1,1,0,0,1,0,0,0,0,0,0,0,0,0),
("K03","Karbono dioxidoa","CO₂",0,1,0,1,0,0,0,1,0,0,0,0,0,1),
("K04","Ura","H₂O",0,0,0,1,1,0,0,0,0,0,0,0,0,0),
("K05","Magnesioa","Mg",1,0,1,0,0,1,0,0,0,0,0,0,0,0),
("K06","Magnesio oxidoa","MgO",0,0,0,1,0,1,0,0,0,0,0,0,0,0),
("K07","Burdina","Fe",1,0,1,0,0,0,1,0,0,0,0,0,0,0),
("K08","Burdin(III) oxidoa","Fe₂O₃",0,0,0,1,0,0,1,0,0,0,0,0,0,0),
("K09","Zinka","Zn",1,0,1,0,0,0,0,0,0,0,1,0,0,0),
("K10","Hidrogeno kloruroa","HCl",0,1,0,0,1,0,0,0,0,1,0,0,0,0),
("K11","Nitrogenoa","N₂",1,1,0,0,0,0,0,0,1,0,0,0,0,0),
("K12","Amoniakoa","NH₃",0,1,0,0,1,0,0,0,1,0,0,0,0,0),
("K13","Metanoa","CH₄",0,1,0,0,1,0,0,1,0,0,0,0,0,0),
("K14","Sodio kloruroa","NaCl",0,0,0,0,0,0,0,0,0,1,0,1,0,0),
("K15","Karbono monoxidoa","CO",0,1,0,1,0,0,0,1,0,0,0,0,0,0),
("K16","Kobrea","Cu",1,0,1,0,0,0,0,0,0,0,0,0,1,0)
]
questions=[
"Elementu kimikoa al da?",
"Gasa al da 20 °C-an eta 1 atm-an?",
"Metala al da?",
"Oxigeno atomoak al ditu?",
"Hidrogeno atomoak al ditu?",
"Magnesio atomoak al ditu?",
"Burdina atomoak al ditu?",
"Karbono atomoak al ditu?",
"Nitrogeno atomoak al ditu?",
"Kloro atomoak al ditu?",
"Zink atomoak al ditu?",
"Sodio atomoak al ditu?",
"Kobre atomoak al ditu?",
"Formula unitatean bi oxigeno atomo al ditu?"
]
assert len(cards)==16 and len(questions)==14
assert all(len(row)==17 for row in cards)
assert len({tuple(row[3:]) for row in cards})==16
assert all(0<sum(row[3+i] for row in cards)<16 for i in range(14))
elements=['O','H','Mg','Fe','C','N','Cl','Zn','Na','Cu']
for row in cards:
 atoms={sym:int(n or '1') for sym,n in re.findall(r'([A-Z][a-z]?)([0-9]*)',row[2].translate(str.maketrans('₀₁₂₃₄₅₆₇₈₉','0123456789')))}
 for symbol,index in zip(elements,range(6,16)):
  assert bool(row[index])==(atoms.get(symbol,0)>0),(row[0],symbol)
 assert bool(row[16])==(atoms.get('O',0)==2),row[0]
rows=[['id','izena','azalpena']+questions]+[[id,name,'Formula: '+formula]+['BAI' if v else 'EZ' for v in values] for id,name,formula,*values in cards]
guide=[
['NOR DA NOR? · FK05','Elementu eta konposatu kimikoak — 16 txartel'],
['KONTZEPTUAK','16 kontzeptu · 14 benetako BAI/EZ galdera'],
['A: id','ID bakoitza desberdina'],
['B: izena','Asmatzeko kontzeptua'],
['C: azalpena','Formula edo azalpen laburra'],
['D-tik aurrera','Galdera osoa lehenengo lerroan eta BAI edo EZ'],
['BALDINTZA','Bi kontzeptuk ezin dute ezaugarri-konbinazio berdina izan'],
['JOKOA','NOR DA NOR? > BANKUKO JARDUERAK > FK05'],
['EDITATU','XLSXa zure ordenagailuan aldatu eta NIRE XLSX KARGATU'],
['GASA','20 °C eta 1 atm-ko baldintzetan'],
['MUGA','V7 jokoak gehienez 24 txartel onartzen ditu']
]
def col(n):
 t=''
 while n:n,r=divmod(n-1,26);t=chr(65+r)+t
 return t
def worksheet(lines):
 out=['<?xml version="1.0" encoding="UTF-8"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>']
 for i,row in enumerate(lines,1):
  out.append('<row r="'+str(i)+'">')
  for j,v in enumerate(row,1):
   if v is None or v=='':continue
   out.append('<c r="'+col(j)+str(i)+'" t="inlineStr"><is><t xml:space="preserve">'+html.escape(str(v),quote=True)+'</t></is></c>')
  out.append('</row>')
 return ''.join(out)+'</sheetData></worksheet>'
types='<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>'
rels='<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'
wb='<?xml version="1.0"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="KONTZEPTUAK" sheetId="1" r:id="rId1"/><sheet name="LAGUNTZA" sheetId="2" r:id="rId2"/></sheets></workbook>'
wbr='<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/></Relationships>'
filename='JARDUEREN_BANKUA/03_NOR_DA_NOR/NOR_DA_NOR_FK05_ELEMENTU_ETA_KONPOSATU_KIMIKOAK.xlsx'
Path(filename).parent.mkdir(parents=True,exist_ok=True)
with ZipFile(filename,'w',compression=ZIP_DEFLATED) as z:
 for name,data in {"[Content_Types].xml":types,"_rels/.rels":rels,"xl/workbook.xml":wb,"xl/_rels/workbook.xml.rels":wbr,"xl/worksheets/sheet1.xml":worksheet(rows),"xl/worksheets/sheet2.xml":worksheet(guide)}.items():
  z.writestr(name,data.encode('utf-8'))
with ZipFile(filename) as z:
 assert z.testzip() is None
 sheet=ET.fromstring(z.read('xl/worksheets/sheet1.xml'))
 assert len(sheet.findall('.//{*}row'))==17
catalog=Path('JARDUEREN_BANKUA/katalogoa.json')
db=json.loads(catalog.read_text(encoding='utf-8'))
assert not any(e['id']=='nor-fk05-16-2026' for e in db['jarduerak'])
db['jarduerak'].append({'id':'nor-fk05-16-2026','jokoa':'NOR DA NOR?','arloa':'Fisika eta Kimika','maila':'DBH 3','gaia':'FK05 · Elementu eta konposatu kimikoak','izenburua':'FK05 · Elementu eta konposatu kimikoak · 16 txartel','egilea':'Jokoen Txokoa · kontzeptu eta ezaugarri zientifikoekin berrikusia','fitxategia':filename,'egoera':'ARGITARATUA'})
db['version']+=1
catalog.write_text(json.dumps(db,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print('FK05_READY',filename,'16 cards, 14 genuine predicates, all unique, catalog',len(db['jarduerak']))
