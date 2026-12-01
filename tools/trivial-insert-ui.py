from pathlib import Path
p=Path('sarrerak.html')
s=p.read_bytes()
needle=b'\n</body></html>'
add=b'\n<link rel="stylesheet" href="trivial-sei-unitate.css">\n<script src="trivial-sei-unitate.js" defer></script>'
assert s.count(needle)==1 and add not in s
new=s.replace(needle,add+needle)
assert new.replace(add,b'')==s
p.write_bytes(new)
print('ONE_CSS_ONE_JS_ADDED_TO_EXISTING_ENTRY')
