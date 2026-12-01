from pathlib import Path
import json,re
base=Path("JARDUEREN_BANKUA/01_ARGI/argi-50-iturria.json")
db=json.loads(base.read_text(encoding="utf-8"))
letters="ABCD"
out=[]
fk06=[
("Zer gertatzen da aldaketa kimiko batean?",["Substantzia berriak sortzen dira","Substantzia guztiak desagertzen dira","Materia suntsitzen da","Ez da inolako aldaketarik gertatzen"],0),
("Zer gertatzen da aldaketa fisiko batean?",["Atomo guztiak suntsitzen dira","Ez da substantzia berririk sortzen","Beti gasa sortzen da","Beti sua sortzen da"],1),
("Zer dira erreaktiboak?",["Amaieran sortzen diren substantziak","Ekuazioaren zenbakiak soilik","Erreakzioaren hasierako substantziak","Erreakzioaren koloreak"],2),
("Zer dira produktuak?",["Erreakzioaren hasierako substantziak","Tenperatura-unitateak","Molekulen izen zaharrak","Erreakzioan sortutako substantziak"],3),
("Zergatik doitu behar dira ekuazio kimikoak?",["Bi aldeetan atomo kopuru bera egoteko","Atomoak sortzeko","Elementuen ikurrak aldatzeko","Erreaktibo guztiak desagerrarazteko"],0),
("Zer mantentzen da erreakzio kimiko batean ontzi itxi batean?",["Tenperatura beti","Masa osoa","Kolorea beti","Bolumena beti"],1),
("Zer adierazten du masa molarrak?",["Litro bakoitzeko bolumena","Denbora segundoetan","Mol batek duen masa","Atomoen kolorea"],2),
("Nola kalkulatzen da mol kopurua?",["Masa bider masa molarra","Masa gehi masa molarra","Masa molarra zati masa","Masa zati masa molarra"],3),
("Zein da H₂O-ren formula kimikoaren esanahia?",["Bi hidrogeno-atomo eta oxigeno-atomo bat","Bi oxigeno-atomo eta hidrogeno-atomo bat","Hiru oxigeno-atomo","Oxigenorik gabeko molekula"],0),
("Zein da erreakzio baten produktuaren adibide bat?",["Erreaktiboa baino lehen jarritako koefizientea","Erreakzioan sortzen den ura","Elementuen taulako zenbaki atomikoa","Erreakzioaren tenperatura"],1),
("Errekuntza-prozesu arrunt batean zein gas izan ohi da erreaktiboa?",["Helioa","Neona","Oxigenoa","Argona"],2),
("Zer behar da masa molekularra kalkulatzeko?",["Kolorea soilik","Bolumena soilik","Erreakzioaren iraupena","Formula eta atomoen masak"],3)
]
for entry in db["entries"]:
 code=entry["code"]
 rows=[]
 if code=="FK06":
  for q,options,n in fk06:
   rows.append({"q":q,"options":options,"correct":letters[n]})
 else:
  original=db["units"][code]["erronkak"]
  for challenge in original:
   if challenge.get("mota")!="aukeratu":continue
   at=challenge.get("atazak") or {}
   options=at.get("aukerak") or []
   n=at.get("zuzena")
   if len(options)!=4 or type(n)!=int or n not in range(4):continue
   question=str(challenge.get("galdera") or "").strip()
   if not question or len(set(str(x).strip() for x in options))!=4:continue
   rows.append({"q":question,"options":[str(x).strip() for x in options],"correct":letters[n],"source_id":challenge["id"]})
 assert len(rows)>=10,(code,len(rows))
 assert all(r["correct"] in letters and len(r["options"])==4 for r in rows)
 out.append({"code":code,"subject":entry["subject"],"title":entry["title"],"questions":rows})
assert len(out)==50
assert sum(len(x["questions"]) for x in out)>800
p=Path("JARDUEREN_BANKUA/04_TRIVIAL_PURSUIT/trivial-50-unitateak.json")
p.parent.mkdir(parents=True,exist_ok=True)
p.write_text(json.dumps({"version":1,"description":"50 curriculum topics for composing six-colour Trivial games; questions adapted from ARGI original multiple-choice challenges; FK06 curated from the special game.","units":out},ensure_ascii=False,separators=(',',':'))+"\n",encoding="utf-8")
print("CREATED",len(out),"units;",sum(len(x["questions"]) for x in out),"questions;",min(len(x["questions"]) for x in out),"min-per-unit")
for u in out[:3]:print("SAMPLE",u["code"],len(u["questions"]),u["questions"][0])
