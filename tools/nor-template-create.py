from pathlib import Path
import csv
from openpyxl import Workbook,load_workbook
from openpyxl.styles import Font, PatternFill, Border, Side, Alignment
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.utils import get_column_letter

src=Path('V02_JOKOAK/TXANTILOIAK/NOR_DA_NOR_KIMIKA_TXANTILOIA.csv')
with src.open(encoding='utf-8-sig',newline='') as f:
 rows=list(csv.reader(f))
assert len(rows)==13 and len(rows[0])==14
labels={
 'gas':'Gas bat al da 20 °C-an eta 1 atm-an?',
 'elementua':'Elementu kimikoa al da?',
 'oxigenoa':'Oxigeno atomoak al ditu?',
 'metala':'Metal elementua al da?',
 'hidrogenoa':'Hidrogeno atomoak al ditu?',
 'magnesioa':'Magnesio atomoak al ditu?',
 'burdina':'Burdina atomoak al ditu?',
 'karbonoa':'Karbono atomoak al ditu?',
 'nitrogenoa':'Nitrogeno atomoak al ditu?',
 'kloroa':'Kloro atomoak al ditu?',
 'zinka':'Zink atomoak al ditu?'
}
headers=['id','izena','azalpena']+[labels[c] for c in rows[0][3:]]
assert len(headers)==14
book=Workbook();ws=book.active;ws.title='KONTZEPTUAK'
ws.append(headers)
for row in rows[1:]:
 ws.append([row[0],row[1],"Formula: "+row[2]]+['BAI' if x=='1' else 'EZ' for x in row[3:]])
ws.freeze_panes='D2';ws.sheet_view.zoomScale=85
ws.auto_filter.ref='A1:N13'
for c in ws[1]:
 c.fill=PatternFill('solid',fgColor='07314F');c.font=Font(name='Aptos',size=11,bold=True,color='FFFFFF')
 c.alignment=Alignment(wrap_text=True,vertical='center',horizontal='center')
 c.border=Border(bottom=Side(style='medium',color='00D7FF'))
ws.row_dimensions[1].height=62
ws.column_dimensions['A'].width=11
ws.column_dimensions['B'].width=28
ws.column_dimensions['C'].width=23
for i in range(4,15):ws.column_dimensions[get_column_letter(i)].width=24
for index,row in enumerate(ws.iter_rows(min_row=2,max_row=13,max_col=14),2):
 ws.row_dimensions[index].height=30
 for c in row:
  c.font=Font(name='Aptos',size=11,color='10243A')
  c.alignment=Alignment(wrap_text=True,vertical='center',horizontal='center' if c.column>=4 else 'left')
  c.fill=PatternFill('solid',fgColor=('EAF8FF' if index%2==0 else 'F5FAFD'))
 for c in row[3:]:
  c.font=Font(name='Aptos',size=10,bold=True,color='066B45' if c.value=='BAI' else 'B7444B')
  c.fill=PatternFill('solid',fgColor='DFF7E9' if c.value=='BAI' else 'FCE7EA')
dv=DataValidation(type='list',formula1='"BAI,EZ"',allow_blank=False)
dv.error='BAI edo EZ erabili';dv.errorTitle='Erantzun okerra';dv.showErrorMessage=True
ws.add_data_validation(dv);dv.add('D2:N25')
ws.print_options.horizontalCentered=True;ws.sheet_properties.pageSetUpPr.fitToPage=True;ws.page_setup.fitToWidth=1;ws.sheet_properties.outlinePr.summaryBelow=True

help_=book.create_sheet('LAGUNTZA')
notes=[
('NOR DA NOR? · XLSX TXANTILOI BERRIA','ZURE GALDERAK IDATZI AHAL DITUZU'),
('1. KONTZEPTUAK orria','Jokoak orri hau irakurtzen du. Bertan dago kimikako ADIBIDE ERREAL BAT, editatzeko.'),
('2. A zutabea: id','K01, K02... bakoitza desberdina. Ez utzi hutsik.'),
('3. B zutabea: izena','Txartelaren izena; adibidez, Oxigenoa edo Aurikula.'),
('4. C zutabea: azalpena','Azalpen laburra, formula, hitz-gakoa... Adibidez: Formula: O₂. Ez utzi hutsik gomendatzen da.'),
('5. D zutabetik aurrera','IDATZI GALDERA OSOA GOIBURUAN, ? IKURRAREKIN. Adib.: Odol-hodi bat al da?'),
('6. D2:N13 gelaxkak','Idatzi BAI edo EZ kontzeptu bakoitzarentzat; galdera bakoitzari erantzun zuzena eman.'),
('7. 12-24 txartel','Ordezkatu adibideko 12 txartelak zureekin; gehienez 24. 16, 20 edo 24 ere erabil ditzakezu.'),
('8. Galdera berriak','Zutabe berriak gehitu ditzakezu eskuinean, galdera osoa lehen lerroan jarriz.'),
('9. EZINBESTEKOA','EZ da onargarria bi txartelek BAI/EZ erantzun berdinak izatea GALDERA GUZTIETAN.'),
('10. Kargatu eta jokatu','Gorde .xlsx gisa. NOR DA NOR? → NIRE XLSX KARGATU → aukeratu fitxategia.'),
('11. Bateragarritasuna','Lehengo FORMULA zutabedun eta galdera-izen laburreko fitxategiak onartzen dira oraindik.'),
('12. Kontzeptu motak','Galdera naturalak eta egiaztagarriak: Bihotzaren parte bat da?, Metal elementua al da?, Uretan disolbagarria da?'),
]
for i,(a,b) in enumerate(notes,1):
 help_.cell(i,1,a);help_.cell(i,2,b);help_.row_dimensions[i].height=38 if len(b)>100 else 31
help_.column_dimensions['A'].width=34;help_.column_dimensions['B'].width=118
for c in help_[1]:
 c.fill=PatternFill('solid',fgColor='07314F');c.font=Font(name='Aptos',bold=True,color='FFFFFF',size=14)
for row in help_.iter_rows(min_row=2):
 row[0].font=Font(name='Aptos',bold=True,color='067A99',size=11)
 row[1].font=Font(name='Aptos',size=11,color='10243A')
 for c in row:c.alignment=Alignment(wrap_text=True,vertical='center')
help_.freeze_panes='A2'
target=Path('adibideak/NOR_DA_NOR_TXANTILOIA_GALDERAK_XLSX.xlsx')
book.save(target)
check=load_workbook(target,read_only=True)
assert check.sheetnames[:2]==['KONTZEPTUAK','LAGUNTZA']
test=list(check['KONTZEPTUAK'].values)
assert len(test)==13 and len(test[0])==14
assert test[0][2]=='azalpena' and all(str(c).endswith('?') for c in test[0][3:])
assert all(v in ('BAI','EZ') for row in test[1:] for v in row[3:])
assert len(set(tuple(row[3:]) for row in test[1:]))==12
print('NOR_NEW_TEMPLATE_VALID:',target,'12 chemistry cards, 11 full questions, all BAI/EZ, unique signatures, guide sheet')
