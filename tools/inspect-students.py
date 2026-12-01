from pathlib import Path
src=Path('sarrerak.html').read_text(encoding='utf-8')
a=src.index('<script id="jt-def-real-integration-proba25">')
b=src.index('</script>',a)
piece=src[a:b]
print('DEF_SCRIPT_LENGTH',len(piece))
print('BEFORE_CONTENT',piece[:1350])
for needle in ['const content=', 'const oldShow','show=function','function start','primary.addEventListener','primary.onclick','opts.querySelector','selectedIndex','Ikaslea','join','PINa','frame.srcdoc','inside=','loaded=true','runOnce']:
 print('NEEDLE',needle,'count',piece.count(needle))
 for _ in range(min(piece.count(needle),5)):
  z=piece.find(needle,0 if _==0 else z+len(needle))
  print('CONTEXT',repr(piece[max(0,z-260):z+850])[:1250])
print('LAST',piece[-9500:])
