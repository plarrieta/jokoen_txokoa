from pathlib import Path
src=Path('sarrerak.html').read_text(encoding='utf8')
start=src.index('<script id="jt-bank-proba44">')
end=src.index('</script>',start)
section=src[start:end]
print('SECTION_CHARS',len(section))
print('SECTION_AFTER_BASE64',section[-10500:])
