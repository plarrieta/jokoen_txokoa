import pathlib,re
s=pathlib.Path("sarrerak.html").read_text(encoding="utf-8")
print("MONOLITH_SIZE",len(s),flush=True)
for p in ["txantiloiak-prestaketa.js","txantiloiak-prestaketa.css","jt-irak-toggle-fullscreen","requestFullscreen","fullscreenchange","<iframe","allowfullscreen","allow=\"fullscreen\"","<base","</body>","jtIrakFull","jtBankPilot","id=\"nav\""]:
 print("CHECK",repr(p),"count",s.count(p),flush=True)
for p in ["jt-irak-toggle-fullscreen","requestFullscreen","fullscreenchange","<iframe","txantiloiak-prestaketa.js","id=\"nav\""]:
 print("CONTEXT",repr(p),flush=True)
 for m in list(re.finditer(re.escape(p),s,re.I))[:4]:
  print(repr(s[max(0,m.start()-180):min(len(s),m.end()+230)]),flush=True)
