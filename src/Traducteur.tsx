// Écran « Traducteur » : sumérien → français et français → sumérien, sans Internet.
import { useEffect, useState } from "react";
import { chargerDico, cuneiformeDe, traduireTexte, versSumerien, type Analyse } from "./lib/traducteur";
import { SIGNES } from "./data/apprendre";
import { parler } from "./lib/voix";

export function Traducteur() {
  const [sens, setSens] = useState<"su" | "fr">("su");
  const [texte, setTexte] = useState("lugal-e e2-a-ni mu-na-du3");
  const [res, setRes] = useState<{ mots: Analyse[]; phrase: string } | null>(null);
  const [fr, setFr] = useState("Le roi a construit le temple.");
  const [resFr, setResFr] = useState<Awaited<ReturnType<typeof versSumerien>> | null>(null);
  const [cu, setCu] = useState<Record<string, string>>({});
  const [pret, setPret] = useState(false);
  useEffect(() => { chargerDico().then(() => setPret(true)); }, []);
  const traduire = async () => {
    if (sens === "su") { const r = await traduireTexte(texte); setRes(r); }
    else {
      const r = await versSumerien(fr); setResFr(r);
      const d = await chargerDico(); const m: Record<string, string> = {};
      r.mots.forEach((x) => x.propositions.forEach((p) => { m[p.forme] = cuneiformeDe(d, p.forme); }));
      setCu(m);
    }
  };
  useEffect(() => { if (pret) traduire(); }, [pret, sens]);
  return (
    <div className="page">
      <div className="ligne-boutons">
        <button className={"puce grande-puce" + (sens === "su" ? " actif" : "")} onClick={() => setSens("su")}>Sumérien → français</button>
        <button className={"puce grande-puce" + (sens === "fr" ? " actif" : "")} onClick={() => setSens("fr")}>Français → sumérien</button>
      </div>
      {!pret && <p className="note">Ouverture du dictionnaire…</p>}
      {sens === "su" ? (
        <>
          <p className="note">Écris en lettres (ex. lugal-e e2 mu-du3 : chiffres, j ou ĝ pour ŋ, sz pour š) ou touche les signes. Un espace entre les mots.</p>
          <textarea className="champ-saisie zone-texte" value={texte} onChange={(e) => setTexte(e.target.value)} rows={3} />
          <details className="clavier-repli"><summary>Clavier de signes</summary>
            <div className="clavier">{SIGNES.map((s) => <button key={s.nom} className="pierre touche" onClick={() => setTexte(texte + s.c)}><span className="cu">{s.c}</span><small>{s.lu.split(" ")[0]}</small></button>)}
              <button className="pierre touche" onClick={() => setTexte(texte + " ")}>espace</button><button className="pierre touche" onClick={() => setTexte(Array.from(texte).slice(0, -1).join(""))}>⌫</button></div>
          </details>
          <button className="large-bouton pierre bleu" onClick={traduire}>Traduire</button>
          {res && <>
            <div className="texte-entier pierre-fond"><div className="etage-titre">Phrase automatique (approximative)</div><p className="fr">{res.phrase || "—"}</p>
              <button className="voix pierre" onClick={() => parler(res.phrase)}><img className="ic" src="img/boutons/bouton-voix.webp" alt="" />Écouter</button></div>
            <div className="etage-titre">Mot à mot</div>
            {res.mots.map((m, i) => (
              <div key={i} className="point pierre-fond">
                <span className={"etat " + (m.sur ? "prouvé" : m.sens === "?" ? "débat" : "hypothèse")}>{m.sur ? "Vu sur les tablettes" : m.sens === "?" ? "Inconnu" : "Deviné"}</span>
                <b className="lu">{m.forme}</b> → <b>{m.sens}</b>
                {m.racine && <small> (racine {m.racine}{m.nature ? ", " + nature(m.nature) : ""})</small>}
                {m.notes.length > 0 && <ul>{m.notes.map((n) => <li key={n}>{n}</li>)}</ul>}
              </div>
            ))}
          </>}
        </>
      ) : (
        <>
          <p className="note">Écris une phrase simple en français. Chaque mot est cherché parmi les mots écrits sur les tablettes ; en sumérien, le verbe se met à la fin.</p>
          <textarea className="champ-saisie zone-texte" value={fr} onChange={(e) => setFr(e.target.value)} rows={3} />
          <button className="large-bouton pierre bleu" onClick={traduire}>Traduire</button>
          {resFr && <>
            <div className="texte-entier pierre-fond"><div className="etage-titre">Proposition en sumérien (approximative)</div>
              <p className="cu grand-cu">{resFr.phrase.split(" ").map((f) => (f.startsWith("mu-") ? "𒈬" : "") + (cu[f.replace(/^mu-/, "").replace(/-e$/, "")] ?? "") + (f.endsWith("-e") ? "𒂊" : "")).join(" ")}</p>
              <p className="fr">{resFr.phrase || "—"}</p></div>
            {resFr.mots.map((m) => (
              <div key={m.francais} className="point pierre-fond"><b>{m.francais}</b>
                {m.propositions.length ? <ul>{m.propositions.map((p) => <li key={p.forme}><span className="cu">{cu[p.forme]}</span> <b className="lu">{p.forme}</b> — {p.sens}</li>)}</ul> : <p className="note">Pas trouvé dans les mots des tablettes.</p>}
              </div>
            ))}
          </>}
        </>
      )}
      <p className="source">Traduction faite par l'appli, sans Internet. Dictionnaire : les 18 311 formes écrites sur les tablettes de la bibliothèque (Oracc, licence libre CC0), sens traduits en français. « Vu sur les tablettes » = exact ; « Deviné » = racine reconnue et grammaire appliquée ; la phrase automatique est approximative.</p>
    </div>
  );
}
const nature = (n: string) => ({ N: "nom", "V/t": "verbe", "V/i": "verbe", AJ: "adjectif", AV: "adverbe", NU: "nombre", DN: "dieu", RN: "roi", PN: "personne", GN: "lieu", SN: "ville", TN: "temple" } as Record<string, string>)[n] ?? n;
