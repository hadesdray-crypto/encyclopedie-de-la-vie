// Mode apprentissage : lire, écrire (tracer au doigt, coin par coin) et prononcer le sumérien.
import { useEffect, useMemo, useRef, useState } from "react";
import { GRAMMAIRE, LECONS, PHRASES, PRONONCIATION, SIGNES, type Signe } from "./data/apprendre";
import { parler, taire } from "./lib/voix";
import { son } from "./lib/sons";
import { changer, useReglages } from "./lib/reglages";
import { Diplome, Parcours } from "./Parcours";
import { Chrono, Memoire, Quotidien, Reponds } from "./Jeux";

const melange = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5);

export function Apprendre() {
  const [vue, setVue] = useState<"menu" | "parcours" | "diplome" | "quotidien" | "memoire" | "chrono" | "reponds" | "lecon" | "tracer" | "vocab" | "grammaire" | "phrases" | "quiz" | "son">("menu");
  const [lecon, setLecon] = useState(1);
  const r = useReglages();
  useEffect(() => () => taire(), []);
  if (vue === "menu") {
    const sus = r.signesSus ?? [];
    return (
      <div className="page">
        <p className="gros">Apprends à lire, écrire et prononcer le sumérien, la langue des tablettes.</p>
        <button className="large-bouton pierre bleu parcours-btn" onClick={() => setVue("parcours")}><span className="cu">𒁾𒊬</span><b>Le parcours du scribe</b><small>8 niveaux · {(r.parcours ?? []).length} leçon(s) faite(s) · du zéro jusqu'à lire, écrire et parler</small></button>
        <button className="large-bouton pierre quotidien-btn" onClick={() => setVue("quotidien")}><b>Parler tout de suite</b><small>Bonjour, au revoir, oui, non, merci, ton nom, pourquoi…</small></button>
        <h3>Jeux</h3>
        <div className="grille-apprendre">
          {[["memoire", "𒄑𒄑", "Mémoire", "Retrouve les paires"], ["chrono", "𒌓", "Chrono", "60 secondes, le plus de signes"], ["reponds", "𒅗", "Réponds", "Une petite conversation"]].map(([v, c, t, s2]) => (
            <button key={v} className="tuile pierre" onClick={() => setVue(v as typeof vue)}><span className="emo">{c}</span><b>{t}</b><small>{s2}</small></button>
          ))}
        </div>
        <h3>Entraînement libre</h3>
        <p className="note">{sus.length} / {SIGNES.length} signes de base maîtrisés.</p>
        <div className="grille-apprendre">
          {[["lecon", "𒀭", "Les signes", "Leçons pas à pas"], ["tracer", "𒁹", "Écrire", "Trace les signes au doigt"], ["vocab", "𒅗", "Mots", "Cartes à retourner"],
            ["grammaire", "𒁾", "Grammaire", "Comment on fait une phrase"], ["phrases", "𒈗", "Phrases", "Vraies formules des rois"], ["quiz", "𒍣", "Défi", "Teste ce que tu sais"], ["son", "𒌓", "Prononcer", "Comment ça se dit"]].map(([v, c, t, s]) => (
            <button key={v} className="tuile pierre" onClick={() => setVue(v as typeof vue)}><span className="cu">{c}</span><b>{t}</b><small>{s}</small></button>
          ))}
        </div>
        <p className="source">Prononciation reconstituée par les chercheurs : personne n'a entendu le sumérien depuis environ 4 000 ans. Signes : liste Oracc ; sens : dictionnaire sumérien de Pennsylvanie.</p>
      </div>
    );
  }
  const retourMenu = <button className="puce" onClick={() => { taire(); setVue("menu"); }}>‹ Apprendre</button>;
  if (vue === "quotidien") return <div className="page">{retourMenu}<Quotidien /></div>;
  if (vue === "memoire") return <div className="page">{retourMenu}<Memoire /></div>;
  if (vue === "chrono") return <div className="page">{retourMenu}<Chrono /></div>;
  if (vue === "reponds") return <div className="page">{retourMenu}<Reponds /></div>;
  if (vue === "parcours") return <div className="page">{retourMenu}<Parcours onDiplome={() => setVue("diplome")} /></div>;
  if (vue === "diplome") return <div className="page">{retourMenu}<Diplome /></div>;
  if (vue === "lecon") return <div className="page">{retourMenu}<Lecon n={lecon} setN={setLecon} /></div>;
  if (vue === "tracer") return <div className="page">{retourMenu}<Tracer /></div>;
  if (vue === "vocab") return <div className="page">{retourMenu}<Cartes /></div>;
  if (vue === "grammaire") return <div className="page">{retourMenu}<h2>Grammaire</h2>{GRAMMAIRE.map((g) => <div key={g.titre} className="point pierre-fond"><b>{g.titre}</b><p>{g.texte}</p></div>)}</div>;
  if (vue === "phrases") return <div className="page">{retourMenu}<Phrases /></div>;
  if (vue === "son") return (
    <div className="page">{retourMenu}
      <h2>Prononcer</h2>
      <table className="infos"><tbody>{PRONONCIATION.map(([a, b]) => <tr key={a}><th>{a}</th><td>{b}</td></tr>)}</tbody></table>
      <h3>Écoute</h3>
      <div className="liste">{SIGNES.slice(0, 16).map((s) => <button key={s.nom} className="item pierre ligne-son" onClick={() => parler(s.dit.split(",")[0])}><span className="cu petit">{s.c}</span><b>{s.lu}</b><span>{s.sens}</span></button>)}</div>
    </div>
  );
  return <div className="page">{retourMenu}<Quiz /></div>;
}

function FicheSigne({ s }: { s: Signe }) {
  return (
    <div className="fiche-signe pierre-fond">
      <div className="cu geant">{s.c}</div>
      <div><b className="lu">{s.lu}</b><small> · signe {s.nom}</small><p>{s.sens}</p>
        <button className="voix pierre" onClick={() => parler(s.dit.split(",")[0])}><img className="ic" src="img/boutons/bouton-voix.webp" alt="" />Écouter</button></div>
    </div>
  );
}

function Lecon({ n, setN }: { n: number; setN: (n: number) => void }) {
  const l = LECONS.find((x) => x.n === n)!;
  const signes = SIGNES.filter((s) => s.lecon === n);
  const r = useReglages();
  return (
    <>
      <div className="ligne-boutons petits">{LECONS.map((x) => <button key={x.n} className={"puce" + (x.n === n ? " actif" : "")} onClick={() => setN(x.n)}>Leçon {x.n}</button>)}</div>
      <h2>{l.titre}</h2>
      <p className="gros">{l.texte}</p>
      {signes.map((s) => <FicheSigne key={s.nom} s={s} />)}
      <button className="large-bouton pierre bleu" onClick={() => { changer({ signesSus: Array.from(new Set([...(r.signesSus ?? []), ...signes.map((s) => s.nom)])) }); if (n < LECONS.length) setN(n + 1); }}>
        {n < LECONS.length ? "J'ai appris ces signes › leçon suivante" : "J'ai appris ces signes"}
      </button>
    </>
  );
}

// Tracer : on appuie là où commence le coin (la tête du clou), on glisse dans le sens du trait.
function Tracer() {
  const [i, setI] = useState(0);
  const s = SIGNES[i % SIGNES.length];
  const cv = useRef<HTMLCanvasElement>(null);
  const traits = useRef<number[][]>([]);
  const encours = useRef<number[] | null>(null);
  const [guide, setGuide] = useState(true);
  const dessiner = () => {
    const c = cv.current; if (!c) return;
    const x = c.getContext("2d")!;
    x.clearRect(0, 0, c.width, c.height);
    x.fillStyle = "#C9A57A"; x.fillRect(0, 0, c.width, c.height);
    if (guide) { x.font = `${c.width * 0.62}px Cuneiform, 'Noto Sans Cuneiform', serif`; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "rgba(90,55,25,.22)"; x.fillText(s.c, c.width / 2, c.height / 2); }
    const tous = encours.current ? [...traits.current, encours.current] : traits.current;
    for (const [x1, y1, x2, y2] of tous) coin(x, x1, y1, x2, y2);
  };
  useEffect(() => { traits.current = []; dessiner(); }, [i, guide]);
  const pos = (e: React.PointerEvent) => { const b = cv.current!.getBoundingClientRect(); const k = cv.current!.width / b.width; return [(e.clientX - b.left) * k, (e.clientY - b.top) * k]; };
  return (
    <>
      <h2>Écrire : {s.lu}</h2>
      <p className="note">Pose le doigt là où commence le clou (la tête du coin), puis glisse dans le sens du trait. Le stylet du scribe était un roseau taillé.</p>
      <canvas ref={cv} width={600} height={600} className="tracer"
        onPointerDown={(e) => { (e.target as HTMLElement).setPointerCapture(e.pointerId); const [a, b] = pos(e); encours.current = [a, b, a, b]; }}
        onPointerMove={(e) => { if (!encours.current) return; const [a, b] = pos(e); encours.current = [encours.current[0], encours.current[1], a, b]; dessiner(); }}
        onPointerUp={() => { if (encours.current) { const [a, b, c, d] = encours.current; if (Math.hypot(c - a, d - b) > 12) { traits.current.push(encours.current); son("clic"); } encours.current = null; dessiner(); } }} />
      <p><b>{s.c}</b> — {s.sens}</p>
      <div className="ligne-boutons">
        <button className="pierre" onClick={() => { traits.current.pop(); dessiner(); }}>↶ Annuler</button>
        <button className="pierre" onClick={() => { traits.current = []; dessiner(); }}>Effacer</button>
        <button className="pierre" onClick={() => setGuide(!guide)}>{guide ? "Cacher le modèle" : "Montrer le modèle"}</button>
        <button className="pierre bleu-btn" onClick={() => setI(i + 1)}>Signe suivant ›</button>
      </div>
    </>
  );
}
// Un coin imprimé : tête triangulaire au départ, trait qui s'affine jusqu'au bout.
function coin(x: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number) {
  const L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return;
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux;
  const tete = Math.min(34, 10 + L * 0.25), larg = tete * 0.9;
  const forme = () => {
    x.beginPath();
    x.moveTo(x1 + nx * larg, y1 + ny * larg);
    x.lineTo(x1 + ux * tete + nx * 3, y1 + uy * tete + ny * 3);
    x.lineTo(x2 + nx * 1.5, y2 + ny * 1.5);
    x.lineTo(x2 - nx * 1.5, y2 - ny * 1.5);
    x.lineTo(x1 + ux * tete - nx * 3, y1 + uy * tete - ny * 3);
    x.lineTo(x1 - nx * larg, y1 - ny * larg);
    x.closePath();
  };
  x.save(); x.translate(-2, -2); forme(); x.fillStyle = "rgba(255,235,200,.5)"; x.fill(); x.restore();
  forme(); x.fillStyle = "#5A3A1C"; x.fill();
  x.save(); x.translate(2, 2); forme(); x.restore();
  x.beginPath(); x.moveTo(x1 - nx * larg, y1 - ny * larg); x.lineTo(x1 + ux * tete, y1 + uy * tete); x.lineTo(x2, y2);
  x.strokeStyle = "rgba(230,200,150,.55)"; x.lineWidth = 2; x.stroke();
}

function Cartes() {
  const [paquet] = useState(() => melange(SIGNES));
  const [i, setI] = useState(0);
  const [vu, setVu] = useState(false);
  const r = useReglages();
  const s = paquet[i % paquet.length];
  const su = (r.signesSus ?? []).includes(s.nom);
  return (
    <>
      <h2>Mots</h2>
      <button className={"carte-retourne pierre-fond" + (vu ? " vue" : "")} onClick={() => { setVu(!vu); if (!vu) parler(s.dit.split(",")[0]); }}>
        {!vu ? <span className="cu geant">{s.c}</span> : <span><span className="cu">{s.c}</span><b className="lu">{s.lu}</b><br />{s.sens}<br /><small>se dit : {s.dit}</small></span>}
      </button>
      <p className="note">Touche la carte pour la retourner. {i % paquet.length + 1} / {paquet.length}</p>
      <div className="ligne-boutons">
        <button className="pierre" onClick={() => { setI(i + 1); setVu(false); }}>Je ne savais pas</button>
        <button className="pierre bleu-btn" onClick={() => { if (!su) changer({ signesSus: [...(r.signesSus ?? []), s.nom] }); setI(i + 1); setVu(false); }}>Je savais</button>
      </div>
    </>
  );
}

function Phrases() {
  return (
    <>
      <h2>Phrases</h2>
      <p className="note">De vraies formules écrites par les scribes. Touche pour écouter.</p>
      {PHRASES.map((p) => (
        <button key={p.su} className="phrase pierre-fond" onClick={() => parler(p.dit)}>
          <span className="cu">{p.signes}</span><b className="lu">{p.su}</b><span className="mot-a-mot">{p.mot}</span><span className="fr-ph">{p.fr}</span><small>{p.source}</small>
        </button>
      ))}
    </>
  );
}

function Quiz() {
  const questions = useMemo(() => melange(SIGNES).slice(0, 10).map((s) => {
    const sensInverse = Math.random() < 0.5;
    const faux = melange(SIGNES.filter((x) => x.nom !== s.nom)).slice(0, 3);
    return { s, sensInverse, choix: melange([s, ...faux]) };
  }), []);
  const [n, setN] = useState(0), [rep, setRep] = useState<string | null>(null), [score, setScore] = useState(0);
  if (n >= questions.length) return <div className="centre-txt"><h2>{score} / {questions.length}</h2><p className="gros">{score >= 8 ? "Tu lis comme un scribe !" : "Continue avec les leçons et les cartes."}</p></div>;
  const q = questions[n];
  return (
    <>
      <p className="sous">Question {n + 1} / {questions.length} · Score {score}</p>
      {q.sensInverse ? <h2>Quel signe veut dire « {q.s.sens.split(";")[0]} » ?</h2> : <><h2>Que veut dire ce signe ?</h2><div className="cu geant centre-txt">{q.s.c}</div></>}
      <div className={q.sensInverse ? "grille-signes" : "liste"}>
        {q.choix.map((c) => (
          <button key={c.nom} disabled={rep !== null} className={"item pierre" + (rep !== null && c.nom === q.s.nom ? " bon" : rep === c.nom ? " faux" : "")}
            onClick={() => { setRep(c.nom); if (c.nom === q.s.nom) { son("bon"); setScore(score + 1); } else son("faux"); }}>
            {q.sensInverse ? <span className="cu">{c.c}</span> : c.sens}
          </button>
        ))}
      </div>
      {rep && <button className="large-bouton pierre bleu" onClick={() => { setN(n + 1); setRep(null); }}>Suivant ›</button>}
    </>
  );
}
