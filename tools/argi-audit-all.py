import re,json,collections
from pathlib import Path
src=Path('ARGI_50_UNITATEEN_ESTEKAK_KATALOGOA.html').read_text(encoding='utf8')
m=re.search(r'const entries=(\[.*?\]);\s*const q=',src,re.S)
assert m
meta=json.loads(m.group(1))
print('CATALOG_ENTRIES',len(meta))
count=collections.Counter()
shapes=collections.defaultdict(list)
fail=[]
for path in sorted(Path('V02_JOKOAK/ARGI/unitateak').glob('*.js')):
 t=path.read_text(encoding='utf8');m=re.search(r'window\.EZD_UNITS\.([A-Z0-9]+)\s*=\s*(\{.*\})\s*;?\s*$',t,re.S)
 if not m:fail.append(path.name);continue
 u=json.loads(m.group(2))
 assert u['id']==m.group(1)
 for e in u['erronkak']:
  typ=e['mota'];count[typ]+=1
  keys=tuple(sorted(e.get('atazak',{}).keys()))
  if keys not in shapes[typ]:shapes[typ].append(keys)
  if e['id'].split('-')[0]!=u['id']: print('ID_MISMATCH',e['id'])
 print('UNIT',u['id'],len(u['erronkak']))
print('UNUSUAL',fail)
print('TYPES',count)
print('SHAPES',dict(shapes))
for f in ['BG01','MA01','TE01']:
 p=next(x for x in Path('V02_JOKOAK/ARGI/unitateak').glob('*.js') if x.name.lower().startswith(f.lower()))
 t=p.read_text(encoding='utf8')
 u=json.loads(re.search(r'window\.EZD_UNITS\.([A-Z0-9]+)\s*=\s*(\{.*\})\s*;?\s*$',t,re.S).group(2))
 for typ in sorted(set(e['mota'] for e in u['erronkak'])):
  print('EXAMPLE',f,typ,json.dumps(next(e for e in u['erronkak'] if e['mota']==typ),ensure_ascii=False)[:1400])
