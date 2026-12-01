from pathlib import Path
import json
from openpyxl import Workbook,load_workbook
from openpyxl.styles import Font, PatternFill, Border, Side, Alignment
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.utils import get_column_letter

# FK01, "Materiaren propietateak": concepts chosen from the ARGI FK01
# curricular reading on measurable quantities, instruments and SI units.
items=[
("FK01-01","Masa","m · Gorputz baten masa", "magnitude","orokor","oinarrizko"),
("FK01-02","Bolumena","V · Gorputz batek hartzen duen espazioa","magnitude","orokor","eratorri"),
("FK01-03","Dentsitatea","d = m / V · Bolumen-unitateko masa","magnitude","bereizgarri","eratorri"),
("FK01-04","Luzera","l · Luzera-magnitudea","magnitude","","oinarrizko"),
("FK01-05","Denbora","t · Denbora-magnitudea","magnitude","","oinarrizko"),
("FK01-06","Tenperatura","T · Tenperatura termodinamikoa","magnitude","","oinarrizko"),
("FK01-07","Azalera","A · Gainazal baten hedadura","magnitude","","eratorri"),
("FK01-08","Presioa","p · Indarra azalera-unitateko","magnitude","","eratorri"),
("FK01-09","Balantza","Masa neurtzeko laborategiko tresna","tresna","",""),
("FK01-10","Probeta","Likidoen bolumena neurtzeko graduatutako ontzia","tresna","",""),
("FK01-11","Termometroa","Tenperatura neurtzeko tresna","tresna","",""),
("FK01-12","Erregela","Luzera neurtzeko graduatutako tresna","tresna","",""),
("FK01-13","Kilogramoa","kg · Masaren NSko oinarrizko unitatea","unitate","",""),
("FK01-14","Metroa","m · Luzeraren NSko oinarrizko unitatea","unitate","",""),
("FK01-15","Segundoa","s · Denboraren NSko oinarrizko unitatea","unitate","",""),
("FK01-16","Kelvina","K · Tenperatura termodinamikoaren NSko oinarrizko unitatea","unitate","","")
]
prompts=[
("Magnitude fisiko neurgarria al da?", lambda i,c:i<8),
("Neurtzeko tresna al da?",lambda i,c:8<=i<=11),
("Nazioarteko Sistemako oinarrizko unitatea al da?",lambda i,c:12<=i<=15),
("Materiaren propietate orokorra al da?",lambda i,c:i in (0,1)),
("Materiaren propietate bereizgarria al da?",lambda i,c:i==2),
("Nazioarteko Sistemako oinarrizko magnitudea al da?",lambda i,c:i in (0,3,4,5)),
("Magnitude eratorria al da?",lambda i,c:i in (1,2,6,7)),
("Luzerarekin, azalerarekin edo bolumenarekin lotutako magnitude geometrikoa al da?",lambda i,c:i in (1,3,6)),
("Bolumen-unitate bakoitzeko masa adierazten al du?",lambda i,c:i==2),
("Likidoen bolumena neurtzeko erabiltzen al da?",lambda i,c:i==9),
("Masa neurtzeko erabiltzen al da?",lambda i,c:i==8),
("Tenperatura neurtzeko erabiltzen al da?",lambda i,c:i==10),
("Luzera neurtzeko erabiltzen al da?",lambda i,c:i==11),
("Masaren NSko oinarrizko unitatea al da?",lambda i,c:i==12),
("Luzeraren NSko oinarrizko unitatea al da?",lambda i,c:i==13),
("Denboraren NSko oinarrizko unitatea al da?",lambda i,c:i==14),
("Segundoetan adieraz daitekeen magnitudea al da?",lambda i,c:i==4),
("Tenperatura termodinamikoaren NSko oinarrizko unitatea al da?",lambda i,c:i==15)
]
answers=[[bool(fn(i,c)) for _,fn in prompts] for i,c in enumerate(items)]
assert len(items)==16 and len(prompts)==18
assert len(set(tuple(a) for a in answers))==16,"Every card must be distinguishable"
assert all(0<sum(row[j] for row in answers)<16 for j in range(len(prompts))),"Every question must split cards"
assert all(row[0]==(i<8) and row[1]==(8<=i<=11) and row[2]==(12<=i<=15) for i,row in enumerate(answers))
assert [sum(row[j] for row in answers) for j in range(3,8)]==[2,1,4,4,3]
assert all(a[13+i+(1 if i==3 else 0)] for i,a in enumerate(answers[12:16]))
assert sum(sum(row) for row in answers)>20

out=Path('JARDUEREN_BANKUA/03_NOR_DA_NOR/NOR_DA_NOR_FK01_MATERIAREN_PROPIETATEAK.xlsx')
out.parent.mkdir(parents=True,exist_ok=True)
wb=Workbook()
ws=wb.active;ws.title="KONTZEPTUAK"
ws.append(["id","izena","azalpena"]+[q for q,_ in prompts])
for card,flags in zip(items,answers):
 ws.append([card[0],card[1],card[2]]+["BAI" if value else "EZ" for value in flags])
ws.freeze_panes='D2';ws.sheet_view.zoomScale=85
ws.auto_filter.ref=f"A1:{get_column_letter(ws.max_column)}{ws.max_row}"
ws.sheet_properties.pageSetUpPr.fitToPage=True;ws.page_setup.fitToWidth=1
for col,width in [('A',15),('B',23),('C',52)]:ws.column_dimensions[col].width=width
for index in range(4,ws.max_column+1):ws.column_dimensions[get_column_letter(index)].width=30
ws.row_dimensions[1].height=80
for c in ws[1]:
 c.fill=PatternFill('solid',fgColor="122C54")
 c.font=Font(name='Aptos',size=10,bold=True,color="FFFFFF")
 c.alignment=Alignment(wrap_text=True,horizontal='center',vertical='center')
 c.border=Border(bottom=Side(style='medium',color="54DBF6"))
for row in ws.iter_rows(min_row=2):
 ws.row_dimensions[row[0].row].height=35
 for c in row:
  c.alignment=Alignment(wrap_text=True,horizontal=('center' if c.column>3 else 'left'),vertical='center')
  c.fill=PatternFill('solid',fgColor=('F1F7FB' if c.row%2 else 'E6F2F9'))
  c.font=Font(name='Aptos',size=10,color="142238",bold=c.column==2)
 for c in row[3:]:
  c.fill=PatternFill('solid',fgColor=("E0F7E7" if c.value=="BAI" else "FAE8EB"))
  c.font=Font(name='Aptos',size=10,bold=True,color=("117044" if c.value=="BAI" else "A23A47"))
dv=DataValidation(type="list",formula1='"BAI,EZ"',allow_blank=False)
dv.showErrorMessage=True;dv.error="BAI edo EZ idatzi";ws.add_data_validation(dv);dv.add(f"D2:{get_column_letter(ws.max_column)}25")
help_=wb.create_sheet('LAGUNTZA')
notes=[
('FK01 · Materiaren propietateak','16 txartel eta 18 galdera zientifiko.'),
('JATORRIA','ARGI FK01: materiaren propietateak, magnitudeak, neurketa, dentsitatea eta NSko oinarrizko unitateak.'),
('ID','A zutabea: kode bakarra.'),
('IZENA','B zutabea: txartelean agertzen den kontzeptua.'),
('AZALPENA','C zutabea: ikasleak ikusiko duen kontzeptuaren azalpena.'),
('GALDERAK','D zutabetik aurrera: galdera osoa goiburu bakoitzean, ? ikurrarekin.'),
('ERANTZUNAK','Kontzeptu bakoitzarentzat BAI edo EZ; egiaztatu zientifikoki.'),
('TXARTEL KOPURUA','12 minimo gomendatua; jokoak gehienez 24 txartel onartzen ditu.'),
('GARRANTZITSUA','Ezin dira bi txartel guztiz berdinak izan BAI/EZ erantzunetan.'),
('JOKATZEKO','NOR DA NOR? → BANKUKO JARDUERAK → FK01, edo NIRE XLSX KARGATU.'),
('EDITATZEKO','Deskargatu XLSXa, aldatu KONTZEPTUAK orria eta gorde XLSX formatuan.'),
('KONTUZ','Kelvina NSko tenperatura termodinamikoaren oinarrizko unitatea da; gradu Celsius ez.'),
('KONTUZ','Balantzak masa neurtzen du, eta probetak bolumena.'),
]
for index,(head,body) in enumerate(notes,1):
 help_.cell(index,1,head);help_.cell(index,2,body)
 help_.row_dimensions[index].height=38 if len(body)>85 else 31
help_.column_dimensions['A'].width=27;help_.column_dimensions['B'].width=115;help_.freeze_panes="A2"
for c in help_[1]:
 c.fill=PatternFill('solid',fgColor="122C54");c.font=Font(name='Aptos',bold=True,color="FFFFFF")
for row in help_.iter_rows(min_row=2):
 row[0].font=Font(name='Aptos',bold=True,color="00769C")
 row[1].font=Font(name='Aptos',color="142238")
 for c in row:c.alignment=Alignment(wrap_text=True,vertical='center')
wb.save(out)
check=load_workbook(out,read_only=True,data_only=True)
assert check.sheetnames==['KONTZEPTUAK','LAGUNTZA']
raw=list(check['KONTZEPTUAK'].values)
assert len(raw)==17 and len(raw[0])==21
assert raw[0][2]=='azalpena' and all(str(q).endswith('?') for q in raw[0][3:])
assert all(v in ('BAI','EZ') for row in raw[1:] for v in row[3:])
assert len(set(tuple(row[3:]) for row in raw[1:]))==16
assert [r[1] for r in raw[1:]]==[c[1] for c in items]
print('FK01_XLSX_VALID',out, '16 cards / 18 natural questions / unique traits')
catalog=Path('JARDUEREN_BANKUA/katalogoa.json')
db=json.loads(catalog.read_text(encoding='utf-8'))
assert not any(x['id']=='nor-fk01-16-2026' for x in db['jarduerak'])
db['jarduerak'].append({
"id":"nor-fk01-16-2026","jokoa":"NOR DA NOR?","arloa":"Fisika eta Kimika",
"maila":"DBH 3","gaia":"FK01 · Materiaren propietateak",
"izenburua":"FK01 · Materiaren propietateak · 16 txartel",
"egilea":"Jokoen Txokoa · kontzeptu eta ezaugarri zientifikoekin berrikusia",
"fitxategia":out.as_posix(),"egoera":"ARGITARATUA"})
db['version']+=1
catalog.write_text(json.dumps(db,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print('CATALOG_ENTRIES',len(db['jarduerak']),'NOR_ENTRIES',sum(x['jokoa']=='NOR DA NOR?' for x in db['jarduerak']))
