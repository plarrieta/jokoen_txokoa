"""Materialize 50 source-faithful ARGI metadata entries; 49 standard source units
are JSON-supported, custom FK06 retained as 'special' and not incorrectly converted.
No gameplay files modified.
"""
from pathlib import Path
import json,re
catalog=Path("ARGI_50_UNITATEEN_ESTEKAK_KATALOGOA.html").read_text(encoding="utf-8")
found=re.search(r"const entries=(\[.*?\]);\s*const q=",catalog,re.S)
assert found,"Cannot find official 50-unit catalog"
entries=json.loads(found.group(1))
assert len(entries)==50
records={}
for p in Path("V02_JOKOAK/ARGI/unitateak").glob("*.js"):
 s=p.read_text(encoding="utf-8")
 m=re.search(r"window\.EZD_UNITS\.([A-Z0-9]+)\s*=\s*(\{.*\})\s*;?\s*$",s,re.S)
 if not m:continue
 unit=json.loads(m.group(2))
 assert unit['id']==m.group(1)
 records[unit['id']]=unit
 assert len(unit['erronkak'])==18,unit['id']
 assert all(x['mota'] in ['aukeratu','lotu','memoria'] for x in unit['erronkak'])
 assert all(x['id'].startswith(unit['id']+'-') for x in unit['erronkak'])
 assert all(x.get('atazak') for x in unit['erronkak'])
assert len(records)==49,sorted(records)
assert set(e['code'] for e in entries)-set(records)=={'FK06'}
for i,e in enumerate(entries,1):
 e['xlsx_id']=f"PX{i:02d}"
 e['source_format']='standard' if e['code'] in records else 'special'
 e.pop('status',None)
out={'version':1,'notas':'49 unidades de estructura estandar exportables a XLSX; FK06 posee juego especial que requiere adaptacion diferenciada.','entries':entries,'units':records}
dest=Path("JARDUEREN_BANKUA/01_ARGI/argi-50-iturria.json")
dest.parent.mkdir(parents=True,exist_ok=True)
dest.write_text(json.dumps(out,ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf-8')
print('MANIFEST_OK',len(entries),len(records),dest.stat().st_size)
