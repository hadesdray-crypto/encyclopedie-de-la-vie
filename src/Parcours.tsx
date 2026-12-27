// Le parcours du scribe : 8 niveaux, du zéro à la lecture de vrais textes. Chaque leçon : explication, signes,
// mots, exemples, puis exercices (choisir, remettre dans l'ordre, écrire en cunéiforme, écouter et répéter).
import { useMemo, useState } from "react";
import PARCOURS from "./data/parcours.json";
import { parler } from "./lib/voix";
import { son } from "./lib/sons";
import { changer, useReglages } from "./lib/reglages";

type G = { l: string; c: string; n: string; det?: number };
type Ex =
  | { type: "choix"; q: string; choix: string[]; bonne: number }
  | { type: "ordre"; fr: string; morceaux: string[]; g: G[][] }
  | { type: "ecrire"; fr: string; su: string; g: G[][] }
  | { type: "ecouter"; su: string; dit: string; fr: string; g: G[][] };
type Lecon = {
  id: string; titre: string; explication: string[];
  signes: { lu: string; sens: string; g: G[] }[];
  vocabulaire: { su: string; fr: string; dit: string; g: G[][] }[];
  exemples: { su: string; mot: string[]; fr: string; dit: string; source: string; g: G[][] }[];
  exercices: Ex[];
};
type Niveau = { niveau: number; titre: string; lecons: Lecon[] };
const NIVEAUX = PARCOURS as unknown as Niveau[];
const TOUTES = NIVEAUX.flatMap((n) => n.lecons);
const cu = (g: G[][]) => g.map((w) => w.map((s) => s.c).join("")).join(" ");
const melange = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const dire = (s: string) => s.replace(/[₀-₉0-9{}]/g, "").replace(/š/g, "ch").replace(/ŋ/g, "ng").replace(/ḫ/g, "kh").replace(/u/g, "ou").replace(/-/g, "");

export function Parcours({ onDiplome }: { onDiplome: () => void }) {
  const r = useReglages();
  const faites = r.parcours ?? [];
  const [lecon, setLecon] = useState<Lecon | null>(null);
  if (lecon) return <LeconVue l={lecon} fin={() => {
    if (!faites.includes(lecon.id)) changer({ parcours: [...faites, lecon.id] });
    const i = TOUTES.findIndex((x) => x.id === lecon.id);
    setLecon(null);
    if (i === TOUTES.length - 1) onDiplome();
  }} quitter={() => setLecon(null)} />;
  const prochaine = TOUTES.find((l) => !faites.includes(l.id));
  return (
    <>
      <h2>Le parcours du scribe</h2>
      <div className="jauge"><div style={{ width: `${(faites.length / Math.max(1, TOUTES.length)) * 100}%` }} /></div>
      <p className="note">{faites.length} / {TOUTES.length} leçons terminées. À la fin : examen et diplôme de scribe (dub-sar).</p>
      {prochaine && <button className="large-bouton pierre bleu" onClick={() => setLecon(prochaine)}>Continuer : {prochaine.titre} ›</button>}
      {faites.length === TOUTES.length && TOUTES.length > 0 && <button className="large-bouton pierre" onClick={onDiplome}>Voir mon diplôme de scribe ›</button>}
      {NIVEAUX.map((n) => (
        <div key={n.niveau} className="niveau pierre-fond">
          <b>Niveau {n.niveau} · {n.titre}</b>
          <div className="liste">
            {n.lecons.map((l, i) => {
              const ok = faites.includes(l.id);
              const ouverte = ok || l.id === prochaine?.id || (i === 0 && n.niveau === 1) || faites.includes(TOUTES[TOUTES.findIndex((x) => x.id === l.id) - 1]?.id ?? "");
              return <button key={l.id} disabled={!ouverte} className={"item pierre" + (ok ? " fait" : "")} onClick={() => setLecon(l)}>{ok ? "Réussie · " : ouverte ? "" : "Fermée · "}{l.id} · {l.titre}</button>;
            })}
          </div>
        </div>
      ))}
    </>
  );
}

function Gl({ g, grand }: { g: G[][]; grand?: boolean }) {
  return <span className={grand ? "cu grand-cu" : "cu"}>{cu(g)}</span>;
}

function LeconVue({ l, fin, quitter }: { l: Lecon; fin: () => void; quitter: () => void }) {
  const etapes = ["cours", "signes", "mots", "exemples", ...l.exercices.map((_, i) => "q" + i), "fin"];
  const [e, setE] = useState(0);
  const [score, setScore] = useState(0);
  const etape = etapes[e];
  const suivant = () => setE(Math.min(etapes.length - 1, e + 1));
  return (
    <div className="lecon">
      <div className="ligne-boutons"><button className="puce" onClick={quitter}>‹ Parcours</button><span className="sous">Leçon {l.id} · étape {e + 1} / {etapes.length}</span></div>
      <div className="jauge"><div style={{ width: `${((e + 1) / etapes.length) * 100}%` }} /></div>
      <h2>{l.titre}</h2>
      {etape === "cours" && <>{l.explication.map((p, i) => <p key={i} className="gros">{p}</p>)}<button className="large-bouton pierre bleu" onClick={suivant}>Les signes ›</button></>}
      {etape === "signes" && <>
        {l.signes.length === 0 && <p className="note">Pas de nouveau signe dans cette leçon.</p>}
        {l.signes.map((s) => (
          <button key={s.lu} className="fiche-signe pierre-fond" onClick={() => parler(dire(s.lu))}>
            <span className="cu geant">{s.g.map((x) => x.c).join("")}</span>
            <span><b className="lu">{s.lu}</b><br />{s.sens}<br /><small>toucher pour écouter</small></span>
          </button>
        ))}
        <button className="large-bouton pierre bleu" onClick={suivant}>Les mots ›</button></>}
      {etape === "mots" && <>
        <div className="liste">{l.vocabulaire.map((m) => (
          <button key={m.su} className="item pierre ligne-son" onClick={() => parler(m.dit)}><Gl g={m.g} /><span><b className="lu">{m.su}</b> — {m.fr}<br /><small>se dit : {m.dit}</small></span></button>
        ))}</div>
        <button className="large-bouton pierre bleu" onClick={suivant}>Les exemples ›</button></>}
      {etape === "exemples" && <>
        {l.exemples.map((x) => (
          <button key={x.su} className="phrase pierre-fond" onClick={() => parler(x.dit)}>
            <Gl g={x.g} /><b className="lu">{x.su}</b>
            <span className="mots-ex">{x.su.split(" ").map((w, i) => <span key={i}><i>{w}</i><small>{x.mot[i] ?? "?"}</small></span>)}</span>
            <span className="fr-ph">{x.fr}</span><small>{x.source === "attesté" ? "Phrase attestée (écrite par un scribe)" : "Phrase composée selon la grammaire"} · toucher pour écouter</small>
          </button>
        ))}
        <button className="large-bouton pierre bleu" onClick={suivant}>Les exercices ›</button></>}
      {/^q\d+$/.test(etape) && <Exercice key={etape} x={l.exercices[Number(etape.slice(1))]} lecon={l} suite={(ok) => { if (ok) setScore((s) => s + 1); suivant(); }} />}
      {etape === "fin" && <div className="centre-txt">
        <h2>Leçon terminée</h2>
        <p className="gros">{score} / {l.exercices.length} bonnes réponses du premier coup.</p>
        <button className="large-bouton pierre bleu" onClick={fin}>Valider la leçon ›</button>
        <button className="large-bouton pierre" onClick={() => { setE(0); setScore(0); }}>Refaire la leçon</button>
      </div>}
    </div>
  );
}

function Exercice({ x, lecon, suite }: { x: Ex; lecon: Lecon; suite: (premierCoup: boolean) => void }) {
  const [etat, setEtat] = useState<"" | "bon" | "faux">("");
  const [essais, setEssais] = useState(0);
  const valider = (ok: boolean) => { setEtat(ok ? "bon" : "faux"); son(ok ? "bon" : "faux"); setEssais((n) => n + 1); };
  const bas = etat === "bon"
    ? <button className="large-bouton pierre bleu" onClick={() => suite(essais === 1)}>Continuer ›</button>
    : etat === "faux" ? <p className="note faux-txt">Pas tout à fait. Essaie encore.</p> : null;
  if (x.type === "choix") return (
    <>
      <h3>{x.q}</h3>
      <div className="liste">{x.choix.map((c, i) => <button key={i} disabled={etat === "bon"} className={"item pierre" + (etat === "bon" && i === x.bonne ? " bon" : "")} onClick={() => valider(i === x.bonne)}>{c}</button>)}</div>
      {bas}
    </>
  );
  if (x.type === "ecouter") return (
    <>
      <h3>Écoute, puis répète à voix haute</h3>
      <div className="phrase pierre-fond"><Gl g={x.g} grand /><b className="lu">{x.su}</b><span className="fr-ph">{x.fr}</span><small>se dit : {x.dit}</small></div>
      <div className="ligne-boutons"><button className="pierre" onClick={() => parler(x.dit)}><img className="ic" src="img/boutons/bouton-voix.webp" alt="" />Écouter</button><button className="pierre" onClick={() => parler(x.dit.split(" ").join(", "))}>Lentement</button></div>
      <button className="large-bouton pierre bleu" onClick={() => { son("bon"); suite(true); }}>Je l'ai dit ›</button>
    </>
  );
  if (x.type === "ordre") return <Ordre x={x} valider={valider} etat={etat} bas={bas} />;
  return <Ecrire x={x} lecon={lecon} valider={valider} etat={etat} bas={bas} />;
}

function Ordre({ x, valider, etat, bas }: { x: Extract<Ex, { type: "ordre" }>; valider: (ok: boolean) => void; etat: string; bas: React.ReactNode }) {
  const tuiles = useMemo(() => melange(x.morceaux.map((m, i) => ({ m, i }))), [x]);
  const [choisis, setChoisis] = useState<number[]>([]);
  return (
    <>
      <h3>Remets dans l'ordre sumérien</h3>
      <p className="gros">« {x.fr} »</p>
      <div className="reponse pierre-fond">{choisis.map((k, j) => <button key={j} className="tuile-mot" onClick={() => etat !== "bon" && setChoisis(choisis.filter((_, n) => n !== j))}><span className="cu">{x.g[k].map((s) => s.c).join("")}</span>{x.morceaux[k]}</button>)}{choisis.length === 0 && <span className="note">Touche les mots ci-dessous.</span>}</div>
      <div className="ligne-boutons">{tuiles.filter((t) => !choisis.includes(t.i)).map((t) => <button key={t.i} className="tuile-mot pierre" onClick={() => setChoisis([...choisis, t.i])}><span className="cu">{x.g[t.i].map((s) => s.c).join("")}</span>{t.m}</button>)}</div>
      {choisis.length === x.morceaux.length && etat !== "bon" && <button className="large-bouton pierre bleu" onClick={() => valider(choisis.every((k, j) => x.morceaux[k] === x.morceaux[j]))}>Vérifier</button>}
      {bas}
    </>
  );
}

function Ecrire({ x, lecon, valider, etat, bas }: { x: Extract<Ex, { type: "ecrire" }>; lecon: Lecon; valider: (ok: boolean) => void; etat: string; bas: React.ReactNode }) {
  const attendu = x.g.flat().map((s) => s.c);
  const touches = useMemo(() => {
    const vus = new Map<string, G>();
    x.g.flat().forEach((s) => vus.set(s.c, s));
    const autres = melange(lecon.signes.flatMap((s) => s.g).concat(lecon.vocabulaire.flatMap((v) => v.g.flat()))).filter((s) => !vus.has(s.c) && s.c !== "?");
    for (const s of autres) { if (vus.size >= Math.max(8, attendu.length + 4)) break; vus.set(s.c, s); }
    return melange([...vus.values()]);
  }, [x]);
  const [tape, setTape] = useState<G[]>([]);
  return (
    <>
      <h3>Écris en cunéiforme</h3>
      <p className="gros">« {x.fr} »</p>
      <div className="reponse pierre-fond argile-fond"><span className="cu grand-cu">{tape.map((s) => s.c).join("")}</span>{tape.length === 0 && <span className="note">Touche les signes du clavier.</span>}</div>
      <p className="note">{tape.map((s) => s.l).join("-")}</p>
      <div className="clavier">{touches.map((s, i) => <button key={i} className="pierre touche" disabled={etat === "bon"} onClick={() => setTape([...tape, s])}><span className="cu">{s.c}</span><small>{s.l}</small></button>)}</div>
      <div className="ligne-boutons">
        <button className="pierre" onClick={() => setTape(tape.slice(0, -1))}>⌫ Effacer</button>
        {etat !== "bon" && <button className="pierre bleu-btn" onClick={() => valider(tape.map((s) => s.c).join("") === attendu.join(""))}>Vérifier</button>}
      </div>
      {etat === "bon" && <p className="note">Réponse : {x.su}</p>}
      {etat === "faux" && <p className="note">Aide : {attendu.length} signe{attendu.length > 1 ? "s" : ""}, commence par {x.g[0][0].l}.</p>}
      {bas}
    </>
  );
}

export function Diplome() {
  const r = useReglages();
  return (
    <div className="diplome pierre-fond">
      <div className="cu geant">𒁾𒊬</div>
      <h2>Diplôme de scribe</h2>
      <p className="lu">dub-sar — « celui qui écrit les tablettes »</p>
      <p>Décerné à</p>
      <input className="champ-saisie" placeholder="Écris ton nom ici" value={r.nomScribe ?? ""} onChange={(e) => changer({ nomScribe: e.target.value })} />
      <p className="gros">pour avoir terminé les {TOUTES.length} leçons du parcours : lire, écrire et dire le sumérien.</p>
      <p className="note">Le nom reste seulement sur ce téléphone.</p>
    </div>
  );
}
