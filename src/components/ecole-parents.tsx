// L'école de Plume, côté parents : allumer ou éteindre, la montrer sur l'accueil, la classe, la durée,
// les matières, le niveau (trop facile / trop dur) et le carnet de progrès.
import "@/data/ecole";
import { useEffect, useState } from "react";
import {
  MATIERES,
  NOMS_CLASSE,
  abonnerEcole,
  ajusterNiveau,
  bilanCompetences,
  effacerSignalementsEcole,
  questionsSignalees,
  changerReglages,
  erreursEcole,
  joursEcole,
  jourActuel,
  niveauMatiere,
  nomNiveau,
  progresMatiere,
  reglagesEcole,
  remettreAZero,
} from "@/lib/ecole";
import { MINUTES_POSSIBLES, changerVerrou, reglageVerrou } from "@/lib/verrou-ecole";
import { CLE_INTEGREE, changerIA, reglageIA } from "@/lib/ia-plume";

function Choix<T extends string | number>({ valeurs, valeur, nom, onChoix, libelle }: { valeurs: readonly T[]; valeur: T; nom: string; onChoix: (v: T) => void; libelle: (v: T) => string }) {
  return (
    <div className="mt-1.5 flex flex-wrap gap-1.5" role="radiogroup" aria-label={nom}>
      {valeurs.map((v) => (
        <button key={String(v)} type="button" role="radio" aria-checked={valeur === v} onClick={() => onChoix(v)} className={`min-h-9 rounded-full px-3 font-extrabold ${valeur === v ? "bg-[#8d4e1f] text-white" : "bg-white/60"}`}>
          {libelle(v)}
        </button>
      ))}
    </div>
  );
}

function Interrupteur({ oui, onChange, children }: { oui: boolean; onChange: (v: boolean) => void; children: string }) {
  return (
    <button type="button" role="switch" aria-checked={oui} onClick={() => onChange(!oui)} className="mt-1.5 flex w-full items-center justify-between gap-3 rounded-2xl bg-white/60 px-3 py-2 text-left font-extrabold">
      <span>{children}</span>
      <span className={`relative inline-block h-7 w-12 shrink-0 rounded-full transition ${oui ? "bg-[#3f9f5f]" : "bg-[#b9a993]"}`}>
        <span className={`absolute top-1 size-5 rounded-full bg-white transition-all ${oui ? "left-6" : "left-1"}`} />
      </span>
    </button>
  );
}

export function EcoleParents() {
  const [, forcer] = useState(0);
  useEffect(() => abonnerEcole(() => forcer((n) => n + 1)), []);
  const r = reglagesEcole();
  const [carnet, setCarnet] = useState(false);
  const [confirmer, setConfirmer] = useState(false);
  return (
    <div className="mb-4 rounded-2xl bg-white/40 px-3 py-3">
      <p className="font-display text-lg">L'école de Plume</p>
      <p className="text-xs opacity-80">Des exercices courts d'après les programmes officiels (maths, français, anglais, écriture attachée). Ils s'adaptent au niveau de l'enfant et font revoir ce qu'elle oublie. Tout reste sur cet appareil.</p>
      <Interrupteur oui={r.actif} onChange={(v) => changerReglages({ actif: v })}>École de Plume allumée</Interrupteur>
      {r.actif ? (
        <>
          <Interrupteur oui={r.accueil} onChange={(v) => changerReglages({ accueil: v })}>La montrer sur l'accueil</Interrupteur>
          <ReglagesVerrou />
          <p className="mt-3 font-extrabold">Classe</p>
          <Choix valeurs={[1, 2, 3] as const} valeur={r.classe} nom="Classe" onChoix={(v) => changerReglages({ classe: v })} libelle={(v) => NOMS_CLASSE[v]} />
          <p className="mt-3 font-extrabold">Durée d'une séance</p>
          <Choix valeurs={[5, 10, 15] as const} valeur={r.duree} nom="Durée d'une séance" onChoix={(v) => changerReglages({ duree: v })} libelle={(v) => `${v} min`} />
          <p className="mt-1 text-xs opacity-80">Le temps passé à l'école compte dans le temps d'écran par jour.</p>
          <p className="mt-3 font-extrabold">Matières</p>
          {MATIERES.map((m) => (
            <Interrupteur key={m.id} oui={r.matieres[m.id]} onChange={(v) => changerReglages({ matieres: { ...r.matieres, [m.id]: v } })}>
              {m.nom}
            </Interrupteur>
          ))}
          <p className="mt-3 font-extrabold">Niveau actuel</p>
          <p className="text-xs opacity-80">Il change tout seul selon les réponses (on vise environ 85 % de bonnes réponses). Vous pouvez l'ajuster.</p>
          {MATIERES.filter((m) => r.matieres[m.id]).map((m) => (
            <div key={m.id} className="mt-1.5 flex items-center gap-2 rounded-2xl bg-white/60 px-3 py-2">
              <span className="min-w-0 flex-1 text-sm">
                <b>{m.nom}</b> : {nomNiveau(niveauMatiere(m.id))}
              </span>
              <button type="button" onClick={() => ajusterNiveau(m.id, -0.5)} className="rounded-full bg-white px-2.5 py-1 text-xs font-extrabold">Trop dur</button>
              <button type="button" onClick={() => ajusterNiveau(m.id, 0.5)} className="rounded-full bg-white px-2.5 py-1 text-xs font-extrabold">Trop facile</button>
            </div>
          ))}
          <ReglagesIA />
          <button type="button" onClick={() => setCarnet((c) => !c)} className="bouton-bois mt-3 w-full rounded-full px-4 py-2 font-extrabold">{carnet ? "Fermer le carnet de progrès" : "Voir le carnet de progrès"}</button>
          {carnet ? <CarnetProgres /> : null}
          {confirmer ? (
            <div className="mt-3 rounded-2xl bg-white/70 px-3 py-2 text-sm">
              <p className="font-extrabold">Effacer tous les progrès de l'école ? Les réglages restent.</p>
              <div className="mt-2 flex gap-2">
                <button type="button" onClick={() => { remettreAZero(); setConfirmer(false); }} className="rounded-full bg-[#b0124f] px-3 py-1.5 font-extrabold text-white">Oui, effacer</button>
                <button type="button" onClick={() => setConfirmer(false)} className="rounded-full bg-white px-3 py-1.5 font-extrabold">Non</button>
              </div>
            </div>
          ) : (
            <button type="button" onClick={() => setConfirmer(true)} className="mt-2 text-xs font-extrabold underline">Remettre les progrès à zéro</button>
          )}
        </>
      ) : null}
    </div>
  );
}

function CarnetProgres() {
  const j = jourActuel();
  const jours = joursEcole().filter((x) => x.j > j - 7);
  const minutes = Math.round(jours.reduce((a, x) => a + x.s, 0) / 60);
  const ok = jours.reduce((a, x) => a + x.ok, 0);
  const ko = jours.reduce((a, x) => a + x.ko, 0);
  const seances = jours.filter((x) => x.seance).length;
  const bilan = bilanCompetences().map((b) => ({ ...b, taux: b.ok / (b.ok + b.ko) }));
  const forts = bilan.filter((b) => b.ok + b.ko >= 4 && b.taux >= 0.85).sort((a, b) => b.taux - a.taux).slice(0, 6);
  const aRevoir = bilan.filter((b) => b.ok + b.ko >= 3 && b.taux < 0.7).sort((a, b) => a.taux - b.taux).slice(0, 6);
  const erreurs = erreursEcole().slice(0, 12);
  return (
    <div className="mt-3 space-y-3 text-sm">
      <div className="rounded-2xl bg-white/60 px-3 py-2">
        <p className="font-extrabold">Les 7 derniers jours</p>
        <p>{seances} séance{seances > 1 ? "s" : ""} complète{seances > 1 ? "s" : ""} · {minutes} min · {ok} bonne{ok > 1 ? "s" : ""} réponse{ok > 1 ? "s" : ""} sur {ok + ko}{ok + ko ? ` (${Math.round((ok / (ok + ko)) * 100)} %)` : ""}</p>
        <div className="mt-1.5 space-y-0.5">
          {MATIERES.map((m) => {
            const p = progresMatiere(m.id);
            return (
              <p key={m.id}>
                {m.nom} : {p.sues} bien su{p.sues > 1 ? "s" : ""} sur {p.total} (déjà vus : {p.vues})
              </p>
            );
          })}
        </div>
      </div>
      {forts.length ? (
        <div className="rounded-2xl bg-white/60 px-3 py-2">
          <p className="font-extrabold">Points forts</p>
          {forts.map((b) => <p key={b.c.id}>{b.c.nom} ({NOMS_CLASSE[b.c.n]}) : {Math.round(b.taux * 100)} %</p>)}
        </div>
      ) : null}
      {aRevoir.length ? (
        <div className="rounded-2xl bg-white/60 px-3 py-2">
          <p className="font-extrabold">À revoir ensemble</p>
          {aRevoir.map((b) => <p key={b.c.id}>{b.c.nom} ({NOMS_CLASSE[b.c.n]}) : {Math.round(b.taux * 100)} %</p>)}
        </div>
      ) : null}
      {erreurs.length ? (
        <div className="rounded-2xl bg-white/60 px-3 py-2">
          <p className="font-extrabold">Dernières erreurs</p>
          {erreurs.map((e, i) => (
            <p key={i} className="border-t border-black/10 py-1 first:border-0">
              {e.enonce} — réponse donnée : « {e.donne} », bonne réponse : « {e.solution} »
            </p>
          ))}
        </div>
      ) : null}
      {questionsSignalees().length ? (
        <div className="rounded-2xl bg-white/60 px-3 py-2">
          <p className="font-extrabold">Questions signalées par l'enfant</p>
          <p className="text-xs opacity-80">Avec le petit « ? ». À transmettre au Concepteur pour correction (l'adresse d'envoi est à compléter).</p>
          {questionsSignalees().map((x) => (
            <p key={x.cle} className="border-t border-black/10 py-1 first:border-0">{x.enonce} — réponse attendue : « {x.solution} »</p>
          ))}
          <button type="button" onClick={effacerSignalementsEcole} className="mt-1 text-xs font-extrabold underline">Effacer la liste</button>
        </div>
      ) : null}
      {!jours.length && !erreurs.length ? <p className="opacity-80">Rien encore : le carnet se remplit après la première séance.</p> : null}
    </div>
  );
}

/** L'entraînement obligatoire avant d'ouvrir l'encyclopédie. */
function ReglagesVerrou() {
  const [v, setV] = useState(reglageVerrou);
  const changer = (x: Partial<typeof v>) => {
    changerVerrou(x);
    setV(reglageVerrou());
  };
  return (
    <div className="mt-3 rounded-2xl bg-white/50 px-3 py-2">
      <p className="font-extrabold">Entraînement avant de jouer</p>
      <p className="text-xs opacity-80">Chaque jour, l'encyclopédie s'ouvre après quelques minutes d'exercices (temps actif : seulement quand l'enfant répond). L'enfant choisit par quoi commencer : séance du jour, tables, cours. Vous pouvez ouvrir sans exercice pour la journée avec votre code.</p>
      <Interrupteur oui={v.actif} onChange={(x) => changer({ actif: x })}>Exercices obligatoires chaque jour</Interrupteur>
      {v.actif ? <Choix valeurs={MINUTES_POSSIBLES} valeur={v.minutes as (typeof MINUTES_POSSIBLES)[number]} nom="Minutes d'exercice par jour" onChoix={(m) => changer({ minutes: m })} libelle={(m) => `${m} min`} /> : null}
    </div>
  );
}

/** Plume explique les cours photographiés, avec Internet (Google Gemini, offre gratuite, clé du parent). */
function ReglagesIA() {
  const [r, setR] = useState(reglageIA);
  const [cle, setCle] = useState(r.cle);
  const changer = (x: Partial<typeof r>) => {
    changerIA(x);
    setR(reglageIA());
  };
  return (
    <div className="mt-3 rounded-2xl bg-white/50 px-3 py-2">
      <p className="font-extrabold">Plume explique avec Internet (cours en photo)</p>
      <p className="text-xs opacity-80">Sans Internet, Plume lit le texte d'une photo de cours sur la tablette et fabrique un petit quiz. Avec cette option, la photo du cours est envoyée à Google Gemini (intelligence artificielle, offre gratuite) pour une explication étape par étape, un quiz et des réponses aux questions de l'enfant. Rien d'autre n'est envoyé. Évitez les photos où figure le nom de l'enfant. Sur l'offre gratuite, Google peut utiliser les envois pour améliorer ses produits.</p>
      <Interrupteur oui={r.actif} onChange={(x) => changer({ actif: x })}>Permettre à Plume d'expliquer avec Internet</Interrupteur>
      {r.actif && CLE_INTEGREE ? <p className="mt-1 text-xs font-extrabold">La clé est déjà dans l'application : rien d'autre à faire. Si un jour Plume dit que la clé n'est pas bonne, collez-en une nouvelle ci-dessous.</p> : null}
      {r.actif ? (
        <>
          <p className="mt-2 text-xs font-extrabold">{CLE_INTEGREE ? "Remplacer la clé (seulement si besoin)" : "Clé gratuite Google"} (créée sur aistudio.google.com/apikey avec un compte Google, sans carte bancaire)</p>
          <div className="mt-1 flex gap-2">
            <input value={cle === CLE_INTEGREE ? "" : cle} onChange={(e) => setCle(e.target.value)} placeholder="Coller la clé ici" aria-label="Clé Google Gemini" autoComplete="off" spellCheck={false} className="min-w-0 flex-1 rounded-xl bg-white px-2 py-1.5 text-sm" />
            <button type="button" onClick={() => changer({ cle: cle.trim() })} className="rounded-full bg-[#8d4e1f] px-3 py-1.5 text-sm font-extrabold text-white">Enregistrer</button>
          </div>
          <p className="mt-1 text-xs">{r.cle && r.cle !== CLE_INTEGREE ? "Clé enregistrée sur cette tablette." : CLE_INTEGREE ? "" : "Pas encore de clé."}</p>
        </>
      ) : null}
    </div>
  );
}
