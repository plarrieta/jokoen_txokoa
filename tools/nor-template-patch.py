from pathlib import Path
targets=[Path('sarrerak.html'),Path('V02_JOKOAK/NOR_DA_NOR_V7.html')]
for path in targets:
 s=path.read_text(encoding='utf-8')
 checks=[
 ("const header=rows[0].map(v=>v.trim().toLowerCase()),fields=header.slice(3);",1),
 ("header[2]!=='formula'",1),
 ("if(!id||!name||!formula||seen.has(id))",1),
 ("LABELS[key]||key.replaceAll('_',' ')+'?'",2),
 ]
 for needle,count in checks:
  assert s.count(needle)==count,(str(path),needle,s.count(needle))
 s=s.replace("const header=rows[0].map(v=>v.trim().toLowerCase()),fields=header.slice(3);",
             "const originalHeader=rows[0].map(v=>v.trim()),header=originalHeader.map(v=>v.toLowerCase()),fields=originalHeader.slice(3);",1)
 s=s.replace("header[2]!=='formula'","!['formula','azalpena'].includes(header[2])",1)
 s=s.replace("if(!id||!name||!formula||seen.has(id))","if(!id||!name||seen.has(id))",1)
 s=s.replace("LABELS[key]||key.replaceAll('_',' ')+'?'",
             "LABELS[key.toLowerCase()]||(key.trim().endsWith('?')?key:key.replaceAll('_',' ').trim()+'?')",2)
 path.write_text(s,encoding='utf-8')
 print('PATCH_OK',path)
s=Path('sarrerak-botoiak-bateratu.js').read_text(encoding='utf-8')
old="'NOR_DA_NOR_TXANTILOIA_XLSX_PROBA01.xlsx'"
assert s.count(old)==1
s=s.replace(old,"'NOR_DA_NOR_TXANTILOIA_GALDERAK_XLSX.xlsx'")
Path('sarrerak-botoiak-bateratu.js').write_text(s,encoding='utf-8')
print('DOWNLOAD_PATH_UPDATED')
