from pathlib import Path
src=Path('sarrerak.html').read_text(encoding='utf8')
start=src.index('<script id="jt-trivial-maketa02-integration">')
end=src.index('</script>',start)
a=src[start:end]
for term in ['function restoreOptions','function sync','function loadCSV','function parse','function start','function attach','function upload','function show','function read','go.addEventListener','file.addEventListener',"frame.addEventListener('load'","if(active===IDX)"]:
 print('TERM',term)
 p=0
 for i in range(4):
  n=a.find(term,p)
  if n<0:break
  print('INDEX',n,'CONTEXT',a[max(0,n-180):n+1800])
  p=n+len(term)
print('END_CODE',a[-7300:])
