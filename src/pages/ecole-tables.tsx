// L'atelier des tables : apprendre les tables de multiplication par cœur, une table à la fois.
//
// Méthode (d'après les études sur l'apprentissage des tables) :
// 1. Comprendre : une astuce par table (le double, fois 10 moins une fois…) et le dessin en points.
// 2. Se tester plutôt que relire : Léonie tape la réponse sans indice (pratique de récupération).
// 3. « Répétition incrémentale » : chaque calcul nouveau est glissé entre des calculs déjà sus,
//    pour garder la réussite élevée et la confiance.
// 4. Une erreur : on montre le bon calcul, Plume le dit, Léonie le retape, et il revient 3 questions plus tard.
// 5. Pas de chronomètre affiché : la vitesse est mesurée en silence, juste pour savoir quand c'est « par cœur ».
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { LuChevronLeft, LuDelete } from "react-icons/lu";
import { voixPossible } from "@/components/voix";
import { useCompteurEcole, signalerActivite } from "@/lib/verrou-ecole";
import {
  RAPIDE_MS,
  abonnerTables,
  cleFait,
  etatTable,
  faitsDus,
  niveauFait,
  nombreParCoeur,
  nombreSus,
  noterFait,
  parCoeurIlYA,
  premierJour,
  tableAFeter,
  type Niveau,
} from "@/lib/tables-coeur";
import { APRES_ERREUR, RAPIDE, REUSSI_APRES_ERREUR, SERIE, encourager, phraseProgres } from "@/lib/encouragements";
import { pouvoirTable } from "@/lib/pouvoirs";
import { jourActuel } from "@/lib/ecole";
import { dire, taire } from "@/lib/parole";
import { definirEcran, plumeDit, plumeFete } from "@/lib/plume";
import { sons } from "@/lib/sons";
import { useModeJeu, useQuitterPartie } from "@/lib/mode-jeu";
import { peutRevenir } from "@/lib/routeur";

const TABLES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const NOMS_NIVEAU: Record<Niveau, string> = { nouveau: "À découvrir", "en-cours": "En apprentissage", su: "Su", coeur: "Par cœur" };
const COULEUR: Record<Niveau, string> = { nouveau: "bg-white/10 text-white/70", "en-cours": "bg-[#ff9f43] text-[#2a1650]", su: "bg-[#4fb6ff] text-[#10204a]", coeur: "bg-[#f3d48a] text-[#2a1650]" };

function retour() {
  taire();
  if (peutRevenir()) window.history.back();
  else window.location.replace("#/ecole");
}
function useTables() {
  const [, forcer] = useState(0);
  useEffect(() => abonnerTables(() => forcer((n) => n + 1)), []);
}

// ---------------------------------------------------------------- les astuces (avec les vrais nombres)
const ORDRE_FACILE = [1, 10, 2, 5, 9, 4, 3, 6, 8, 7];
export function astuce(a: number, b: number): string {
  const t = ORDRE_FACILE.find((n) => n === a || n === b) ?? a;
  const x = t === a ? b : a;
  const p = a * b;
  switch (t) {
    case 1: return `${x} × 1 = ${x} : fois 1, le nombre ne change pas.`;
    case 10: return `${x} × 10 = ${p} : fois 10, on ajoute un zéro.`;
    case 2: return `2 × ${x}, c'est le double de ${x} : ${x} + ${x} = ${p}.`;
    case 5: return `5 × ${x}, c'est la moitié de 10 × ${x} : la moitié de ${10 * x}, c'est ${p}.`;
    case 9: return `9 × ${x}, c'est 10 × ${x} moins ${x} : ${10 * x} − ${x} = ${p}.`;
    case 4: return `4 × ${x}, c'est le double du double : ${x} + ${x} = ${2 * x}, puis ${2 * x} + ${2 * x} = ${p}.`;
    case 3: return `3 × ${x}, c'est le double plus une fois : ${2 * x} + ${x} = ${p}.`;
    case 6: return `6 × ${x}, c'est 5 × ${x} plus une fois : ${5 * x} + ${x} = ${p}.`;
    case 8: return `8 × ${x}, c'est le double de 4 × ${x} : ${4 * x} + ${4 * x} = ${p}.`;
    default: return a === 7 && b === 7 ? "7 × 7 = 49. Retiens la chanson : « 7 fois 7, 49 »." : `${a} × ${b} = ${p}.`;
  }
}
const STRATEGIE: Record<number, string> = {
  1: "Fois 1, le nombre ne change pas.",
  2: "Fois 2, c'est le double : 2 × 7 = 7 + 7 = 14.",
  3: "Fois 3, c'est le double plus une fois : 3 × 6 = 12 + 6 = 18.",
  4: "Fois 4, c'est le double du double : 4 × 7 → 14 → 28.",
  5: "Fois 5, c'est la moitié de fois 10 : 5 × 8 → la moitié de 80 = 40. Les résultats finissent par 0 ou 5.",
  6: "Fois 6, c'est fois 5 plus une fois : 6 × 7 = 35 + 7 = 42.",
  7: "La table de 7 a l'air difficile, mais quand tu connais les autres tables, tu connais déjà presque toute la table de 7 (7 × 2 = 2 × 7, 7 × 5 = 5 × 7…). Le seul vraiment nouveau : 7 × 7 = 49. Et 7 × 8 = 56 : « 5, 6, 7, 8 ».",
  8: "Fois 8, c'est le double de fois 4 : 8 × 6 → 4 × 6 = 24, et le double, 48.",
  9: "Fois 9, c'est fois 10 moins une fois : 9 × 7 = 70 − 7 = 63. Et les chiffres du résultat font 9 ensemble (6 + 3).",
  10: "Fois 10, on ajoute un zéro : 10 × 6 = 60.",
};

/** a rangées de b points : on voit ce que veut dire « a fois b ». */
function Points({ a, b }: { a: number; b: number }) {
  const r = 9;
  const w = b * r * 2.4;
  const h = a * r * 2.4;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="mx-auto mt-2 max-h-40 w-auto max-w-full" role="img" aria-label={`${a} rangées de ${b} points`}>
      {Array.from({ length: a }, (_, i) =>
        Array.from({ length: b }, (_, j) => <circle key={`${i}-${j}`} cx={j * r * 2.4 + r * 1.2} cy={i * r * 2.4 + r * 1.2} r={r} fill={i % 2 ? "#f3d48a" : "#ffb86b"} />),
      )}
    </svg>
  );
}

// ---------------------------------------------------------------- l'accueil de l'atelier
export function AtelierTables({ table }: { table?: number }) {
  useTables();
  const [mode, setMode] = useState<null | "apprendre" | "revoir">(null);
  useEffect(() => {
    definirEcran({
      id: "ecole-tables",
      titre: "L'atelier des tables",
      etapes: [
        "Ici, on apprend les tables de multiplication par cœur, une table à la fois.",
        "Bonne nouvelle : 7 × 8 et 8 × 7, c'est le même calcul ! Il n'y a que 55 calculs différents à retenir, pas 100.",
        "Le grand tableau se colore : orange quand tu apprends, bleu quand tu sais, doré quand c'est par cœur.",
        "Par cœur, c'est quand tu trouves vite et juste, deux jours différents. Ton cerveau l'a bien rangé !",
      ],
    });
    return () => definirEcran(null);
  }, []);
  if (table && mode === "apprendre") return <Entrainement key={`t${table}`} table={table} />;
  if (mode === "revoir") return <Entrainement key="rev" />;
  if (table) return <DecouvrirTable table={table} onCommencer={() => setMode("apprendre")} />;
  return <AccueilTables onRevoir={() => setMode("revoir")} />;
}

function EnTete({ titre, onQuitter }: { titre: string; onQuitter: () => void }) {
  return (
    <header className="sticky top-0 z-30 -mx-3 flex items-center gap-2 bg-[#120c2c]/90 px-3 py-1.5 backdrop-blur">
      <p className="min-w-0 flex-1 truncate font-display text-lg text-[#f3d48a]">{titre}</p>
      <button type="button" onClick={onQuitter} className="inline-flex min-h-10 items-center gap-1 rounded-full bg-card px-3.5 text-sm font-extrabold text-[#2a1c14]">
        <LuChevronLeft className="size-5" aria-hidden="true" /> Retour
      </button>
    </header>
  );
}

function AccueilTables({ onRevoir }: { onRevoir: () => void }) {
  const coeur = nombreParCoeur();
  const sus = nombreSus();
  const debut = premierJour();
  const recul = debut === null ? 0 : Math.min(7, jourActuel() - debut);
  const dus = faitsDus().length;
  const [case_, setCase] = useState<[number, number] | null>(null);
  return (
    <main className="mx-auto max-w-xl px-3 pt-2 pb-8">
      <EnTete titre="L'atelier des tables" onQuitter={retour} />
      <section className="mt-3 rounded-[1.4rem] bg-card px-4 py-3 text-[#2a1c14]">
        <p className="font-display text-2xl">{coeur} calcul{coeur > 1 ? "s" : ""} par cœur sur 100</p>
        <div className="mt-2 h-3 overflow-hidden rounded-full bg-[#e8d9bf]">
          <div className="h-full rounded-full bg-[linear-gradient(90deg,#f3d48a,#d6a531)]" style={{ width: `${coeur}%` }} />
        </div>
        <p className="mt-1 text-sm font-bold">{sus} déjà sus (par cœur compris).</p>
        {recul > 0 ? <p className="mt-1 text-sm font-bold text-[#8d4e1f]">{phraseProgres(parCoeurIlYA(recul), coeur, recul)}</p> : null}
        <p className="mt-1 text-xs">Bonne nouvelle : 7 × 8 et 8 × 7, c'est pareil. Chaque calcul appris colore deux cases !</p>
      </section>

      <button type="button" onClick={onRevoir} className="bouton-jeu mt-3 w-full rounded-[1.2rem] px-4 py-3 text-left">
        <span className="block font-display text-xl">Révision du jour</span>
        <span className="block text-sm font-bold">{dus ? `${dus} calcul${dus > 1 ? "s" : ""} à revoir aujourd'hui, pour qu'ils restent dans ta mémoire.` : "Rien d'urgent : on fait briller ce que tu sais déjà."}</span>
      </button>

      <p className="titre-or mt-5 text-center text-2xl">Choisis une table</p>
      <ul className="mt-2 grid grid-cols-2 gap-2">
        {TABLES.map((t) => {
          const e = etatTable(t);
          return (
            <li key={t}>
              <a href={`#/ecole?mode=tables&t=${t}`} className={`block rounded-2xl px-3 py-2.5 shadow-[0_6px_14px_rgba(0,0,0,.35)] ${e.coeur === 10 ? "bg-[linear-gradient(160deg,#f3d48a,#d6a531)] text-[#2a1650]" : "bg-[#2a1844] text-white"}`}>
                <span className="block font-display text-xl">Table de {t}</span>
                <span className="block text-xs font-bold opacity-90">{e.coeur === 10 ? "Par cœur !" : e.su === 10 ? `Sue, ${e.coeur} sur 10 par cœur` : `${e.su} sur 10 sus`}</span>
                <span className="mt-1 block h-2 overflow-hidden rounded-full bg-white/20">
                  <span className="block h-full rounded-full bg-[#f3d48a]" style={{ width: `${(e.su + e.coeur) * 5}%` }} />
                </span>
              </a>
            </li>
          );
        })}
      </ul>

      <p className="titre-or mt-5 text-center text-2xl">Mon grand tableau</p>
      <p className="text-center text-xs font-bold text-[#d9c7ff]">Touche une case pour voir l'astuce.</p>
      <div className="mt-2 grid grid-cols-11 gap-[3px] text-center font-display text-[13px]" role="grid" aria-label="Le grand tableau des multiplications">
        <span />
        {TABLES.map((b) => <span key={b} className="py-1 text-[#f3d48a]">{b}</span>)}
        {TABLES.map((a) => (
          <div key={a} className="contents" role="row">
            <span className="py-1 text-[#f3d48a]">{a}</span>
            {TABLES.map((b) => {
              const n = niveauFait(a, b);
              return (
                <button key={b} type="button" onClick={() => setCase([a, b])} aria-label={`${a} fois ${b} : ${NOMS_NIVEAU[n]}`} className={`aspect-square rounded-md ${COULEUR[n]}`}>
                  {n === "nouveau" ? "" : a * b}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap justify-center gap-2 text-[11px] font-bold">
        {(["en-cours", "su", "coeur"] as Niveau[]).map((n) => <span key={n} className={`rounded-full px-2 py-0.5 ${COULEUR[n]}`}>{NOMS_NIVEAU[n]}</span>)}
      </div>
      {case_ ? <FicheCalcul a={case_[0]} b={case_[1]} onFermer={() => setCase(null)} /> : null}

      <a href="#/ecole?mode=defi" className="mt-5 block rounded-[1.2rem] bg-card px-4 py-3 text-[#2a1c14]">
        <span className="block font-display text-xl">Le défi des tables</span>
        <span className="block text-sm font-bold">Le plus de calculs justes en 1 minute. Seulement si tu en as envie !</span>
      </a>
    </main>
  );
}

function FicheCalcul({ a, b, onFermer }: { a: number; b: number; onFermer: () => void }) {
  const t = astuce(a, b);
  useEffect(() => {
    if (voixPossible()) dire(`${a} fois ${b}, ${a * b}. ${t}`);
    return () => taire();
  }, [a, b]);
  return (
    <div role="dialog" aria-modal="true" aria-label={`${a} fois ${b}`} className="fixed inset-0 z-[58] grid place-items-center bg-black/60 px-5" onClick={onFermer}>
      <div className="w-full max-w-sm rounded-[1.6rem] bg-card px-5 py-4 text-center text-[#2a1c14]" onClick={(e) => e.stopPropagation()}>
        <p className="font-display text-4xl">{a} × {b} = {a * b}</p>
        <p className="mt-1 text-sm font-extrabold">{NOMS_NIVEAU[niveauFait(a, b)]}</p>
        <Points a={a} b={b} />
        <p className="mt-2 font-bold">{t}</p>
        <button type="button" onClick={onFermer} className="bouton-jeu mt-3 w-full rounded-full py-3 font-display text-xl">Fermer</button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- découvrir une table
function DecouvrirTable({ table, onCommencer }: { table: number; onCommencer: () => void }) {
  const deja = TABLES.filter((b) => ["su", "coeur"].includes(niveauFait(table, b)));
  const reste = 10 - deja.length;
  const exemple = table === 1 ? 6 : table === 10 ? 4 : 3;
  useEffect(() => {
    if (voixPossible()) dire(`La table de ${table}. ${STRATEGIE[table]}`);
    return () => taire();
  }, [table]);
  return (
    <main className="mx-auto max-w-xl px-3 pt-2 pb-8">
      <EnTete titre={`La table de ${table}`} onQuitter={retour} />
      <section className="mt-3 rounded-[1.4rem] bg-card px-4 py-4 text-center text-[#2a1c14]">
        <p className="font-display text-2xl">L'astuce de Plume</p>
        <p className="mt-2 font-bold">{STRATEGIE[table]}</p>
        <Points a={table} b={exemple} />
        <p className="mt-1 text-sm">{table} rangée{table > 1 ? "s" : ""} de {exemple} points : {table} × {exemple} = {table * exemple}.</p>
      </section>
      <section className="mt-3 rounded-[1.4rem] bg-white/10 px-4 py-3 text-center">
        {deja.length ? (
          <p className="font-bold">
            Tu connais déjà <b className="text-[#f3d48a]">{deja.length} calcul{deja.length > 1 ? "s" : ""} sur 10</b> de cette table, grâce aux autres tables ! {reste ? `Il ne t'en reste que ${reste}.` : "Elle est toute sue : on la rend par cœur."}
          </p>
        ) : (
          <p className="font-bold">Une nouvelle table à découvrir. On y va doucement, un calcul à la fois.</p>
        )}
        <ul className="mt-2 grid grid-cols-5 gap-1.5 font-display text-sm">
          {TABLES.map((b) => {
            const n = niveauFait(table, b);
            return <li key={b} className={`rounded-lg py-1 ${COULEUR[n]}`}>{table}×{b}</li>;
          })}
        </ul>
      </section>
      <button type="button" onClick={onCommencer} className="bouton-jeu mt-4 w-full rounded-full py-4 font-display text-2xl">S'entraîner</button>
    </main>
  );
}

// ---------------------------------------------------------------- l'entraînement
type Calcul = { a: number; b: number; cible: boolean };
function melange<T>(l: T[]) {
  return [...l].sort(() => Math.random() - 0.5);
}

function Entrainement({ table }: { table?: number }) {
  useModeJeu();
  useCompteurEcole(true);
  // Les calculs à travailler (cibles) et ceux déjà sus, glissés entre deux (répétition incrémentale).
  const { cibles, connus } = useMemo(() => {
    const sus = TABLES.flatMap((a) => TABLES.filter((b) => b >= a).map((b) => [a, b] as [number, number])).filter(([a, b]) => ["su", "coeur"].includes(niveauFait(a, b)));
    if (table) {
      const nouveaux = TABLES.filter((b) => niveauFait(table, b) !== "coeur").map((b) => [table, b] as [number, number]);
      const liste = nouveaux.length ? nouveaux : TABLES.map((b) => [table, b] as [number, number]);
      return { cibles: melange(liste), connus: sus.filter(([a, b]) => a !== table && b !== table) };
    }
    const dus = faitsDus().slice(0, 15);
    return { cibles: dus.length ? dus : melange(sus).slice(0, 12), connus: sus };
  }, [table]);
  const restant = useRef(new Map(cibles.map(([a, b]) => [cleFait(a, b), 1]))); // réponses justes encore attendues
  const rates = useRef(new Set<string>());
  const retours = useRef<{ c: Calcul; dans: number }[]>([]);
  const alterne = useRef(false);
  const dernier = useRef("");
  const [calc, setCalc] = useState<Calcul | null>(() => tirer());
  const [saisie, setSaisie] = useState("");
  const [etat, setEtat] = useState<"question" | "juste" | "faux" | "recopie" | "fini">(calc ? "question" : "fini");
  const [bilan, setBilan] = useState({ ok: 0, ko: 0 });
  const serie = useRef(0);
  const debut = useRef(Date.now());
  const quitter = useCallback(() => retour(), []);
  useQuitterPartie(etat !== "fini", quitter);

  function tirer(): Calcul | null {
    retours.current.forEach((r) => r.dans--);
    const pret = retours.current.find((r) => r.dans <= 0);
    if (pret) {
      retours.current = retours.current.filter((r) => r !== pret);
      return pret.c;
    }
    const aFaire = [...restant.current.entries()].filter(([, n]) => n > 0).map(([k]) => k);
    if (!aFaire.length && !retours.current.length) return null;
    alterne.current = !alterne.current;
    if (alterne.current && connus.length && aFaire.length) {
      const [a, b] = connus[Math.floor(Math.random() * connus.length)];
      return Math.random() < 0.5 ? { a, b, cible: false } : { a: b, b: a, cible: false };
    }
    if (!aFaire.length) return retours.current.length ? (retours.current.shift()!.c) : null;
    const choix = aFaire.length > 1 ? aFaire.filter((k) => k !== dernier.current) : aFaire;
    const [a, b] = choix[Math.floor(Math.random() * Math.min(3, choix.length))].split("x").map(Number);
    dernier.current = cleFait(a, b);
    return Math.random() < 0.5 ? { a, b, cible: true } : { a: b, b: a, cible: true };
  }

  useEffect(() => {
    debut.current = Date.now();
  }, [calc]);

  function suivant() {
    taire();
    setSaisie("");
    const c = tirer();
    if (!c) return finir();
    setCalc(c);
    setEtat("question");
  }

  function finir() {
    setEtat("fini");
    sons.victoire();
    plumeFete();
    const fetees = TABLES.filter((t) => tableAFeter(t));
    fetees.forEach((t) => pouvoirTable(t));
  }

  function valider() {
    if (!calc || !saisie) return;
    signalerActivite();
    const p = calc.a * calc.b;
    const ms = Date.now() - debut.current;
    if (etat === "recopie") {
      if (Number(saisie) === p) {
        sons.bonne();
        suivant();
      } else setSaisie("");
      return;
    }
    const juste = Number(saisie) === p;
    noterFait(calc.a, calc.b, juste, ms);
    const k = cleFait(calc.a, calc.b);
    const cleCible = k;
    setBilan((x) => ({ ok: x.ok + (juste ? 1 : 0), ko: x.ko + (juste ? 0 : 1) }));
    if (juste) {
      sons.bonne();
      serie.current++;
      if (restant.current.has(cleCible)) restant.current.set(cleCible, Math.max(0, (restant.current.get(cleCible) ?? 1) - 1));
      if (rates.current.has(k)) {
        rates.current.delete(k);
        encourager(REUSSI_APRES_ERREUR, false);
      } else if (serie.current % 5 === 0) encourager(SERIE, false);
      else if (ms <= RAPIDE_MS && Math.random() < 0.15) plumeDit(RAPIDE[Math.floor(Math.random() * RAPIDE.length)], 2500);
      setEtat("juste");
      window.setTimeout(suivant, 650);
    } else {
      sons.mauvaise();
      serie.current = 0;
      rates.current.add(k);
      // Un calcul raté doit être réussi 2 fois avant la fin, et revient 3 questions plus tard.
      if (restant.current.has(cleCible)) restant.current.set(cleCible, 2);
      else restant.current.set(k, 1);
      retours.current.push({ c: { ...calc, cible: true }, dans: 3 });
      if (voixPossible()) dire(`${calc.a} fois ${calc.b}, ${p}.`);
      if (bilan.ko % 3 === 0) plumeDit(APRES_ERREUR[Math.floor(Math.random() * APRES_ERREUR.length)], 4500);
      setEtat("faux");
    }
  }

  const tape = (c: string) => {
    signalerActivite();
    if (etat !== "question" && etat !== "recopie") return;
    setSaisie((s) => (c === "<" ? s.slice(0, -1) : (s + c).slice(0, 3)));
  };
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (/^\d$/.test(e.key)) tape(e.key);
      else if (e.key === "Backspace") tape("<");
      else if (e.key === "Enter") valider();
    };
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  });

  const titre = table ? `La table de ${table}` : "Révision du jour";
  if (etat === "fini" || !calc) {
    const coeur = nombreParCoeur();
    return (
      <main className="mx-auto max-w-xl px-3 pt-2 pb-8">
        <EnTete titre={titre} onQuitter={retour} />
        <section className="apparait mt-6 rounded-[1.6rem] bg-card px-5 py-6 text-center text-[#2a1c14]">
          <p className="font-display text-3xl">{bilan.ok + bilan.ko ? "Entraînement fini !" : "Rien à revoir pour l'instant"}</p>
          {bilan.ok + bilan.ko ? <p className="mt-2 text-lg font-bold">{bilan.ok} bonne{bilan.ok > 1 ? "s" : ""} réponse{bilan.ok > 1 ? "s" : ""} sur {bilan.ok + bilan.ko}.</p> : <p className="mt-2 font-bold">Choisis une table à apprendre : tes calculs sus viendront ici pour la révision.</p>}
          {table && etatTable(table).su === 10 && etatTable(table).coeur < 10 ? <p className="mt-2">Tu as appris toute la table de {table} ! Elle revient les prochains jours : quand tu la trouves vite deux jours différents, elle devient « par cœur ».</p> : null}
          <p className="mt-2 text-sm">Tu sais maintenant {coeur} calcul{coeur > 1 ? "s" : ""} par cœur. C'est ton entraînement qui les a rangés dans ta mémoire.</p>
        </section>
        <a href="#/ecole?mode=tables" onClick={(e) => { e.preventDefault(); retour(); }} className="bouton-jeu mt-4 block w-full rounded-full py-4 text-center font-display text-2xl">Retour à l'atelier</a>
      </main>
    );
  }

  const p = calc.a * calc.b;
  const restants = [...restant.current.values()].filter((n) => n > 0).length;
  return (
    <main className="mx-auto max-w-xl px-3 pt-2 pb-44">
      <EnTete titre={titre} onQuitter={quitter} />
      <p className="mt-1 text-center text-xs font-bold text-[#d9c7ff]">{restants ? `Encore ${restants} calcul${restants > 1 ? "s" : ""} à travailler` : "Dernières vérifications"}</p>
      <section className="mt-3 text-center">
        <p className={`font-display text-6xl ${etat === "juste" ? "text-[#7dff9a]" : "text-white"}`}>
          {calc.a} × {calc.b} = <span className={`inline-block min-w-[2ch] rounded-xl px-2 ${etat === "faux" ? "bg-[#e2453c]/30 line-through" : "bg-white/10"}`}>{etat === "juste" ? p : saisie || "?"}</span>
        </p>
      </section>
      {etat === "faux" || etat === "recopie" ? (
        <section className="apparait mt-3 rounded-[1.4rem] bg-card px-4 py-3 text-center text-[#2a1c14]">
          <p className="font-display text-3xl">{calc.a} × {calc.b} = {p}</p>
          <Points a={Math.min(calc.a, calc.b)} b={Math.max(calc.a, calc.b)} />
          <p className="mt-1 font-bold">{astuce(calc.a, calc.b)}</p>
          {etat === "faux" ? (
            <button type="button" onClick={() => { setSaisie(""); setEtat("recopie"); }} className="bouton-jeu mt-2 w-full rounded-full py-3 font-display text-xl">Je le retape pour le retenir</button>
          ) : (
            <p className="mt-2 text-sm font-extrabold text-[#8d4e1f]">Retape le résultat : {calc.a} × {calc.b} = …</p>
          )}
        </section>
      ) : null}
      <div className="mt-5">
        {etat === "faux" ? null : <Pave onTouche={tape} onValider={valider} desactive={etat === "juste"} peutValider={!!saisie} />}
      </div>
    </main>
  );
}

/** Le pavé de chiffres (plus rapide que le clavier de la tablette, et il ne cache rien). */
function Pave({ onTouche, onValider, desactive, peutValider }: { onTouche: (c: string) => void; onValider: () => void; desactive: boolean; peutValider: boolean }) {
  return (
    <div className="mx-auto grid max-w-sm grid-cols-3 gap-2">
      {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((c) => (
        <button key={c} type="button" disabled={desactive} onClick={() => onTouche(c)} className="min-h-14 rounded-2xl bg-card font-display text-3xl text-[#2a1c14] shadow-[0_5px_12px_rgba(0,0,0,.35)] active:translate-y-0.5">{c}</button>
      ))}
      <button type="button" disabled={desactive} onClick={() => onTouche("<")} aria-label="Effacer" className="grid min-h-14 place-items-center rounded-2xl bg-white/15 text-white"><LuDelete className="size-7" aria-hidden="true" /></button>
      <button type="button" disabled={desactive} onClick={() => onTouche("0")} className="min-h-14 rounded-2xl bg-card font-display text-3xl text-[#2a1c14] shadow-[0_5px_12px_rgba(0,0,0,.35)]">0</button>
      <button type="button" disabled={desactive || !peutValider} onClick={onValider} className="bouton-jeu min-h-14 rounded-2xl font-display text-2xl disabled:opacity-40">OK</button>
    </div>
  );
}
