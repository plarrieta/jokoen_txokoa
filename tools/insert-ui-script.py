from pathlib import Path
p=Path("sarrerak.html")
data=p.read_bytes()
needle=b'\n</body></html>'
add=b'\n<script src="sarrerak-botoiak-bateratu.js" defer></script>'
assert data.count(needle)==1 and add not in data, "Unexpected HTML structure"
new=data.replace(needle,add+needle)
assert new.replace(add,b'')==data
p.write_bytes(new)
print("EXACT_ONE_SCRIPT_INSERTED",len(data),len(new))
