// Jeux pour apprendre : Mémoire (paires signe / sens), Chrono (60 secondes), Réponds en sumérien, et les phrases du quotidien.
import { useEffect, useMemo, useState } from "react";
import { SIGNES } from "./data/apprendre";
import PARCOURS from "./data/parcours.json";
import { parler } from "./lib/voix";
import { son } from "./lib/sons";
import { changer, useReglages } from "./lib/reglages";

type G = { l: string; c: string };
const melange = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const QUOTIDIEN = (PARCOURS as unknown as { niveau: number; lecons: { vocabulaire: { su: string; fr: string; dit: string; g: G[][] }[]; exemples: { su: string; source: string }[] }[] }[])
  .find((n) => n.niveau === 0)?.lecons[0];
const cu = (g: G[][]) => g.map((w) => w.map((s) => s.c).join("")).join(" ");

export function Quotidien() {
  const src = (su: string) => QUOTIDIEN?.exemples.find((e) => e.su === su)?.source;
  return (
    <>
      <h2>Phrases du quotidien</h2>
      <p className="note">Touche une phrase pour l'écouter. « Attestée » = écrite par un scribe ; « composée » = faite avec de vrais mots, selon la grammaire.</p>
      <p className="note">Pour dire ton nom : <b>mu-ŋu10 … -am3</b> (« mon nom, c'est … »).</p>
      {QUOTIDIEN?.vocabulaire.map((v) => (
        <button key={v.su} className="phrase pierre-fond" onClick={() => parler(v.dit)}>
          <span className="cu">{cu(v.g)}</span><b className="lu">{v.su}</b><span className="fr-ph">{v.fr}</span>
          <small>se dit : {v.dit}{src(v.su) ? ` · ${src(v.su) === "attesté" ? "attestée" : "composée"}` : ""}</small>
        </button>
      ))}
    </>
  );
}

export function Memoire() {
  const r = useReglages();
  const [partie, setPartie] = useState(0);
  const cartes = useMemo(() => {
    const choix = melange(SIGNES).slice(0, 6);
    return melange(choix.flatMap((s) => [{ k: s.nom, face: s.c, cu: true }, { k: s.nom, face: s.sens.split(";")[0], cu: false }]));
  }, [partie]);
  const [ouvertes, setOuvertes] = useState<number[]>([]);
  const [trouvees, setTrouvees] = useState<string[]>([]);
  const [coups, setCoups] = useState(0);
  useEffect(() => { setOuvertes([]); setTrouvees([]); setCoups(0); }, [partie]);
  const fini = trouvees.length === 6;
  useEffect(() => { if (fini && (r.recordMemoire ?? 99) > coups) changer({ recordMemoire: coups }); }, [fini]);
  const toucher = (i: number) => {
    if (ouvertes.length === 2 || ouvertes.includes(i) || trouvees.includes(cartes[i].k)) return;
    const o = [...ouvertes, i];
    setOuvertes(o);
    if (o.length === 2) {
      setCoups((c) => c + 1);
      if (cartes[o[0]].k === cartes[o[1]].k && o[0] !== o[1]) { son("bon"); setTrouvees((t) => [...t, cartes[i].k]); setOuvertes([]); }
      else window.setTimeout(() => setOuvertes([]), 900);
    }
  };
  return (
    <>
      <h2>Mémoire</h2>
      <p className="note">Retrouve chaque signe et son sens. Coups : {coups}{r.recordMemoire ? ` · record : ${r.recordMemoire}` : ""}</p>
      <div className="memoire">
        {cartes.map((c, i) => {
          const vue = ouvertes.includes(i) || trouvees.includes(c.k);
          return <button key={i} className={"carte-mem pierre" + (vue ? " vue" : "") + (trouvees.includes(c.k) ? " trouvee" : "")} onClick={() => toucher(i)}>
            {vue ? <span className={c.cu ? "cu" : "sens-mem"}>{c.face}</span> : <span className="dos">𒁾</span>}
          </button>;
        })}
      </div>
      {fini && <><p className="gros centre-txt">Bravo, en {coups} coups !</p><button className="large-bouton pierre bleu" onClick={() => setPartie(partie + 1)}>Rejouer</button></>}
    </>
  );
}

export function Chrono() {
  const r = useReglages();
  const [fin, setFin] = useState(0);
  const [restant, setRestant] = useState(60);
  const [score, setScore] = useState(0);
  const [q, setQ] = useState(() => tirage());
  const [flash, setFlash] = useState("");
  function tirage() { const s = melange(SIGNES)[0]; return { s, choix: melange([s, ...melange(SIGNES.filter((x) => x.nom !== s.nom)).slice(0, 3)]) }; }
  useEffect(() => {
    if (!fin) return;
    const t = window.setInterval(() => {
      const reste = Math.max(0, Math.round((fin - Date.now()) / 1000));
      setRestant(reste);
      if (reste === 0) { window.clearInterval(t); setFin(0); }
    }, 250);
    return () => window.clearInterval(t);
  }, [fin]);
  useEffect(() => { if (!fin && restant === 0 && score > (r.recordChrono ?? 0)) changer({ recordChrono: score }); }, [fin, restant]);
  if (!fin) return (
    <div className="centre-txt">
      <h2>Chrono 60 secondes</h2>
      <p className="gros">Un signe apparaît : touche son sens, le plus vite possible.</p>
      {restant === 0 && <p className="gros">Score : {score}</p>}
      <p className="note">Record : {r.recordChrono ?? 0}</p>
      <button className="large-bouton pierre bleu" onClick={() => { setScore(0); setRestant(60); setQ(tirage()); setFin(Date.now() + 60000); }}>{restant === 0 ? "Rejouer" : "Partez !"}</button>
    </div>
  );
  return (
    <>
      <div className="ligne-boutons"><b className="gros">⏳ {restant} s</b><b className="gros">Score {score}</b></div>
      <div className={"cu geant centre-txt " + flash}>{q.s.c}</div>
      <div className="liste">{q.choix.map((c) => <button key={c.nom} className="item pierre" onClick={() => {
        if (c.nom === q.s.nom) { son("bon"); setScore(score + 1); setFlash("ok"); } else { son("faux"); setFlash("ko"); }
        window.setTimeout(() => setFlash(""), 250); setQ(tirage());
      }}>{c.sens.split(";")[0]}</button>)}</div>
    </>
  );
}

// Réponds en sumérien : une phrase est dite, choisis la bonne réponse.
const DIALOGUES = [
  { dit: "silim-ma", fr: "Bonjour !", bonne: "silim-ma", faux: ["a-na-aš", "nu"] },
  { dit: "mu-zu a-na-am3", fr: "Comment t'appelles-tu ?", bonne: "mu-ŋu10 …-am3", faux: ["ŋa2-nu", "kaš ninda"] },
  { dit: "a-ba-me-en", fr: "Qui es-tu ?", bonne: "dub-sar-me-en (je suis scribe)", faux: ["tuš-a", "silim-ma ŋen-na"] },
  { dit: "me-še3 i3-du-un", fr: "Où vas-tu ?", bonne: "e2-še3 i3-du-un (je vais à la maison)", faux: ["he2-am3", "a-na-am3"] },
  { dit: "a-na-aš i3-ak-e-en", fr: "Pourquoi fais-tu ça ?", bonne: "ŋa2-e nu-zu (je ne sais pas)", faux: ["silim-ma", "ŋa2-nu"] },
  { dit: "ŋa2-nu", fr: "Viens !", bonne: "he2-am3 (oui)", faux: ["mu-zu a-na-am3", "a-ba-me-en"] },
  { dit: "silim-ma ŋen-na", fr: "Au revoir !", bonne: "silim-ma ḫe2-me-en (porte-toi bien)", faux: ["a-na-aš", "tuš-a"] },
];
const DIT: Record<string, string> = { "silim-ma": "silimma", "mu-zu a-na-am3": "mouzou anaam", "a-ba-me-en": "abamène", "me-še3 i3-du-un": "méché idoune", "a-na-aš i3-ak-e-en": "anach iakéène", "ŋa2-nu": "nganou", "silim-ma ŋen-na": "silimma nguénna" };
export function Reponds() {
  const liste = useMemo(() => melange(DIALOGUES), []);
  const [n, setN] = useState(0), [rep, setRep] = useState<string | null>(null), [score, setScore] = useState(0);
  const d = liste[n];
  const choix = useMemo(() => d ? melange([d.bonne, ...d.faux]) : [], [n]);
  useEffect(() => { if (d) parler(DIT[d.dit]); }, [n]);
  if (!d) return <div className="centre-txt"><h2>{score} / {liste.length}</h2><p className="gros">Tu sais déjà tenir une petite conversation !</p></div>;
  return (
    <>
      <h2>Réponds en sumérien</h2>
      <div className="phrase pierre-fond"><b className="lu">« {d.dit} »</b><span className="fr-ph">{rep ? d.fr : "…"}</span><button className="pierre" onClick={() => parler(DIT[d.dit])}><img className="ic" src="img/boutons/bouton-voix.webp" alt="" />Réécouter</button></div>
      <div className="liste">{choix.map((c) => <button key={c} disabled={!!rep} className={"item pierre" + (rep && c === d.bonne ? " bon" : rep === c ? " faux" : "")} onClick={() => { setRep(c); if (c === d.bonne) { son("bon"); setScore(score + 1); } else son("faux"); }}>{c}</button>)}</div>
      {rep && <button className="large-bouton pierre bleu" onClick={() => { setN(n + 1); setRep(null); }}>Suivant ›</button>}
    </>
  );
}
