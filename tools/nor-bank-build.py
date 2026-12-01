from pathlib import Path
import json,re,zipfile,html,collections
from xml.etree import ElementTree as ET
root=Path(".")
db=json.loads((root/'JARDUEREN_BANKUA/01_ARGI/argi-50-iturria.json').read_text(encoding="utf-8"))
triv=json.loads((root/'JARDUEREN_BANKUA/04_TRIVIAL_PURSUIT/trivial-50-unitateak.json').read_text(encoding="utf-8"))
extra={x['code']:x for x in triv['units']}
entries=db['entries']
out=root/'JARDUEREN_BANKUA/03_NOR_DA_NOR/UNITATEAK_50'
out.mkdir(parents=True,exist_ok=True)
def candidate(code):
 if code=='FK06':
  qs=extra['FK06']['questions']
  for i,q in enumerate(qs):
   c='ABCD'.index(q['correct'])
   yield {'name':q['options'][c],'q':q['q'],'id':'FK06-'+str(i+1).zfill(2)}
 else:
  u=db['units'][code]
  for e in u['erronkak']:
   if e['mota']!='aukeratu':continue
   at=e.get('atazak',{});a=at.get('aukerak') or [];idx=at.get('zuzena')
   if not isinstance(idx,int) or idx not in range(len(a)):continue
   name=str(a[idx]).strip();q=str(e.get('galdera') or e.get('izenburua') or 'Unitatearen erronka').strip()
   if name and q:yield {'name':name,'q':q,'id':e['id']}
def norm(s):return re.sub(r'\s+',' ',str(s)).strip(' .?!:').casefold()
def choose(code):
 all_=list(candidate(code))
 seen=set();picked=[]
 for x in all_:
  key=norm(x['name'])
  if key in seen:continue
  if len(key)<2:continue
  seen.add(key);picked.append(x)
  if len(picked)==12:break
 assert len(picked)>=12,(code,len(picked))
 return picked
def column(n):
 s=''
 while n:n,r=divmod(n-1,26);s=chr(65+r)+s
 return s
def xml_sheet(rows):
 out=['<?xml version="1.0" encoding="UTF-8"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>']
 for i,row in enumerate(rows,1):
  out.append('<row r="'+str(i)+'">')
  for j,v in enumerate(row,1):
   if v is None or v=='':continue
   val=html.escape(str(v),quote=True)
   out.append('<c r="'+column(j)+str(i)+'" t="inlineStr"><is><t xml:space="preserve">'+val+'</t></is></c>')
  out.append('</row>')
 return ''.join(out)+'</sheetData></worksheet>'
def save(path,rows):
 types='<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>'
 rel='<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'
 workbook='<?xml version="1.0"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="KONTZEPTUAK" sheetId="1" r:id="rId1"/><sheet name="LAGUNTZA" sheetId="2" r:id="rId2"/></sheets></workbook>'
 wrels='<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/></Relationships>'
 files={"[Content_Types].xml":types,"_rels/.rels":rel,"xl/workbook.xml":workbook,"xl/_rels/workbook.xml.rels":wrels,"xl/worksheets/sheet1.xml":xml_sheet(rows),"xl/worksheets/sheet2.xml":xml_sheet([['NOR DA NOR? — 12 kontzeptu · ARGI jatorriko galderak'],['Txartel bakoitza ARGIko galdera baten erantzun zuzena da.'],['Galdera bakoitzak jatorrizko galderari dagokion kontzeptua identifikatzen du.'],['BAI/EZ ezaugarri guztiak iturriaren arabera kalkulatuta daude; bakoitza besteetatik bereizten da.'],['Jokoa makinaren aurka da.'],['XLSX editagarria da: aldatu kontzeptuak eta galderak koherentzia mantenduz.']])}
 with zipfile.ZipFile(path,'w',compression=zipfile.ZIP_DEFLATED) as z:
  for name,content in files.items():z.writestr(name,content.encode('utf-8'))
 with zipfile.ZipFile(path) as z:assert z.testzip() is None
catalogpath=root/'JARDUEREN_BANKUA/katalogoa.json'
cat=json.loads(catalogpath.read_text(encoding='utf-8'))
assert not any(e['id'].startswith('nor-50-') for e in cat['jarduerak'])
new=[];report=[]
for entry in entries:
 code=entry['code'];picked=choose(code)
 # Only source-grounded questions/answers. A BAI answer means that card is
 # the correct answer to exactly that original curricular question.
 headings=['id','izena','formula']
 for i,x in enumerate(picked):
  question=re.sub(r'\s+',' ',x['q']).strip().rstrip('?')
  headings.append('Hau '+str(i+1)+'. erronkaren erantzun zuzena al da: '+question)
 assert len(set(map(str.casefold,headings)))==len(headings)
 rows=[headings]
 for i,item in enumerate(picked):
  rows.append([code+'-'+str(i+1).zfill(2),item['name'],code+'-'+str(i+1).zfill(2)]+['BAI' if i==j else 'EZ' for j in range(len(picked))])
 f=out/('NOR_DA_NOR_'+code+'.xlsx')
 save(f,rows)
 # Each concept's fingerprint is distinct, true source relation only.
 assert len({tuple(row[3:]) for row in rows[1:]})==12
 new.append({'id':'nor-50-'+code.lower(),'jokoa':'NOR DA NOR?','arloa':entry['subject'],'maila':'DBH','gaia':entry['title'],'izenburua':code+' · '+entry['title']+' · 12 txartel','egilea':'Jokoen Txokoa · ARGIko galdera zuzenetan oinarrituta','fitxategia':f.as_posix(),'egoera':'ARGITARATUA'})
 report.append({'code':code,'cards':12,'examples':[{'name':x['name'],'question':x['q']} for x in picked[:3]],'note':'One true association per source question; requires didactic review for richer predicates'})
assert len(new)==50
cat['jarduerak'].extend(new);cat['version']+=1
catalogpath.write_text(json.dumps(cat,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
(out/'EDUKIEN_JATORRIA_ETA_BERRIKUSPENA.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print('CREATED',len(new),'NOR_DA_NOR WORKBOOKS, 12 unique source-grounded cards and 12 source-question yes/no attributes each')
print('SAMPLE',json.dumps(report[:2],ensure_ascii=False)[:3200])
