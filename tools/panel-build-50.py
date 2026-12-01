from pathlib import Path
import json,re,zipfile,html,xml.etree.ElementTree as ET
root=Path(".")
db=json.loads((root/"JARDUEREN_BANKUA/01_ARGI/argi-50-iturria.json").read_text())
entries=db["entries"]; units=db["units"]
assert len(entries)==50
out=root/"JARDUEREN_BANKUA/02_PANEL_EZKUTUAK/UNITATEAK_50";out.mkdir(parents=True,exist_ok=True)
headers=["ID","ARLOA","GAIA","PISTA","PANELA","IRUDIA"]
guide=["PANEL EZKUTUAK — XLSX","1. Bete PANELAK orria. Zutabeen izenak ez aldatu.","2. PANELAk jokoa aurkitu behar duen esaldia edo testua dauka (derrigorrezkoa).","3. ID, ARLOA, GAIA, PISTA eta IRUDIA aukerakoak dira.","4. IRUDIA: URL publiko bat edo data:image/... datu-helbide bat.","5. Google Sheets: Fitxategia → Deskargatu → Microsoft Excel (.xlsx).","6. Jokoan: NIRE PANELAK → aukeratu .xlsx → hautatu panelak → HASI JOKOA."]
fk06=[
("Aldaketa fisikoa","ALDAKETA FISIKO BATEAN EZ DA SUBSTANTZIA BERRIRIK SORTZEN"),
("Aldaketa kimikoa","ALDAKETA KIMIKO BATEAN SUBSTANTZIA BERRIAK SORTZEN DIRA"),
("Erreaktiboak","ERREAKTIBOAK ERREAKZIO KIMIKOAREN HASIERAKO SUBSTANTZIAK DIRA"),
("Produktuak","PRODUKTUAK ERREAKZIO KIMIKOAN SORTZEN DIREN SUBSTANTZIAK DIRA"),
("Atomoen kontserbazioa","ERREAKZIO KIMIKOETAN ATOMOAK BERRANTOLATZEN DIRA"),
("Ekuazio kimikoak","ERREAKZIO KIMIKO BATEN EKUAZIOA DOITU EGIN BEHAR DA"),
("Masa atomikoak","MASA ATOMIKOAK ELEMENTUEN TAULA PERIODIKOAN KONTSULTA DAITEZKE"),
("Masa molekularra","MASA MOLEKULARRA ATOMOEN MASAK BATUZ KALKULATZEN DA"),
("Mol kopurua","MOL KOPURUA MASA ETA MASA MOLARRAREN ARTEKO ZATIDURA DA"),
("Masa kontserbatzea","ONTZI ITXI BATEAN ERREAKZIO KIMIKOAREN MASA OSOA KONTSERBATZEN DA")
]
def candidates(e):
 text=" ".join(str(e.get(k) or "") for k in ("irakurgaia","azalpena"))
 if e.get("mota")=="memoria":text=str(e.get("atazak",{}).get("esaldia",""))+". "+text
 text=re.sub(r"<[^>]*>"," ",text);text=re.sub(r"\s+"," ",text)
 for line in re.split(r"(?<=[.!?])\s+",text):
  line=line.strip(" .:;")
  if len(line)<35 or len(line)>122 or "?" in line or "<" in line or ">" in line:continue
  if line.lower().startswith(("irakur","idatzi","ikasi","aukeratu","lotu","sailkatu","testuak","aurreko","hurrengo","berrikusi","esaldi","kalkulatu","hau ")):continue
  yield line.upper()
def panels(u):
 chosen=[]
 for e in u["erronkak"]:
  for cand in candidates(e):
   if cand in [v for _,v in chosen]:continue
   words=set(re.findall(r"\w+",cand))
   if any(len(words & set(re.findall(r"\w+",v)))/max(1,len(words | set(re.findall(r"\w+",v))))>.65 for _,v in chosen):continue
   chosen.append((e.get("izenburua") or "Kontzeptua",cand));break
  if len(chosen)==10:break
 return chosen
def col(n):
 t=""
 while n:n,r=divmod(n-1,26);t=chr(65+r)+t
 return t
def worksheet(rows):
 body=[]
 for ri,row in enumerate(rows,1):
  cells=[]
  for ci,value in enumerate(row,1):
   if not value:continue
   val=html.escape(str(value),quote=True)
   cells.append('<c r="'+col(ci)+str(ri)+'" t="inlineStr"><is><t xml:space="preserve">'+val+'</t></is></c>')
  body.append('<row r="'+str(ri)+'">'+"".join(cells)+'</row>')
 return '<?xml version="1.0" encoding="UTF-8"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>'+"".join(body)+'</sheetData></worksheet>'
def save(path,rows):
 types='<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>'
 rel='<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'
 workbook='<?xml version="1.0"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="PANELAK" sheetId="1" r:id="rId1"/><sheet name="LAGUNTZA" sheetId="2" r:id="rId2"/></sheets></workbook>'
 wrels='<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/></Relationships>'
 pieces={"[Content_Types].xml":types,"_rels/.rels":rel,"xl/workbook.xml":workbook,"xl/_rels/workbook.xml.rels":wrels,"xl/worksheets/sheet1.xml":worksheet([headers]+rows),"xl/worksheets/sheet2.xml":worksheet([[x] for x in guide])}
 with zipfile.ZipFile(path,"w",compression=zipfile.ZIP_DEFLATED) as z:
  for name,content in pieces.items():z.writestr(name,content.encode())
 with zipfile.ZipFile(path) as z:
  assert z.testzip() is None
  doc=ET.fromstring(z.read("xl/worksheets/sheet1.xml"))
  assert len(doc.findall(".//{*}row"))==11
catpath=root/"JARDUEREN_BANKUA/katalogoa.json"
catalog=json.loads(catpath.read_text())
catalog["jarduerak"]=[e for e in catalog["jarduerak"] if not e["id"].endswith("-50")]
assert len(catalog["jarduerak"])==10
replacements={
 ('BG01','Maila bakoitzaren arrastoa'):'EHUNAK FUNTZIO BEREKO ZELULEK OSATZEN DITUZTE',
 ('BG04','ARGIren memoria-giltza'):'ZIRKULAZIO BIKOITZEAN ODOLAK BI ZIRKUITU EGITEN DITU',
 ('BG06','ARGIren memoria-giltza'):'ZENTZUMEN HARTZAILEEK INGURUNEKO ESTIMULUAK HAUTEMATEN DITUZTE',
 ('TE01','LEDa babestea'):'LED BAT BABESTEKO ERRESISTENTZIA ERABILTZEN DA',
 ('TE05','Metodo zientifikoa'):'METODO ZIENTIFIKOAN BEHAKETA HIPOTESIA ESPERIMENTAZIOA ETA ONDORIOAK LANTZEN DIRA',
 ('TE07','Programaren osagaiak'):'PROGRAMAZIOAN SARRERAK PROZESATU ETA IRTEERAK KONTROLATZEN DIRA',
 ('TE09','Teknologia eta beste izaki bizidunak'):'ANIMALIA BATZUEK TRESNAK ERABILTZEN DITUZTE ARAZOAK KONPONTZEKO',
 ('TE09','Berrikuntza eta gizartea'):'IKERKETAK ETA BERRIKUNTZAK ALDAKETA EKONOMIKOAK ETA SOZIALAK ERAGIN DITZAKETE',
 ('TE10','Gurdiaren esfortzua'):'50 KILOGRAMOKO ZAMAREN PISUA 490 NEWTONEKOA DA',
 ('TE11','Ate lerragarria'):'PINOIAK BIRATZEAN KREMAILERA ZUZENEAN MUGITZEN DA',
 ('TE11','Abiadura murriztea'):'TORLOJU AMAIGABEA ETA KOROA ABIADURA ASKO MURRIZTEKO ERABILTZEN DIRA',
 ('TE11','Espeka eta mikroetengailua'):'ESPEKAK MIKROETENGAILUA SAKATZEN DU BIRATZEN DENEAN'
}
report=[]; new=[]
for e in entries:
 code=e["code"]
 lines=fk06 if code=="FK06" else panels(units[code])
 lines=[(hint,replacements.get((code,hint),answer)) for hint,answer in lines]
 if code=="MA13" and len(lines)==9:
  lines.append(("Islapena","ISLAPEN AXIALA ARDATZ BATEKIKO ISPILU IRUDIA SORTZEN DU"))
 report.append({"code":code,"num":len(lines),"examples":lines[:3]})
 if len(lines)!=10:continue
 filename=out/("PANEL_EZKUTUAK_"+code+".xlsx")
 records=[[code+"-"+str(i).zfill(2),e["subject"],e["title"],hint,answer,""] for i,(hint,answer) in enumerate(lines,1)]
 save(filename,records)
 new.append({"id":"panel-"+code.lower()+"-50","jokoa":"PANEL EZKUTUAK","arloa":e["subject"],"maila":"DBH","gaia":e["title"],"izenburua":code+" · "+e["title"]+" · 10 panel","egilea":"Jokoen Txokoa · ARGIko edukietatik egokitua","fitxategia":filename.as_posix(),"egoera":"ARGITARATUA"})
(root/"JARDUEREN_BANKUA/02_PANEL_EZKUTUAK/UNITATEAK_50/EREDUAK_EGIAZTATZEKO.json").write_text(json.dumps(report,ensure_ascii=False,indent=2))
assert len(new)==50,[r for r in report if r["num"]!=10]
catalog["version"]+=1;catalog["jarduerak"].extend(new)
catpath.write_text(json.dumps(catalog,ensure_ascii=False,indent=2)+"\n")
print("CREATED",len(new),"workbooks, with 10 original-source panels each")
for entry in report[:3]:print("EXAMPLE",json.dumps(entry,ensure_ascii=False))
