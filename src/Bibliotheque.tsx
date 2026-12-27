// La bibliothèque : toutes les tablettes réutilisables (licence libre CC0) avec leurs signes et le mot à mot français.
import { useEffect, useMemo, useState } from "react";
import { TabletteArgile } from "./Argile";
import { parler, taire } from "./lib/voix";
import { changer, useReglages } from "./lib/reglages";
import { analyserMot, chargerDico, phraseAutomatique } from "./lib/traducteur";

type Fiche = { id: string; t: string; p: string; o: string; r: string; g: string; ob: string; n: number; k: number; src: string; mu: string; ph?: number };
type Mot = { t: string; s: string; f: string; c?: number };
type Ligne = { l: string; m: Mot[] };
let INDEX: Fiche[] | null = null;
const PAQUETS = new Map<number, Record<string, Ligne[]>>();
let PHRASES: Record<string, Record<string, string>> | null = null;
async function chargerPhrases() { if (!PHRASES) PHRASES = await (await fetch("bibliotheque/phrases.json")).json(); return PHRASES!; }
async function chargerIndex() { if (!INDEX) INDEX = await (await fetch("bibliotheque/index.json")).json(); return INDEX!; }
async function chargerTexte(f: Fiche) {
  if (!PAQUETS.has(f.k)) PAQUETS.set(f.k, await (await fetch(`bibliotheque/t${f.k}.json`)).json());
  return PAQUETS.get(f.k)![f.id];
}
const sansAccent = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function Bibliotheque({ ouvrir }: { ouvrir: (id: string) => void }) {
  const [liste, setListe] = useState<Fiche[] | null>(INDEX);
  const [q, setQ] = useState("");
  const [genre, setGenre] = useState("");
  const [periode, setPeriode] = useState("");
  const [nb, setNb] = useState(40);
  const [avecPhrases, setAvecPhrases] = useState(false);
  useEffect(() => { chargerIndex().then(setListe); }, []);
  const genres = useMemo(() => liste ? [...new Set(liste.map((x) => x.g).filter(Boolean))].sort() : [], [liste]);
  const periodes = useMemo(() => liste ? [...new Set(liste.map((x) => x.p).filter(Boolean))].sort() : [], [liste]);
  const res = useMemo(() => {
    if (!liste) return [];
    const m = sansAccent(q.trim());
    return liste.filter((x) => (!genre || x.g === genre) && (!periode || x.p === periode) && (!avecPhrases || x.ph) && (!m || sansAccent(`${x.t} ${x.r} ${x.o} ${x.ob} ${x.mu}`).includes(m)));
  }, [liste, q, genre, periode, avecPhrases]);
  useEffect(() => setNb(40), [q, genre, periode, avecPhrases]);
  if (!liste) return <p className="note">Ouverture de la bibliothèque…</p>;
  return (
    <>
      <h2>La bibliothèque</h2>
      <p className="note">{liste.length.toLocaleString("fr-FR")} tablettes et objets écrits, avec leurs signes et le mot à mot en français. Textes : Oracc, licence libre (CC0).</p>
      <input className="champ-saisie" placeholder="Roi, ville, objet… (ex. Gudea, Ur, cône)" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="ligne-boutons">
        <select className="choix-liste" value={genre} onChange={(e) => setGenre(e.target.value)}><option value="">Tous les genres</option>{genres.map((g) => <option key={g}>{g}</option>)}</select>
        <select className="choix-liste" value={periode} onChange={(e) => setPeriode(e.target.value)}><option value="">Toutes les époques</option>{periodes.map((g) => <option key={g}>{g}</option>)}</select>
      </div>
      <label className="coche"><input type="checkbox" checked={avecPhrases} onChange={(e) => setAvecPhrases(e.target.checked)} /> Seulement les textes traduits en phrases ({liste.filter((x) => x.ph).length})</label>
      <p className="sous">{res.length.toLocaleString("fr-FR")} résultat{res.length > 1 ? "s" : ""}</p>
      <div className="liste">
        {res.slice(0, nb).map((x) => (
          <button key={x.id} className="item pierre" onClick={() => ouvrir(x.id)}>
            <b>{x.t}</b><span>{[x.r && `roi ${x.r}`, x.ob, x.o, x.p].filter(Boolean).join(" · ")}</span><span className="sous">{x.n} ligne{x.n > 1 ? "s" : ""} · {x.g}{x.ph ? " · traduit en phrases" : ""}</span>
          </button>
        ))}
      </div>
      {nb < res.length && <button className="large-bouton pierre" onClick={() => setNb(nb + 60)}>Voir plus ({(res.length - nb).toLocaleString("fr-FR")} restants)</button>}
    </>
  );
}

const MODES = [["litteral", "Traduction"], ["mot", "Mot à mot"], ["signes", "Signes"], ["analyse", "Analyse"]] as const;
export function TabletteBiblio({ id }: { id: string }) {
  const r = useReglages();
  const mode = (MODES.some(([m]) => m === r.lectureBiblio) ? r.lectureBiblio : "litteral") as (typeof MODES)[number][0];
  const [f, setF] = useState<Fiche | null>(null);
  const [lignes, setLignes] = useState<Ligne[] | null>(null);
  const [phrases, setPhrases] = useState<Record<string, string> | null>(null);
  const [auto, setAuto] = useState<Record<string, string> | null>(null);
  const [choisie, setChoisie] = useState<string | null>(null);
  useEffect(() => {
    setLignes(null); setPhrases(null); setAuto(null);
    chargerIndex().then((ix) => { const x = ix.find((y) => y.id === id)!; setF(x); chargerTexte(x).then(setLignes); if (x.ph) chargerPhrases().then((p) => setPhrases(p[x.id] ?? null)); });
    return () => taire();
  }, [id]);
  // Traduction automatique de l'appli, faite tout de suite pour chaque ligne (sans Internet)
  useEffect(() => {
    if (!lignes) return;
    chargerDico().then((d) => { const a: Record<string, string> = {}; for (const l of lignes) a[l.l] = phraseAutomatique(l.m.map((m) => analyserMot(d, m.t))); setAuto(a); });
  }, [lignes]);
  const signes = useMemo(() => lignes ? lignes.slice(0, 60).map((l) => Array.from(l.m.map((m) => m.s).join("")).filter((c) => c !== "?")).filter((s) => s.length) : [], [lignes]);
  if (!f || !lignes) return <p className="note">Ouverture de la tablette…</p>;
  const verifiee = !!phrases;
  const trad = (l: Ligne) => phrases?.[l.l] ?? auto?.[l.l] ?? "…";
  const inconnus = lignes.reduce((a, l) => a + l.m.filter((m) => m.f === "?").length, 0);
  const total = lignes.reduce((a, l) => a + l.m.length, 0);
  const toutLeTexte = lignes.map(trad).join(" ");
  return (
    <>
      <h2 className="petit-titre">{f.t}</h2>
      <p className="sous">{[f.r && `roi ${f.r}`, f.ob, f.o, f.p].filter(Boolean).join(" · ")}</p>
      <div className="vue-double">
        <div className="cote-tablette">
          {signes.length > 0 && <TabletteArgile lignes={signes} graine={f.id.length + f.n} titre={f.t} />}
          <p className="sous">Reconstitution avec les vrais signes{lignes.length > 60 ? " (60 premières lignes)" : ""}.</p>
          {/^P\d+$/.test(f.id) && <button className="puce" onClick={() => window.open(`https://cdli.earth/${f.id}`, "_blank")}>Vraies photos ↗</button>}
        </div>
        <div className="cote-texte">
          <div className="onglets">{MODES.map(([m, lab]) => <button key={m} className={"onglet" + (mode === m ? " actif" : "")} onClick={() => changer({ lectureBiblio: m })}>{lab}</button>)}</div>
          {mode === "litteral" && (
            <div className="encart">
              <div className="etage-titre">{verifiee ? "Traduction vérifiée" : "Traduction automatique de l'appli"}</div>
              <p className="fr texte-trad">{toutLeTexte}</p>
              <button className="voix pierre" onClick={() => parler(toutLeTexte.replace(/\[[^\]]*\]/g, ""))}><img className="ic" src="img/boutons/bouton-voix.webp" alt="" />Écouter</button>
              {!verifiee && <p className="note">Faite par l'appli, sans Internet. Le mot à mot est exact ; la phrase est approximative.</p>}
            </div>
          )}
          {mode === "analyse" && (
            <div className="encart analyse">
              {f.g}{f.r ? ` du roi ${f.r}` : ""}{f.p ? `, ${f.p}` : ""}{f.o ? `, trouvé à ${f.o}` : ""}{f.ob ? ` (${f.ob})` : ""}{f.mu ? `. Musée : ${f.mu}` : ""}. {total} mots, dont {inconnus} abîmés ou inconnus, marqués « ? ».
            </div>
          )}
          {lignes.map((l, i) => (
            <button key={i} className={"ligne-biblio" + (choisie === l.l ? " choisie" : "")} onClick={() => { setChoisie(l.l); parler(mode === "signes" ? l.m.map((m) => m.t).join(" ") : trad(l)); }}>
              <span className="num">{l.l}</span>
              <span className="signes-ligne petit">{l.m.map((m) => m.s).join(" ")}</span>
              {mode === "signes" && <span className="translit">{l.m.map((m) => m.t).join(" ")}</span>}
              {(mode === "litteral" || mode === "analyse") && <span className={"petit-fr" + (verifiee ? "" : " auto-fr")}>{trad(l)}</span>}
              {mode === "mot" && <span className="mots">{l.m.map((m, k) => <span key={k} className={"mot" + (m.c ? " casse" : "")}><span className="lu">{m.t}</span><span className="sens">{m.f}</span></span>)}</span>}
            </button>
          ))}
        </div>
      </div>
      <p className="source">Texte : {f.src}, projet Oracc, licence libre CC0. Signes : liste Oracc (OSL). Mot à mot : dictionnaire sumérien de Pennsylvanie (ePSD2), traduit en français. Un mot abîmé ou de sens inconnu est marqué « ? ».{verifiee ? " Traduction vérifiée : littérale, sans interprétation ; « [sens incertain] » quand le sens n'est pas sûr." : " Traduction automatique : faite par l'appli, approximative."}</p>
    </>
  );
}
