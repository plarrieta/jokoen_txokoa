"""Add exactly one external script tag to the currently working sarrerak.html.
Only allowed HTML difference: script tag immediately before the final </body>.
"""
from pathlib import Path
p=Path("sarrerak.html")
before=p.read_bytes()
needle=b'\n</body></html>'
assert before.count(needle)==1, "Unexpected HTML ending; refusing to alter"
assert b'txantiloia-botoia.js' not in before, "Already inserted"
after=before.replace(needle,b'\n<script src="txantiloia-botoia.js" defer></script>'+needle)
assert after.count(b'txantiloia-botoia.js')==1
assert after.replace(b'\n<script src="txantiloia-botoia.js" defer></script>',b'')==before
p.write_bytes(after)
print("ONE_SCRIPT_INJECTION_OK",len(before),len(after))
