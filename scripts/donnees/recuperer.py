"""Récupère les textes sumériens lemmatisés d'Oracc (relevé des signes + racine + sens de chaque mot),
seulement les ensembles réutilisables pour la vente, avec leur licence. Tourne sur la machine de fabrication."""
import io, json, os, urllib.request, zipfile, gzip

PROJETS = ["etcsri", "epsd2/royal", "dcclt", "epsd2/praxis", "epsd2/earlylit", "rimanum"]
SORTIE = "donnees-brutes"
os.makedirs(SORTIE, exist_ok=True)
journal = []

def telecharger(url):
    # Les zips sont d'abord téléchargés par curl (voir le fichier de la machine de fabrication), avec la chaîne de certificats complétée.
    local = os.path.join("zips", url.rsplit("/", 1)[1])
    if os.path.exists(local) and os.path.getsize(local) > 1000:
        return open(local, "rb").read()
    raise RuntimeError("zip absent : " + local)

def graphemes(gdl, det=False):
    out = []
    for g in gdl or []:
        if not isinstance(g, dict):
            continue
        if "det" in g:
            out += graphemes(g.get("seq"), True)
        elif "group" in g:
            out += graphemes(g.get("group"), det)
        elif "seq" in g:
            out += graphemes(g.get("seq"), det)
        else:
            v = g.get("v") or g.get("s") or g.get("n") or g.get("form")
            if v:
                d = {"v": v}
                if det: d["det"] = 1
                if g.get("break") == "missing": d["casse"] = 1
                out.append(d)
    return out

def parcourir(noeuds, lignes):
    for n in noeuds or []:
        if not isinstance(n, dict):
            continue
        if n.get("node") == "d" and n.get("type") == "line-start":
            lignes.append({"l": n.get("label", ""), "m": []})
        elif n.get("node") == "l":
            f = n.get("f", {})
            if not lignes:
                lignes.append({"l": "", "m": []})
            mot = {"t": n.get("frag") or f.get("form", "")}
            for a, b in (("cf", "cf"), ("gw", "gw"), ("sense", "se"), ("pos", "p"), ("lang", "lg")):
                if f.get(a): mot[b] = f[a]
            g = graphemes(f.get("gdl"))
            if g: mot["g"] = g
            lignes[-1]["m"].append(mot)
        if "cdl" in n:
            parcourir(n["cdl"], lignes)

for p in PROJETS:
    nom = p.replace("/", "-")
    z = None
    for url in [f"https://oracc.museum.upenn.edu/json/{nom}.zip", f"http://oracc.museum.upenn.edu/json/{nom}.zip",
                f"https://build-oracc.museum.upenn.edu/json/{nom}.zip"]:
        try:
            z = zipfile.ZipFile(io.BytesIO(telecharger(url)))
            journal.append(f"{p}: OK {url}")
            break
        except Exception as e:
            journal.append(f"{p}: échec {url} ({e})")
    if not z:
        continue
    noms = z.namelist()
    cat, meta_projet = {}, {}
    for n in noms:
        if n.endswith("catalogue.json"):
            try: cat.update(json.loads(z.read(n)).get("members", {}))
            except Exception as e: journal.append(f"{p}: catalogue illisible {e}")
        if n.endswith("metadata.json") and not meta_projet:
            try: meta_projet = json.loads(z.read(n))
            except Exception: pass
    textes = []
    for n in noms:
        if "/corpusjson/" in n and n.endswith(".json"):
            try: d = json.loads(z.read(n))
            except Exception: continue
            tid = d.get("textid") or os.path.basename(n)[:-5]
            lignes = []
            parcourir(d.get("cdl"), lignes)
            lignes = [l for l in lignes if l["m"]]
            if not lignes: continue
            c = cat.get(tid, {})
            meta = {k: c[k] for k in ("designation", "museum_no", "period", "provenience", "genre", "subgenre", "supergenre", "primary_publication", "accession_no", "object_type", "language", "ruler", "date_of_origin") if c.get(k)}
            textes.append({"id": tid, "meta": meta, "lignes": lignes})
    lic = {k: meta_projet.get(k) for k in ("license", "licence", "copyright", "name", "abbrev") if meta_projet.get(k)}
    with gzip.open(f"{SORTIE}/{nom}.json.gz", "wt", encoding="utf-8") as f:
        json.dump({"projet": p, "metadonnees": lic, "metadata_brut": json.dumps(meta_projet)[:4000], "textes": textes}, f, ensure_ascii=False, separators=(",", ":"))
    journal.append(f"{p}: {len(textes)} textes, {sum(len(t['lignes']) for t in textes)} lignes ; licence lue : {json.dumps(lic, ensure_ascii=False)[:300]}")

open(f"{SORTIE}/journal.txt", "w").write("\n".join(journal))
print("\n".join(journal))
