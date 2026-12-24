// La bibliothèque : toutes les tablettes réutilisables (licence libre CC0) avec leurs signes et le mot à mot français.
import { useEffect, useMemo, useState } from "react";
import { TabletteArgile } from "./Argile";
import { parler, taire } from "./lib/voix";
import { changer, useReglages } from "./lib/reglages";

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

const MODES = [["signes", "Signes"], ["mot", "Mot à mot"], ["litteral", "Littéral"], ["analyse", "Analyse"]] as const;
export function TabletteBiblio({ id }: { id: string }) {
  const r = useReglages();
  const mode = (r.lecture as (typeof MODES)[number][0]) || "mot";
  const [f, setF] = useState<Fiche | null>(null);
  const [lignes, setLignes] = useState<Ligne[] | null>(null);
  const [voir, setVoir] = useState(true);
  const [phrases, setPhrases] = useState<Record<string, string> | null>(null);
  useEffect(() => { chargerIndex().then((ix) => { const x = ix.find((y) => y.id === id)!; setF(x); chargerTexte(x).then(setLignes); if (x.ph) chargerPhrases().then((p) => setPhrases(p[x.id] ?? null)); }); return () => taire(); }, [id]);
  const signes = useMemo(() => lignes ? lignes.slice(0, 60).map((l) => Array.from(l.m.map((m) => m.s).join("")).filter((c) => c !== "?")).filter((s) => s.length) : [], [lignes]);
  if (!f || !lignes) return <p className="note">Ouverture de la tablette…</p>;
  const inconnus = lignes.reduce((a, l) => a + l.m.filter((m) => m.f === "?").length, 0);
  const total = lignes.reduce((a, l) => a + l.m.length, 0);
  return (
    <>
      <h2 className="petit-titre">{f.t}</h2>
      <table className="infos"><tbody>
        {f.r && <tr><th>Roi</th><td>{f.r}</td></tr>}
        {f.p && <tr><th>Époque</th><td>{f.p}</td></tr>}
        {f.o && <tr><th>Trouvé à</th><td>{f.o}</td></tr>}
        {f.ob && <tr><th>Objet</th><td>{f.ob}</td></tr>}
        {f.mu && <tr><th>Musée</th><td>{f.mu}</td></tr>}
        <tr><th>Genre</th><td>{f.g}</td></tr>
      </tbody></table>
      <div className="ligne-boutons">
        <button className={"puce grande-puce" + (voir ? " actif" : "")} onClick={() => setVoir(true)}>Tablette reconstituée</button>
        {/^P\d+$/.test(f.id) && <button className="puce grande-puce" onClick={() => window.open(`https://cdli.earth/${f.id}`, "_blank")}>Vraies photos (site CDLI) ↗</button>}
      </div>
      {voir && signes.length > 0 && <><TabletteArgile lignes={signes} graine={f.id.length + f.n} titre={f.t} /><p className="sous">Reconstitution : les vrais signes de ce texte{lignes.length > 60 ? " (60 premières lignes)" : ""}, imprimés dans une argile dessinée.</p></>}
      <div className="ligne-boutons modes">{MODES.map(([m, lab]) => <button key={m} className={"puce grande-puce" + (mode === m ? " actif" : "")} onClick={() => changer({ lecture: m })}>{lab}</button>)}</div>
      {mode === "litteral" && !phrases && <p className="note">La phrase française de ce texte arrive dans une prochaine mise à jour. Le mot à mot ci-dessous est déjà exact, mot par mot, dans l'ordre sumérien.</p>}
      {mode === "litteral" && phrases && <div className="texte-entier pierre-fond"><div className="etage-titre">Tout le texte</div><p className="fr">{lignes.map((l) => phrases[l.l] ?? "").join(" ")}</p><button className="voix pierre" onClick={() => parler(lignes.map((l) => (phrases[l.l] ?? "").replace(/\[[^\]]*\]/g, "")).join(" "))}>🔊 Écouter</button></div>}
      {mode === "analyse" && <div className="analyse">{f.g}{f.r ? ` du roi ${f.r}` : ""}{f.p ? `, ${f.p}` : ""}{f.o ? `, trouvé à ${f.o}` : ""}{f.ob ? ` (${f.ob})` : ""}. {total} mots, dont {inconnus} sans sens connu (abîmés ou rares), marqués « ? ».</div>}
      {lignes.map((l, i) => (
        <div key={i} className="ligne-biblio pierre-fond">
          <div className="etage-titre">Ligne {l.l}</div>
          <div className="signes-ligne petit">{l.m.map((m) => m.s).join(" ")}</div>
          {mode === "signes" && <p className="translit">{l.m.map((m) => m.t).join(" ")}</p>}
          {(mode === "litteral" || mode === "analyse") && phrases?.[l.l] && <p className="fr petit-fr">{phrases[l.l]}</p>}
          {(mode === "mot" || mode === "litteral" || mode === "analyse") && (
            <div className="mots">{l.m.map((m, k) => <div key={k} className={"mot" + (m.c ? " casse" : "")}><div className="lu">{m.t}</div><div className="sens">{m.f}</div></div>)}</div>
          )}
          <button className="voix-mini" onClick={() => parler(l.m.map((m) => (m.f === "?" ? "inconnu" : m.f)).join(", "))} aria-label="Écouter le mot à mot">🔊</button>
        </div>
      ))}
      <p className="source">Texte : {f.src}, projet Oracc, licence libre CC0. Signes : liste Oracc (OSL). Mot à mot : dictionnaire sumérien de Pennsylvanie (ePSD2), traduit en français. Un mot abîmé ou de sens inconnu est marqué « ? ».{phrases ? " Phrases : traduction littérale faite depuis le sumérien et son mot à mot, sans interprétation ; « [sens incertain] » quand le sens n'est pas sûr." : ""}</p>
    </>
  );
}
