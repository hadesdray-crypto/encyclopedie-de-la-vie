// L'école de Plume : maths, français, anglais et écriture, 10 minutes par jour, qui s'adaptent à Léonie.
import "@/data/ecole";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { LuBookOpen, LuCalculator, LuChevronLeft, LuLanguages, LuPencilLine, LuTimer, LuVolume2 } from "react-icons/lu";
import { Entete, Titre } from "@/components/entete";
import { Resultat } from "@/components/jeu-ui";
import { Tracer } from "@/components/tracer";
import { voixPossible } from "@/components/voix";
import {
  MATIERES,
  abonnerEcole,
  ecoleActive,
  finirTest,
  hasard,
  niveauMatiere,
  nomNiveau,
  noterEcole,
  noterRecord,
  noterTemps,
  progresMatiere,
  prochaineQuestion,
  questionDeTest,
  recordTables,
  reglagesEcole,
  reponseJuste,
  seanceDuJourFaite,
  signalerQuestion,
  testFait,
  type Matiere,
  type Question,
} from "@/lib/ecole";
import { calculTable } from "@/data/ecole/maths";
import { dire, direAnglais, taire } from "@/lib/parole";
import { sons } from "@/lib/sons";
import { bonneReponse } from "@/lib/recompenses";
import { definirEcran, plumeDit, plumeFete } from "@/lib/plume";
import { useModeJeu, useQuitterPartie } from "@/lib/mode-jeu";
import { peutRevenir } from "@/lib/routeur";
import { AtelierTables } from "@/pages/ecole-tables";
import { MesCours } from "@/pages/ecole-cours";
import { LivrePouvoirs } from "@/components/nouveau-pouvoir";
import { signalerActivite, useCompteurEcole, useVerrou } from "@/lib/verrou-ecole";
import { noterFait, nombreParCoeur } from "@/lib/tables-coeur";
import { verifierCompetence, mesPouvoirs } from "@/lib/pouvoirs";
import { APRES_ERREUR, REUSSI_APRES_ERREUR, SERIE, encourager } from "@/lib/encouragements";

/** Revenir à l'accueil de l'école : un pas en arrière (comme la flèche du téléphone), sans empiler de page. */
function retourEcole() {
  taire();
  if (peutRevenir()) window.history.back();
  else window.location.replace("#/ecole");
}

const ICONES: Record<Matiere, typeof LuCalculator> = { maths: LuCalculator, francais: LuBookOpen, anglais: LuLanguages, ecriture: LuPencilLine };
const FONDS: Record<Matiere, string> = {
  maths: "linear-gradient(160deg,#4fb6ff,#2a5fa8)",
  francais: "linear-gradient(160deg,#ff8a6a,#c2402a)",
  anglais: "linear-gradient(160deg,#6fd36a,#1f7a3a)",
  ecriture: "linear-gradient(160deg,#c9a4ff,#6a3fc0)",
};

function useEcole() {
  const [, forcer] = useState(0);
  useEffect(() => abonnerEcole(() => forcer((n) => n + 1)), []);
}

/** Les mots entre ** ** en gras. */
function Gras({ texte }: { texte: string }) {
  const morceaux = texte.split(/\*\*(.+?)\*\*/g);
  return <>{morceaux.map((m, i) => (i % 2 ? <b key={i} className="text-[#f3d48a]">{m}</b> : <span key={i}>{m}</span>))}</>;
}

export function EcolePage({ params }: { params: URLSearchParams }) {
  useEcole();
  const mode = params.get("mode");
  useEffect(() => {
    definirEcran({
      id: "ecole",
      titre: "L'école de Plume",
      etapes: [
        "Ici, on apprend un peu chaque jour : les maths, le français, l'anglais et l'écriture attachée.",
        "Touche « La séance du jour » : je te pose des questions pendant quelques minutes, puis on se dit à demain.",
        "Si tu te trompes, ce n'est pas grave : je t'explique, et la question reviendra plus tard pour que tu la retiennes.",
        "Quand tu réussis, les questions deviennent un peu plus difficiles. Tu progresses tout le temps !",
      ],
    });
    return () => definirEcran(null);
  }, []);
  if (!ecoleActive()) {
    return (
      <main className="mx-auto max-w-xl px-4 pt-4">
        <Entete siVide="/" />
        <Titre>L'école de Plume</Titre>
        <p className="mx-auto mt-4 max-w-sm rounded-2xl bg-white/10 px-4 py-3 text-center font-bold">L'école de Plume est éteinte. Un parent peut l'allumer dans Options → Grandes personnes.</p>
      </main>
    );
  }
  if (mode === "defi") return <DefiTables />;
  if (mode === "tables") return <AtelierTables key={params.get("t") ?? ""} table={Number(params.get("t")) || undefined} />;
  if (mode === "cours") return <MesCours key={params.get("id") ?? ""} id={params.get("id")} />;
  if (mode === "pouvoirs") return <PagePouvoirs />;
  if (mode) {
    const r = reglagesEcole();
    const liste = mode === "seance" ? MATIERES.map((m) => m.id).filter((m) => r.matieres[m]) : [mode as Matiere].filter((m) => r.matieres[m]);
    return <Seance key={mode} matieres={liste} duJour={mode === "seance"} />;
  }
  return <AccueilEcole />;
}

function AccueilEcole() {
  const r = reglagesEcole();
  const faite = seanceDuJourFaite();
  const actives = MATIERES.filter((m) => r.matieres[m.id]);
  return (
    <main className="mx-auto max-w-xl px-4 pt-4">
      <Entete siVide="/" />
      <Titre sous={`${r.duree} minutes par jour, à ton rythme`}>L'école de Plume</Titre>
      <a href="#/ecole?mode=seance" className={`relative mt-4 block overflow-hidden rounded-[1.4rem] px-4 py-4 shadow-[0_10px_22px_rgba(0,0,0,.45)] ${actives.length ? "" : "pointer-events-none opacity-50"}`} style={{ background: "linear-gradient(160deg,#ffcf5a,#e0892a)" }}>
        <span className="block font-display text-[1.6rem] text-[#2a1650]">La séance du jour</span>
        <span className="block text-sm font-bold text-[#3a2410]">{faite ? "Bravo, elle est faite ! Tu peux en refaire une si tu veux." : "Un peu de tout, mélangé : c'est comme ça qu'on retient le mieux."}</span>
        <span className="mt-2 inline-block rounded-full bg-[#2a1650] px-4 py-1.5 font-display text-lg text-[#f3d48a]">{faite ? "Refaire" : "Commencer"}</span>
      </a>
      <EntrainementDuJour />
      <div className="mt-3 grid grid-cols-3 gap-2">
        <a href="#/ecole?mode=tables" className="flex min-h-[6.2rem] flex-col justify-between rounded-[1.2rem] px-2.5 py-2 text-white shadow-[0_8px_18px_rgba(0,0,0,.4)]" style={{ background: "linear-gradient(160deg,#4fb6ff,#2a5fa8)" }}>
          <span className="font-display text-[1.05rem] leading-tight">Mes tables par cœur</span>
          <span className="text-[11px] font-bold">{nombreParCoeur()} sur 100</span>
        </a>
        <a href="#/ecole?mode=cours" className="flex min-h-[6.2rem] flex-col justify-between rounded-[1.2rem] px-2.5 py-2 text-white shadow-[0_8px_18px_rgba(0,0,0,.4)]" style={{ background: "linear-gradient(160deg,#c9a4ff,#6a3fc0)" }}>
          <span className="font-display text-[1.05rem] leading-tight">Mes cours en photo</span>
          <span className="text-[11px] font-bold">Plume m'aide</span>
        </a>
        <a href="#/ecole?mode=pouvoirs" className="flex min-h-[6.2rem] flex-col justify-between rounded-[1.2rem] bg-[linear-gradient(160deg,#fff3d0,#f3d48a)] px-2.5 py-2 text-[#2a1650] shadow-[0_8px_18px_rgba(0,0,0,.4)]">
          <span className="font-display text-[1.05rem] leading-tight">Mon livre des pouvoirs</span>
          <span className="text-[11px] font-bold">{mesPouvoirs().length} pouvoir{mesPouvoirs().length > 1 ? "s" : ""}</span>
        </a>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2.5">
        {actives.map(({ id, nom }) => {
          const p = progresMatiere(id);
          const Icone = ICONES[id];
          const pc = p.total ? Math.round((p.sues / p.total) * 100) : 0;
          return (
            <a key={id} href={`#/ecole?mode=${id}`} className="relative min-h-[7rem] overflow-hidden rounded-[1.4rem] px-3 py-2.5 text-white shadow-[0_10px_22px_rgba(0,0,0,.45)]" style={{ background: FONDS[id] }}>
              <span className="block font-display text-[1.3rem]">{nom}</span>
              <span className="block text-[12px] font-bold text-white/90">Niveau : {nomNiveau(niveauMatiere(id))}</span>
              <span className="mt-2 block h-2.5 overflow-hidden rounded-full bg-white/25" aria-label={`${pc} % bien su`}>
                <span className="block h-full rounded-full bg-white" style={{ width: `${pc}%` }} />
              </span>
              <span className="mt-1 block text-[11px] font-bold text-white/90">{p.sues ? `${p.sues} chose${p.sues > 1 ? "s" : ""} bien sue${p.sues > 1 ? "s" : ""}` : p.vues ? "C'est parti !" : "À découvrir"}</span>
              <Icone className="absolute -bottom-1 right-1 size-10 text-white/30" aria-hidden="true" />
            </a>
          );
        })}
      </div>
      {r.matieres.maths ? (
        <a href="#/ecole?mode=defi" className="mt-3 flex items-center gap-3 rounded-[1.4rem] bg-card px-4 py-3 text-[#2a1c14] shadow-[0_10px_22px_rgba(0,0,0,.35)]">
          <LuTimer className="size-8 shrink-0 text-[#8d4e1f]" aria-hidden="true" />
          <span className="flex-1">
            <span className="block font-display text-xl">Le défi des tables</span>
            <span className="block text-sm font-bold">Le plus de calculs justes en 1 minute. Objectif du CE2 : 12 !{recordTables() ? ` Ton record : ${recordTables()}.` : ""}</span>
          </span>
        </a>
      ) : null}
      {!actives.length ? <p className="mt-4 text-center font-bold">Aucune matière n'est choisie. Un parent peut en choisir dans le Coin des parents.</p> : null}
      <p className="mt-4 pb-4 text-center text-xs texte-doux">D'après les programmes officiels de l'école (cycle 2). Tout reste sur cette tablette.</p>
    </main>
  );
}

/** L'entraînement du jour : combien de minutes sont faites avant que l'encyclopédie s'ouvre. */
function EntrainementDuJour() {
  const v = useVerrou();
  if (!v.requises) return null;
  const min = v.requises / 60;
  const fait = v.secondes >= v.requises;
  return (
    <div className="mt-3 rounded-[1.2rem] bg-white/10 px-4 py-2.5">
      <p className="text-sm font-extrabold">{fait ? `Entraînement du jour fait : ${Math.floor(v.secondes / 60)} min. Bravo pour ton travail !` : `Entraînement du jour : ${Math.floor(v.faites / 60)} min sur ${min}`}</p>
      <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full bg-[linear-gradient(90deg,#f3d48a,#ff9f43)]" style={{ width: `${Math.min(100, (v.secondes / v.requises) * 100)}%` }} />
      </div>
    </div>
  );
}

/** Fin de séance : s'il manque encore des minutes pour ouvrir l'encyclopédie, on le dit et on propose la suite. */
function SuiteVerrou() {
  const v = useVerrou();
  if (!v.ferme) return null;
  const reste = Math.max(1, Math.ceil((v.requises - v.secondes) / 60));
  return (
    <div className="mt-3 rounded-[1.2rem] bg-white/10 px-4 py-3 text-center">
      <p className="font-bold">Encore {reste} minute{reste > 1 ? "s" : ""} d'entraînement et l'encyclopédie s'ouvre !</p>
      <a href="#/ecole?mode=tables" className="mt-2 inline-block rounded-full bg-[#4fb6ff] px-4 py-2 font-extrabold text-[#10204a]">Continuer avec mes tables</a>
    </div>
  );
}

function PagePouvoirs() {
  return (
    <main className="mx-auto max-w-xl px-3 pt-2 pb-8">
      <EnTete titre="Mon livre des pouvoirs" onQuitter={retourEcole} />
      <p className="mt-3 text-center font-bold text-[#d9c7ff]">Chaque chose bien apprise te donne un pouvoir : voici ce que tu peux faire maintenant, grâce à ton travail.</p>
      <LivrePouvoirs />
    </main>
  );
}

// ---------------------------------------------------------------- la séance
type Etape = { q: Question; test?: { m: Matiere; n: 1 | 2 | 3 } };

function planDuTest(matieres: Matiere[]): Etape[] {
  const plan: Etape[] = [];
  for (const m of matieres) {
    if (m === "ecriture" || testFait(m)) continue;
    for (const n of [1, 1, 2, 2, 3] as const) {
      const q = questionDeTest(m, n);
      if (q) plan.push({ q, test: { m, n } });
    }
  }
  return plan;
}

function EnTete({ titre, onQuitter, fin }: { titre: string; onQuitter: () => void; fin?: ReactNode }) {
  return (
    <header className="sticky top-0 z-30 -mx-3 flex items-center gap-2 bg-[#120c2c]/90 px-3 py-1.5 backdrop-blur">
      <p className="min-w-0 flex-1 truncate font-display text-lg text-[#f3d48a]">{titre}</p>
      {fin}
      <button type="button" onClick={onQuitter} className="inline-flex min-h-10 items-center gap-1 rounded-full bg-card px-3.5 text-sm font-extrabold text-[#2a1c14]">
        <LuChevronLeft className="size-5" aria-hidden="true" /> Retour
      </button>
    </header>
  );
}

function Seance({ matieres, duJour }: { matieres: Matiere[]; duJour: boolean }) {
  useModeJeu();
  const duree = reglagesEcole().duree * 60;
  const [plan] = useState(() => planDuTest(matieres));
  const resultatsTest = useRef<Record<string, Record<1 | 2 | 3, { ok: number; n: number }>>>({});
  const posees = useRef(new Set<string>());
  const aRefaire = useRef<{ q: Question; dans: number }[]>([]);
  const [indexTest, setIndexTest] = useState(0);
  const [etape, setEtape] = useState<Etape | null>(() => plan[0] ?? suivante());
  const [reponse, setReponse] = useState<{ juste: boolean; donne: string } | null>(null);
  const [secondes, setSecondes] = useState(0);
  const [fini, setFini] = useState(false);
  const [bilan, setBilan] = useState({ ok: 0, ko: 0 });
  const [numero, setNumero] = useState(0);
  const tempsNote = useRef(0);
  const ratees = useRef(new Set<string>());
  const titre = matieres.length === 1 ? MATIERES.find((m) => m.id === matieres[0])?.nom ?? "" : "La séance du jour";

  function suivante(): Etape | null {
    // D'abord une question ratée qui revient (3 questions plus tard), sinon une nouvelle.
    const pret = aRefaire.current.find((x) => x.dans <= 0);
    if (pret) {
      aRefaire.current = aRefaire.current.filter((x) => x !== pret);
      return { q: pret.q };
    }
    const q = prochaineQuestion(matieres, posees.current);
    return q ? { q } : null;
  }

  // Le temps : on compte seulement quand l'appli est ouverte devant elle.
  useEffect(() => {
    if (fini) return;
    const t = window.setInterval(() => {
      if (document.visibilityState === "visible") setSecondes((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(t);
  }, [fini]);

  // Le temps de travail est compté par le compteur de l'école (temps actif seulement) ; ici, on note juste « séance finie ».
  useCompteurEcole(!fini);
  const enregistrerTemps = useCallback((finie: boolean) => {
    tempsNote.current = secondes;
    if (finie) noterTemps(0, true);
  }, [secondes]);

  const quitter = useCallback(() => {
    taire();
    enregistrerTemps(false);
    retourEcole();
  }, [enregistrerTemps]);
  useQuitterPartie(!fini, quitter);

  // Plume lit la question quand il faut écouter (dictée, anglais, lecture d'un texte).
  useEffect(() => {
    if (!etape?.q.dire || reponse) return;
    const d = etape.q.dire;
    if (etape.q.texte) return; // un texte se lit seulement si Léonie touche « Écouter »
    const t = window.setTimeout(() => (d.langue === "en" ? direAnglais(d.texte) : dire(d.texte)), 350);
    return () => window.clearTimeout(t);
  }, [etape, reponse]);

  if (!matieres.length) {
    return (
      <main className="mx-auto max-w-xl px-3 pt-2">
        <EnTete titre={titre} onQuitter={quitter} />
        <p className="mt-6 text-center font-bold">Cette matière n'est pas choisie. Un parent peut l'allumer dans le Coin des parents.</p>
      </main>
    );
  }

  function repondre(juste: boolean, donne: string) {
    if (!etape || reponse) return;
    const q = etape.q;
    signalerActivite();
    setReponse({ juste, donne });
    setBilan((b) => ({ ok: b.ok + (juste ? 1 : 0), ko: b.ko + (juste ? 0 : 1) }));
    posees.current.add(q.cle);
    aRefaire.current.forEach((x) => x.dans--);
    if (juste) {
      sons.bonne();
      bonneReponse();
    } else {
      sons.mauvaise();
      if (voixPossible()) dire(q.aide);
    }
    if (etape.test) {
      const { m, n } = etape.test;
      const r = (resultatsTest.current[m] ??= { 1: { ok: 0, n: 0 }, 2: { ok: 0, n: 0 }, 3: { ok: 0, n: 0 } });
      r[n].n++;
      if (juste) r[n].ok++;
      return;
    }
    const { monte } = noterEcole(q, juste, donne);
    // Les calculs des tables comptent aussi dans « Mes tables par cœur ».
    if (q.comp.startsWith("m-tables")) {
      const [a, b] = (q.cle.split("|")[1] ?? "").split("x").map(Number);
      if (a && b) noterFait(a, b, juste);
    }
    verifierCompetence(q.comp);
    if (!juste) aRefaire.current.push({ q, dans: 3 });
    // Plume encourage le travail (jamais « tu es intelligente ») : après une erreur, quand une question ratée est réussie, et toutes les 5 bonnes réponses.
    if (!juste) {
      ratees.current.add(q.cle);
      if (!voixPossible()) encourager(APRES_ERREUR, false);
    } else if (ratees.current.has(q.cle)) {
      ratees.current.delete(q.cle);
      encourager(REUSSI_APRES_ERREUR, false);
    } else if ((bilan.ok + 1) % 5 === 0) encourager(SERIE, false);
    if (monte) plumeDit("Tu progresses ! Je te donne des questions un peu plus difficiles.", 4000);
  }

  function continuer() {
    taire();
    setReponse(null);
    setNumero((n) => n + 1);
    if (etape?.test) {
      const i = indexTest + 1;
      // Fin du test d'une matière : on fixe son niveau de départ.
      const m = etape.test.m;
      if (!plan[i] || plan[i].test?.m !== m) {
        finirTest(m, resultatsTest.current[m] ?? { 1: { ok: 0, n: 0 }, 2: { ok: 0, n: 0 }, 3: { ok: 0, n: 0 } });
        plumeDit("Merci ! Je sais maintenant par où commencer.", 3500);
      }
      setIndexTest(i);
      if (plan[i]) {
        setEtape(plan[i]);
        return;
      }
    }
    if (secondes >= duree) {
      terminer();
      return;
    }
    const e = suivante();
    if (!e) {
      terminer();
      return;
    }
    setEtape(e);
  }

  function terminer() {
    setFini(true);
    enregistrerTemps(true);
    sons.victoire();
    plumeFete();
    if (duJour && voixPossible()) dire("Bravo, la séance est finie ! À demain, princesse Léonie.");
  }

  if (fini) {
    const total = bilan.ok + bilan.ko;
    return (
      <main className="mx-auto max-w-xl px-3 pt-2">
        <EnTete titre={titre} onQuitter={retourEcole} />
        <section className="apparait mt-6 rounded-[1.6rem] bg-card px-5 py-6 text-center text-[#2a1c14]">
          <p className="font-display text-3xl">Séance finie !</p>
          <p className="mt-2 text-lg font-bold">{bilan.ok} bonne{bilan.ok > 1 ? "s" : ""} réponse{bilan.ok > 1 ? "s" : ""} sur {total}.</p>
          <p className="mt-2">Ce que tu as raté reviendra un autre jour, pour que ça reste bien dans ta tête. À demain !</p>
          <div className="mt-4 space-y-1.5 text-left text-sm">
            {matieres.map((m) => {
              const p = progresMatiere(m);
              return (
                <p key={m}>
                  <b>{MATIERES.find((x) => x.id === m)?.nom}</b> : niveau {nomNiveau(niveauMatiere(m))}{p.sues ? `, ${p.sues} chose${p.sues > 1 ? "s" : ""} bien sue${p.sues > 1 ? "s" : ""}` : ""}
                </p>
              );
            })}
          </div>
        </section>
        <SuiteVerrou />
        <button type="button" onClick={retourEcole} className="bouton-jeu mt-4 w-full rounded-full py-4 font-display text-2xl">Retour à l'école</button>
      </main>
    );
  }

  const enTest = !!etape?.test;
  const reste = Math.max(0, duree - secondes);
  return (
    <main className="mx-auto max-w-xl px-3 pt-2 pb-6">
      <EnTete
        titre={enTest ? "Je regarde ce que tu sais déjà" : titre}
        onQuitter={quitter}
        fin={!enTest ? <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-black text-[#f3d48a]" aria-label="Temps restant">{Math.ceil(reste / 60)} min</span> : null}
      />
      {enTest ? (
        <p className="mt-2 text-center text-sm font-bold text-[#d9c7ff]">
          Petit test pour trouver ton niveau ({indexTest + 1} sur {plan.length}). Fais de ton mieux, ce n'est pas grave si tu ne sais pas !
        </p>
      ) : (
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-[#f3d48a] transition-all" style={{ width: `${Math.min(100, (secondes / duree) * 100)}%` }} />
        </div>
      )}
      {etape ? <QuestionVue key={numero} q={etape.q} repondu={reponse} onRepondre={repondre} /> : <p className="mt-6 text-center">Plus de question pour l'instant.</p>}
      {etape ? <PetitSignal q={etape.q} /> : null}
      {reponse && etape ? (
        <Resultat
          juste={reponse.juste}
          texte={
            <>
              {!reponse.juste && etape.q.solution ? (
                <span className="block font-extrabold">
                  La réponse : {etape.q.solution}
                </span>
              ) : null}
              {enTest ? null : <span>{etape.q.aide}</span>}
            </>
          }
          suite={continuer}
          libelle={secondes >= duree && !enTest ? "Terminer" : "Suivante"}
        />
      ) : null}
    </main>
  );
}

/** Le tout petit « ? » : signaler une erreur dans cette question (la liste va dans le Coin des parents). */
function PetitSignal({ q }: { q: Question }) {
  const [etat, setEtat] = useState<"rien" | "demande" | "fait">("rien");
  useEffect(() => setEtat("rien"), [q]);
  if (etat === "fait") return <p className="mt-3 text-center text-xs font-bold text-[#d9c7ff]">Merci ! Un parent verra ce message dans le Coin des parents.</p>;
  if (etat === "demande")
    return (
      <div className="mx-auto mt-3 flex max-w-xs items-center justify-center gap-2 text-xs font-bold">
        <span>Il y a une erreur dans cette question ?</span>
        <button type="button" onClick={() => { signalerQuestion(q); setEtat("fait"); }} className="rounded-full bg-card px-3 py-1.5 font-extrabold text-[#2a1c14]">Oui</button>
        <button type="button" onClick={() => setEtat("rien")} className="rounded-full bg-white/15 px-3 py-1.5 font-extrabold">Non</button>
      </div>
    );
  return (
    <div className="mt-3 flex justify-end">
      <button type="button" onClick={() => setEtat("demande")} aria-label="Signaler une erreur dans cette question" className="grid size-7 place-items-center rounded-full bg-white/15 text-sm font-black text-white/80">?</button>
    </div>
  );
}

// ---------------------------------------------------------------- une question
function BoutonEcouter({ q }: { q: Question }) {
  if (!q.dire || !voixPossible()) return null;
  const d = q.dire;
  return (
    <button type="button" onClick={() => (d.langue === "en" ? direAnglais(d.texte) : dire(d.texte))} className="mx-auto mt-3 flex min-h-12 items-center gap-2 rounded-full bg-teal px-5 font-extrabold text-white">
      <LuVolume2 className="size-5" aria-hidden="true" />
      {q.texte ? "Écouter le texte" : "Réécouter"}
    </button>
  );
}

function AideVoixAnglaise({ q }: { q: Question }) {
  if (q.dire?.langue !== "en") return null;
  return <p className="mt-1 text-center text-[11px] text-[#d9c7ff]">Tu n'entends rien en anglais ? Un adulte peut installer la voix anglaise dans les réglages de la tablette (synthèse vocale).</p>;
}

function QuestionVue({ q, repondu, onRepondre }: { q: Question; repondu: { juste: boolean; donne: string } | null; onRepondre: (juste: boolean, donne: string) => void }) {
  const [saisie, setSaisie] = useState("");
  const [choisi, setChoisi] = useState<number | null>(null);
  const champ = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if ((q.type === "saisie" || q.type === "dictee") && !repondu) champ.current?.focus({ preventScroll: true });
  }, [q, repondu]);
  const valider = () => {
    if (!saisie.trim() || repondu) return;
    onRepondre(reponseJuste(q, saisie), saisie.trim());
  };
  const pasDeVoix = q.type === "dictee" && !voixPossible();
  return (
    <section className="apparait mt-4">
      {q.texte ? (
        <div className="max-h-[40vh] overflow-y-auto rounded-2xl bg-[#fffaf0] px-4 py-3 text-[17px] leading-relaxed text-[#2a1c14] shadow-inner">
          <p className="mb-1 font-display text-lg">{q.sous}</p>
          <p>{q.texte}</p>
        </div>
      ) : null}
      {q.couleur ? <span className="mx-auto mt-2 block size-24 rounded-3xl ring-4 ring-white/70" style={{ background: q.couleur }} aria-hidden="true" /> : null}
      <div className="mx-auto mt-4 max-w-md px-2 text-center">
        <p className="font-display text-[1.6rem] leading-tight text-white">
          <Gras texte={q.enonce} />
        </p>
        {q.sous && !q.texte && !(q.dire && q.dire.langue === "en" && q.sous === q.dire.texte && !repondu && q.type === "choix" && q.enonce.startsWith("Écoute")) ? (
          <p className={`mt-1.5 font-bold ${q.dire?.langue === "en" && q.sous === q.dire.texte ? "font-display text-2xl text-[#bff0b8]" : "text-sm text-[#d9c7ff]"}`}>{q.sous}</p>
        ) : null}
        {pasDeVoix ? <p className="mt-1 text-sm font-bold text-[#ffd0d0]">Pas de voix sur cet appareil : un adulte peut lire le mot à voix haute.</p> : null}
      </div>
      <BoutonEcouter q={q} />
      <AideVoixAnglaise q={q} />

      {q.type === "choix" && q.choix ? (
        <ul className={`mt-4 grid gap-2.5 ${q.choix.some((c) => c.length > 18) ? "grid-cols-1" : "grid-cols-2"}`}>
          {q.choix.map((c, i) => {
            const etat = !repondu ? "neutre" : i === q.bon ? "juste" : i === choisi ? "faux" : "autre";
            return (
              <li key={i}>
                <button
                  type="button"
                  disabled={!!repondu}
                  onClick={() => {
                    setChoisi(i);
                    onRepondre(i === q.bon, c);
                  }}
                  className={`min-h-14 w-full rounded-2xl px-3 py-2.5 text-center font-display text-xl leading-tight shadow-[0_6px_14px_rgba(0,0,0,.35)] ${
                    etat === "juste" ? "bg-[#3fbf5f] text-white" : etat === "faux" ? "bg-[#e2453c] text-white" : etat === "autre" ? "bg-card/50 text-[#2a1c14]/60" : "bg-card text-[#2a1c14]"
                  }`}
                >
                  {c}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}

      {q.type === "saisie" || q.type === "dictee" ? (
        <form
          className="mt-4 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            valider();
          }}
        >
          <input
            ref={champ}
            value={saisie}
            onChange={(e) => setSaisie(e.target.value)}
            disabled={!!repondu}
            inputMode={q.clavier === "chiffres" ? "decimal" : "text"}
            autoCapitalize="off"
            autoCorrect="off"
            autoComplete="off"
            spellCheck={false}
            aria-label="Ta réponse"
            placeholder="Ta réponse"
            className={`min-h-14 min-w-0 flex-1 rounded-2xl border-4 bg-white px-4 text-center font-display text-2xl text-[#2a1c14] ${repondu ? (repondu.juste ? "border-[#3fbf5f]" : "border-[#e2453c]") : "border-[#e8c98a]"}`}
          />
          {!repondu ? (
            <button type="submit" disabled={!saisie.trim()} className="bouton-jeu min-h-14 shrink-0 rounded-2xl px-5 font-display text-xl disabled:opacity-40">
              Valider
            </button>
          ) : null}
        </form>
      ) : null}

      {q.type === "tracer" && q.modele ? <Tracer modele={q.modele} desactive={!!repondu} onFini={(juste) => onRepondre(juste, juste ? "bien tracé" : "à refaire")} /> : null}
    </section>
  );
}

// ---------------------------------------------------------------- le défi des tables : 1 minute
function DefiTables() {
  useModeJeu();
  const niveau = niveauMatiere("maths");
  const [phase, setPhase] = useState<"avant" | "jeu" | "fin">("avant");
  const [calc, setCalc] = useState(() => calculTable(hasard, niveau));
  const [saisie, setSaisie] = useState("");
  const [score, setScore] = useState(0);
  const [erreurs, setErreurs] = useState(0);
  const [reste, setReste] = useState(60);
  const champ = useRef<HTMLInputElement>(null);
  const ancienRecord = useMemo(() => recordTables(), []);
  useCompteurEcole(phase === "jeu");
  const debutCalc = useRef(Date.now());
  useEffect(() => {
    debutCalc.current = Date.now();
  }, [calc]);
  const quitter = useCallback(() => retourEcole(), []);
  useQuitterPartie(phase === "jeu", quitter);

  useEffect(() => {
    if (phase !== "jeu") return;
    const t = window.setInterval(() => setReste((s) => s - 1), 1000);
    return () => window.clearInterval(t);
  }, [phase]);
  useEffect(() => {
    if (phase === "jeu" && reste <= 0) {
      setPhase("fin");
      noterRecord(score);
      if (score >= 12) {
        sons.victoire();
        plumeFete();
      }
    }
  }, [reste, phase, score]);
  useEffect(() => {
    if (phase === "jeu") champ.current?.focus({ preventScroll: true });
  }, [phase, calc]);

  function valider() {
    if (!saisie.trim()) return;
    signalerActivite();
    noterFait(calc.a, calc.b, Number(saisie) === calc.p, Date.now() - debutCalc.current);
    if (Number(saisie) === calc.p) {
      setScore((s) => s + 1);
      sons.bonne();
    } else {
      setErreurs((e) => e + 1);
      sons.mauvaise();
    }
    setSaisie("");
    setCalc(calculTable(hasard, niveau));
  }

  return (
    <main className="mx-auto max-w-xl px-3 pt-2 pb-6">
      <EnTete titre="Le défi des tables" onQuitter={quitter} />
      {phase === "avant" ? (
        <section className="mt-6 text-center">
          <p className="font-display text-2xl">Le plus de calculs justes en 1 minute !</p>
          <p className="mt-2 font-bold text-[#d9c7ff]">À la fin du CE2, on vise 12 calculs justes en 1 minute.{ancienRecord ? ` Ton record : ${ancienRecord}.` : ""}</p>
          <button type="button" onClick={() => setPhase("jeu")} className="bouton-jeu mt-6 w-full rounded-full py-4 font-display text-2xl">C'est parti !</button>
        </section>
      ) : phase === "jeu" ? (
        <section className="mt-4 text-center">
          <p className="font-display text-xl text-[#f3d48a]">{reste} s · {score} juste{score > 1 ? "s" : ""}</p>
          <p className="mt-6 font-display text-6xl text-white">{calc.a} × {calc.b}</p>
          <form className="mx-auto mt-6 flex max-w-xs gap-2" onSubmit={(e) => { e.preventDefault(); valider(); }}>
            <input ref={champ} value={saisie} onChange={(e) => setSaisie(e.target.value.replace(/\D/g, ""))} inputMode="numeric" aria-label="Ta réponse" className="min-h-16 min-w-0 flex-1 rounded-2xl border-4 border-[#e8c98a] bg-white text-center font-display text-4xl text-[#2a1c14]" />
            <button type="submit" className="bouton-jeu min-h-16 rounded-2xl px-5 font-display text-xl">OK</button>
          </form>
        </section>
      ) : (
        <section className="apparait mt-6 rounded-[1.6rem] bg-card px-5 py-6 text-center text-[#2a1c14]">
          <p className="font-display text-3xl">{score} calcul{score > 1 ? "s" : ""} juste{score > 1 ? "s" : ""} !</p>
          <p className="mt-2 font-bold">{score >= 12 ? "Objectif du CE2 atteint, bravo !" : `Encore ${12 - score} pour atteindre l'objectif du CE2. Tu vas y arriver !`}</p>
          {score > ancienRecord ? <p className="mt-1 font-extrabold text-[#8d4e1f]">Nouveau record !</p> : null}
          {erreurs ? <p className="mt-1 text-sm">{erreurs} erreur{erreurs > 1 ? "s" : ""} : les tables reviennent dans tes séances pour s'entraîner.</p> : null}
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button type="button" onClick={() => { setScore(0); setErreurs(0); setReste(60); setPhase("jeu"); }} className="bouton-jeu rounded-full py-3 font-display text-xl">Rejouer</button>
            <button type="button" onClick={quitter} className="rounded-full bg-[#2a1650] py-3 font-display text-xl text-[#f3d48a]">L'école</button>
          </div>
        </section>
      )}
    </main>
  );
}
