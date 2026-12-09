// « Mes cours de l'école » : Léonie prend ses leçons en photo, et Plume l'aide à les comprendre.
// - Sur l'appareil, sans Internet : Plume lit le texte de la photo à voix haute et fabrique un petit quiz à trous.
// - Avec Internet, si un parent l'a permis : Plume explique le cours étape par étape, les mots difficiles,
//   un quiz, et répond aux questions de Léonie (sans faire les exercices à sa place).
// Les cours sont rangés sur la tablette : on peut en garder beaucoup, les renommer, les trier et les supprimer.
import { useEffect, useMemo, useRef, useState } from "react";
import { LuCamera, LuChevronLeft, LuImage, LuTrash2, LuVolume2 } from "react-icons/lu";
import { voixPossible } from "@/components/voix";
import {
  MATIERES_COURS,
  abonnerCours,
  enBase64,
  modifierCours,
  nouveauCours,
  quizHorsLigne,
  supprimerCours,
  tousLesCours,
  unCours,
  type Cours,
  type MatiereCours,
  type QuizCours,
} from "@/lib/cours";
import { expliquerCours, iaPossible, questionPlume, reglageIA, type Message } from "@/lib/ia-plume";
import { lireTextePhoto } from "@/lib/ocr";
import { APRES_ERREUR, encourager } from "@/lib/encouragements";
import { signalerActivite, useCompteurEcole } from "@/lib/verrou-ecole";
import { dire, taire } from "@/lib/parole";
import { definirEcran, plumeDit, plumeFete } from "@/lib/plume";
import { sons } from "@/lib/sons";
import { peutRevenir } from "@/lib/routeur";

type CoursComplet = Cours;

function retour() {
  taire();
  if (peutRevenir()) window.history.back();
  else window.location.replace("#/ecole");
}
function EnTete({ titre }: { titre: string }) {
  return (
    <header className="sticky top-0 z-30 -mx-3 flex items-center gap-2 bg-[#120c2c]/90 px-3 py-1.5 backdrop-blur">
      <p className="min-w-0 flex-1 truncate font-display text-lg text-[#f3d48a]">{titre}</p>
      <button type="button" onClick={retour} className="inline-flex min-h-10 items-center gap-1 rounded-full bg-card px-3.5 text-sm font-extrabold text-[#2a1c14]">
        <LuChevronLeft className="size-5" aria-hidden="true" /> Retour
      </button>
    </header>
  );
}
const nomMatiere = (m: MatiereCours) => MATIERES_COURS.find((x) => x.id === m)?.nom ?? "Autre";
function useImage(b?: Blob) {
  const url = useMemo(() => (b ? URL.createObjectURL(b) : ""), [b]);
  useEffect(() => () => (url ? URL.revokeObjectURL(url) : undefined), [url]);
  return url;
}

export function MesCours({ id }: { id?: string | null }) {
  useEffect(() => {
    definirEcran({
      id: "ecole-cours",
      titre: "Mes cours de l'école",
      etapes: [
        "Prends ta leçon en photo, bien à plat, avec de la lumière.",
        "Plume peut te la lire à voix haute, et te faire un petit quiz pour vérifier que tu as compris.",
        "Si un parent l'a permis, Plume peut aussi t'expliquer le cours étape par étape et répondre à tes questions.",
        "Tous tes cours restent rangés ici. Tu peux les renommer, les trier par matière et les relire quand tu veux.",
      ],
    });
    return () => definirEcran(null);
  }, []);
  return id ? <FicheCours id={id} /> : <ListeCours />;
}

// ---------------------------------------------------------------- la liste
type Tri = "recents" | "anciens" | "matiere" | "titre";
function ListeCours() {
  const [liste, setListe] = useState<Cours[] | null>(null);
  const [tri, setTri] = useState<Tri>("recents");
  const [filtre, setFiltre] = useState<MatiereCours | "tout">("tout");
  const [occupe, setOccupe] = useState(false);
  const [erreur, setErreur] = useState("");
  useEffect(() => {
    const charger = () => tousLesCours().then(setListe).catch(() => setListe([]));
    charger();
    return abonnerCours(charger);
  }, []);

  async function ajouter(f?: File | null) {
    if (!f) return;
    setOccupe(true);
    setErreur("");
    try {
      const c = await nouveauCours(f, filtre === "tout" ? "autre" : filtre);
      sons.bonne();
      window.location.hash = `#/ecole?mode=cours&id=${c.id}`;
    } catch {
      setErreur("La photo n'a pas pu être enregistrée. On réessaie ?");
    } finally {
      setOccupe(false);
    }
  }

  const affiches = useMemo(() => {
    const l = (liste ?? []).filter((c) => filtre === "tout" || c.matiere === filtre);
    const par: Record<Tri, (a: Cours, b: Cours) => number> = {
      recents: (a, b) => b.date - a.date,
      anciens: (a, b) => a.date - b.date,
      matiere: (a, b) => nomMatiere(a.matiere).localeCompare(nomMatiere(b.matiere), "fr") || b.date - a.date,
      titre: (a, b) => a.titre.localeCompare(b.titre, "fr"),
    };
    return [...l].sort(par[tri]);
  }, [liste, tri, filtre]);

  return (
    <main className="mx-auto max-w-xl px-3 pt-2 pb-8">
      <EnTete titre="Mes cours de l'école" />
      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <label className={`bouton-jeu flex min-h-20 cursor-pointer flex-col items-center justify-center rounded-[1.2rem] px-2 text-center font-display text-lg ${occupe ? "pointer-events-none opacity-50" : ""}`}>
          <LuCamera className="size-7" aria-hidden="true" />
          Prendre en photo
          <input type="file" accept="image/*" capture="environment" className="sr-only" onChange={(e) => { ajouter(e.target.files?.[0]); e.target.value = ""; }} />
        </label>
        <label className={`flex min-h-20 cursor-pointer flex-col items-center justify-center rounded-[1.2rem] bg-card px-2 text-center font-display text-lg text-[#2a1c14] ${occupe ? "pointer-events-none opacity-50" : ""}`}>
          <LuImage className="size-7" aria-hidden="true" />
          Choisir une photo
          <input type="file" accept="image/*" className="sr-only" onChange={(e) => { ajouter(e.target.files?.[0]); e.target.value = ""; }} />
        </label>
      </div>
      {occupe ? <p className="mt-2 text-center font-bold">Je range ta photo…</p> : null}
      {erreur ? <p className="mt-2 text-center font-bold text-[#ffd0d0]">{erreur}</p> : null}
      <p className="mt-2 text-center text-xs font-bold text-[#d9c7ff]">Conseil : la feuille bien à plat, avec de la lumière, sans ombre.</p>

      <div className="mt-4 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Matière">
        {[{ id: "tout" as const, nom: "Tout" }, ...MATIERES_COURS].map((m) => (
          <button key={m.id} type="button" role="radio" aria-checked={filtre === m.id} onClick={() => setFiltre(m.id)} className={`min-h-9 rounded-full px-3 text-sm font-extrabold ${filtre === m.id ? "bg-[#f3d48a] text-[#2a1650]" : "bg-white/10"}`}>{m.nom}</button>
        ))}
      </div>
      <label className="mt-2 flex items-center gap-2 text-sm font-bold">
        Ranger par :
        <select value={tri} onChange={(e) => setTri(e.target.value as Tri)} className="rounded-xl bg-card px-2 py-1.5 font-extrabold text-[#2a1c14]">
          <option value="recents">les plus récents</option>
          <option value="anciens">les plus anciens</option>
          <option value="matiere">matière</option>
          <option value="titre">titre (A à Z)</option>
        </select>
      </label>

      {liste === null ? <p className="mt-6 text-center">Un instant…</p> : !affiches.length ? (
        <p className="mt-6 rounded-2xl bg-white/10 px-4 py-3 text-center font-bold">{liste.length ? "Aucun cours dans cette matière." : "Pas encore de cours. Prends ta première leçon en photo !"}</p>
      ) : (
        <ul className="mt-3 grid grid-cols-2 gap-2.5">
          {affiches.map((c) => <CarteCours key={c.id} c={c} />)}
        </ul>
      )}
    </main>
  );
}

function CarteCours({ c }: { c: Cours }) {
  const url = useImage(c.image);
  return (
    <li>
      <a href={`#/ecole?mode=cours&id=${c.id}`} className="block overflow-hidden rounded-[1.2rem] bg-card text-[#2a1c14] shadow-[0_6px_14px_rgba(0,0,0,.35)]">
        <img src={url} alt="" className="h-28 w-full object-cover" />
        <span className="block px-2.5 pt-1.5 font-display text-base leading-tight">{c.titre}</span>
        <span className="block px-2.5 pb-2 text-[11px] font-bold opacity-80">{nomMatiere(c.matiere)} · {new Date(c.date).toLocaleDateString("fr-FR")}{c.analyse || c.texte ? " · lu par Plume" : ""}</span>
      </a>
    </li>
  );
}

// ---------------------------------------------------------------- un cours
function FicheCours({ id }: { id: string }) {
  useCompteurEcole(true);
  const [c, setC] = useState<CoursComplet | null | undefined>(undefined);
  const [grand, setGrand] = useState(false);
  const [travail, setTravail] = useState<"" | "lecture" | "explication">("");
  const [progres, setProgres] = useState(0);
  const [erreur, setErreur] = useState("");
  const [quiz, setQuiz] = useState<QuizCours[] | null>(null);
  const [supprimer, setSupprimer] = useState(false);
  const url = useImage(c?.image);
  useEffect(() => {
    const charger = () => unCours(id).then((x) => setC((x as CoursComplet) ?? null));
    charger();
    return abonnerCours(charger);
  }, [id]);

  if (c === undefined) return <p className="py-16 text-center font-display text-2xl text-[#f0d090]">Un instant…</p>;
  if (c === null)
    return (
      <main className="mx-auto max-w-xl px-3 pt-2">
        <EnTete titre="Mes cours" />
        <p className="mt-6 text-center font-bold">Ce cours n'existe plus.</p>
      </main>
    );
  const cours = c;
  const texteCours = cours.analyse?.texte || cours.texte || "";

  async function lire() {
    signalerActivite();
    setTravail("lecture");
    setErreur("");
    setProgres(0);
    try {
      const { texte } = await lireTextePhoto(cours.image, setProgres);
      if (texte.replace(/\W/g, "").length < 15) {
        setErreur("Je n'arrive pas bien à lire cette photo. Essaie une photo plus nette, bien à plat, avec de la lumière. L'écriture à la main est difficile à lire pour moi.");
      } else {
        await modifierCours(cours.id, { texte });
        if (voixPossible()) dire(texte);
      }
    } catch {
      setErreur("La lecture n'a pas marché sur cette tablette. Réessaie, ou demande à un adulte.");
    } finally {
      setTravail("");
    }
  }

  async function expliquer() {
    signalerActivite();
    setTravail("explication");
    setErreur("");
    try {
      const analyse = await expliquerCours(await enBase64(cours.image));
      const parDefaut = /du \d{1,2} /.test(cours.titre);
      await modifierCours(cours.id, {
        analyse,
        titre: parDefaut && analyse.titre ? analyse.titre : cours.titre,
        matiere: cours.matiere === "autre" && analyse.matiere ? analyse.matiere : cours.matiere,
      });
      plumeFete();
      if (voixPossible() && analyse.resume) dire(analyse.resume);
    } catch (e) {
      setErreur(e instanceof Error && /[àéèêç]|Plume|clé|Internet/.test(e.message) ? e.message : "Plume n'a pas pu expliquer ce cours. Réessaie dans un moment.");
    } finally {
      setTravail("");
    }
  }

  function lancerQuiz() {
    signalerActivite();
    const q = cours.analyse?.quiz?.length ? cours.analyse.quiz : quizHorsLigne(texteCours);
    if (!q.length) {
      setErreur("Il faut d'abord que Plume lise ton cours pour fabriquer un quiz.");
      return;
    }
    setQuiz(q);
  }

  if (quiz) return <QuizVue cours={cours} questions={quiz} onFini={() => setQuiz(null)} />;

  const a = cours.analyse;
  const iaOk = iaPossible();
  return (
    <main className="mx-auto max-w-xl px-3 pt-2 pb-10">
      <EnTete titre={cours.titre} />
      <button type="button" onClick={() => setGrand(true)} className="mt-3 block w-full overflow-hidden rounded-[1.2rem] bg-white/5" aria-label="Voir la photo en grand">
        <img src={url} alt={`Photo du cours : ${cours.titre}`} className="max-h-72 w-full object-contain" />
      </button>
      {grand ? (
        <div role="dialog" aria-modal="true" aria-label="Photo du cours" className="fixed inset-0 z-[58] overflow-auto bg-black" onClick={() => setGrand(false)}>
          <img src={url} alt="" className="w-full" />
          <p className="sticky bottom-3 mx-auto w-max rounded-full bg-card px-4 py-2 font-extrabold text-[#2a1c14]">Toucher pour fermer</p>
        </div>
      ) : null}

      <div className="mt-3 grid grid-cols-[1fr_auto] gap-2">
        <input key={cours.titre} defaultValue={cours.titre} aria-label="Titre du cours" onBlur={(e) => e.target.value.trim() && e.target.value !== cours.titre && modifierCours(cours.id, { titre: e.target.value.trim() })} className="min-w-0 rounded-xl bg-card px-3 py-2 font-extrabold text-[#2a1c14]" />
        <select value={cours.matiere} aria-label="Matière" onChange={(e) => modifierCours(cours.id, { matiere: e.target.value as MatiereCours })} className="rounded-xl bg-card px-2 py-2 font-extrabold text-[#2a1c14]">
          {MATIERES_COURS.map((m) => <option key={m.id} value={m.id}>{m.nom}</option>)}
        </select>
      </div>

      <section className="mt-4 rounded-[1.4rem] bg-white/10 px-4 py-3">
        <p className="font-display text-xl text-[#f3d48a]">Plume t'aide</p>
        <div className="mt-2 grid gap-2">
          {iaOk ? (
            <button type="button" disabled={!!travail} onClick={expliquer} className="bouton-jeu rounded-full py-3 font-display text-xl disabled:opacity-50">
              {travail === "explication" ? "Plume réfléchit…" : a ? "Réexpliquer ce cours" : "Plume m'explique ce cours"}
            </button>
          ) : null}
          <button type="button" disabled={!!travail} onClick={lire} className={`${iaOk ? "bg-card text-[#2a1c14]" : "bouton-jeu"} rounded-full py-3 font-display text-xl disabled:opacity-50`}>
            {travail === "lecture" ? `Plume lit… ${Math.round(progres * 100)} %` : cours.texte ? "Relire la photo" : "Plume lit mon cours"}
          </button>
          <button type="button" disabled={!!travail || !texteCours} onClick={lancerQuiz} className="rounded-full bg-[#6a3fc0] py-3 font-display text-xl text-white disabled:opacity-40">Petit quiz du cours</button>
        </div>
        {travail === "lecture" ? <p className="mt-2 text-xs font-bold text-[#d9c7ff]">La première fois, ça peut prendre une minute.</p> : null}
        {!iaOk ? <p className="mt-2 text-xs font-bold text-[#d9c7ff]">{reglageIA().actif ? "Pour les explications détaillées, il faut Internet." : "Pour des explications détaillées, un parent peut allumer « Plume explique avec Internet » dans Options → Grandes personnes."}</p> : null}
        {erreur ? <p className="mt-2 rounded-xl bg-[#e2453c]/20 px-3 py-2 text-sm font-bold">{erreur}</p> : null}
      </section>

      {a ? <Explication a={a} /> : null}

      {texteCours ? (
        <section className="mt-4 rounded-[1.4rem] bg-[#fffaf0] px-4 py-3 text-[#2a1c14]">
          <div className="flex items-center justify-between gap-2">
            <p className="font-display text-xl">Le texte du cours</p>
            {voixPossible() ? <button type="button" onClick={() => { signalerActivite(); dire(texteCours); }} className="inline-flex items-center gap-1 rounded-full bg-teal px-3 py-1.5 text-sm font-extrabold text-white"><LuVolume2 className="size-4" aria-hidden="true" /> Écouter</button> : null}
          </div>
          <p className="mt-2 max-h-[40vh] overflow-y-auto whitespace-pre-line text-[16px] leading-relaxed">{texteCours}</p>
          {!a ? <p className="mt-2 text-[11px] opacity-70">Lu par Plume sur la tablette : il peut y avoir des petites erreurs de lecture.</p> : null}
        </section>
      ) : null}

      {iaOk && texteCours ? <Discussion cours={cours} texte={texteCours} /> : null}

      <div className="mt-6 text-center">
        {!supprimer ? (
          <button type="button" onClick={() => setSupprimer(true)} className="inline-flex items-center gap-1 text-sm font-extrabold underline"><LuTrash2 className="size-4" aria-hidden="true" /> Supprimer ce cours</button>
        ) : (
          <div className="rounded-2xl bg-white/10 px-3 py-3 text-sm font-bold">
            <p>Supprimer ce cours et sa photo ? On ne pourra pas le récupérer.</p>
            <div className="mt-2 flex justify-center gap-2">
              <button type="button" onClick={async () => { await supprimerCours(cours.id); retour(); }} className="rounded-full bg-[#b0124f] px-4 py-2 font-extrabold text-white">Oui, supprimer</button>
              <button type="button" onClick={() => setSupprimer(false)} className="rounded-full bg-card px-4 py-2 font-extrabold text-[#2a1c14]">Non</button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

function Explication({ a }: { a: NonNullable<Cours["analyse"]> }) {
  const tout = [a.resume, ...(a.explication ?? []), a.pouvoir].filter(Boolean).join(" ");
  return (
    <section className="apparait mt-4 rounded-[1.4rem] bg-card px-4 py-3 text-[#2a1c14]">
      <div className="flex items-center justify-between gap-2">
        <p className="font-display text-xl">Ce que Plume a compris</p>
        {voixPossible() ? <button type="button" onClick={() => { signalerActivite(); dire(tout); }} className="inline-flex items-center gap-1 rounded-full bg-teal px-3 py-1.5 text-sm font-extrabold text-white"><LuVolume2 className="size-4" aria-hidden="true" /> Écouter</button> : null}
      </div>
      {a.resume ? <p className="mt-2 font-bold">{a.resume}</p> : null}
      {a.explication?.length ? (
        <ol className="mt-2 list-decimal space-y-1.5 pl-5">
          {a.explication.map((e, i) => <li key={i}>{e}</li>)}
        </ol>
      ) : null}
      {a.mots?.length ? (
        <div className="mt-3">
          <p className="font-display text-lg">Les mots à connaître</p>
          <ul className="mt-1 space-y-1 text-sm">
            {a.mots.map((m) => <li key={m.mot}><b>{m.mot}</b> : {m.sens}</li>)}
          </ul>
        </div>
      ) : null}
      {a.pouvoir ? <p className="mt-3 rounded-xl bg-[#f3d48a]/50 px-3 py-2 font-extrabold">{a.pouvoir}</p> : null}
      <p className="mt-2 text-[11px] opacity-70">Expliqué par une intelligence artificielle : si quelque chose te semble bizarre, demande à ta maîtresse ou à un adulte.</p>
    </section>
  );
}

function Discussion({ cours, texte }: { cours: CoursComplet; texte: string }) {
  const [messages, setMessages] = useState<Message[]>(cours.discussion ?? []);
  const [q, setQ] = useState("");
  const [attend, setAttend] = useState(false);
  const [erreur, setErreur] = useState("");
  const fin = useRef<HTMLDivElement>(null);
  useEffect(() => {
    fin.current?.scrollIntoView({ block: "nearest" });
  }, [messages.length]);
  async function envoyer() {
    const question = q.trim();
    if (!question || attend) return;
    signalerActivite();
    setQ("");
    setErreur("");
    const avec = [...messages, { qui: "leonie" as const, texte: question }];
    setMessages(avec);
    setAttend(true);
    try {
      const r = await questionPlume(texte, messages, question);
      const tout = [...avec, { qui: "plume" as const, texte: r }];
      setMessages(tout);
      await modifierCours(cours.id, { discussion: tout });
      if (voixPossible()) dire(r);
    } catch (e) {
      setErreur(e instanceof Error && /[àéèêç]|Plume|clé|Internet/.test(e.message) ? e.message : "Plume n'a pas pu répondre. Réessaie dans un moment.");
    } finally {
      setAttend(false);
    }
  }
  return (
    <section className="mt-4 rounded-[1.4rem] bg-white/10 px-4 py-3">
      <p className="font-display text-xl text-[#f3d48a]">Pose une question à Plume</p>
      <div className="mt-2 max-h-[45vh] space-y-2 overflow-y-auto">
        {messages.map((m, i) => (
          <p key={i} className={`rounded-2xl px-3 py-2 text-[15px] ${m.qui === "leonie" ? "ml-8 bg-[#6a3fc0] text-white" : "mr-8 bg-card text-[#2a1c14]"}`}>{m.texte}</p>
        ))}
        {attend ? <p className="mr-8 rounded-2xl bg-card px-3 py-2 text-[#2a1c14]">Plume réfléchit…</p> : null}
        <div ref={fin} />
      </div>
      {erreur ? <p className="mt-2 text-sm font-bold text-[#ffd0d0]">{erreur}</p> : null}
      <form className="mt-2 flex gap-2" onSubmit={(e) => { e.preventDefault(); envoyer(); }}>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Je n'ai pas compris…" aria-label="Ta question" className="min-h-12 min-w-0 flex-1 rounded-2xl bg-white px-3 text-[#2a1c14]" />
        <button type="submit" disabled={!q.trim() || attend} className="bouton-jeu min-h-12 rounded-2xl px-4 font-display text-lg disabled:opacity-40">Envoyer</button>
      </form>
    </section>
  );
}

function QuizVue({ cours, questions, onFini }: { cours: Cours; questions: QuizCours[]; onFini: () => void }) {
  const [i, setI] = useState(0);
  const [choisi, setChoisi] = useState<number | null>(null);
  const [ok, setOk] = useState(0);
  const fini = i >= questions.length;
  const q = questions[i];
  useEffect(() => {
    if (q && voixPossible()) dire(q.question.replace("……", "quelque chose"));
  }, [i]);
  useEffect(() => {
    if (!fini) return;
    sons.victoire();
    plumeFete();
    modifierCours(cours.id, { quizFaits: (cours.quizFaits ?? 0) + 1, meilleur: Math.max(cours.meilleur ?? 0, ok) });
  }, [fini]);
  if (fini)
    return (
      <main className="mx-auto max-w-xl px-3 pt-2 pb-8">
        <EnTete titre={cours.titre} />
        <section className="apparait mt-6 rounded-[1.6rem] bg-card px-5 py-6 text-center text-[#2a1c14]">
          <p className="font-display text-3xl">{ok} sur {questions.length} !</p>
          <p className="mt-2 font-bold">{ok === questions.length ? "Tout juste : tu as bien travaillé ta leçon !" : "Ce que tu as raté, tu le sais maintenant : refais le quiz demain pour qu'il reste dans ta mémoire."}</p>
        </section>
        <button type="button" onClick={onFini} className="bouton-jeu mt-4 w-full rounded-full py-4 font-display text-2xl">Revenir au cours</button>
      </main>
    );
  return (
    <main className="mx-auto max-w-xl px-3 pt-2 pb-8">
      <EnTete titre={`Quiz : ${cours.titre}`} />
      <p className="mt-2 text-center text-sm font-bold text-[#d9c7ff]">Question {i + 1} sur {questions.length}</p>
      <p className="mt-3 text-center font-display text-[1.5rem] leading-tight">{q.question}</p>
      <ul className="mt-4 grid gap-2.5">
        {q.choix.map((c, k) => {
          const etat = choisi === null ? "" : k === q.bonne ? "bg-[#3fbf5f] text-white" : k === choisi ? "bg-[#e2453c] text-white" : "bg-card/50 text-[#2a1c14]/60";
          return (
            <li key={k}>
              <button
                type="button"
                disabled={choisi !== null}
                onClick={() => {
                  signalerActivite();
                  setChoisi(k);
                  if (k === q.bonne) {
                    setOk((n) => n + 1);
                    sons.bonne();
                  } else {
                    sons.mauvaise();
                    encourager(APRES_ERREUR, false);
                  }
                }}
                className={`min-h-14 w-full rounded-2xl px-3 py-2 font-display text-xl ${etat || "bg-card text-[#2a1c14]"}`}
              >
                {c}
              </button>
            </li>
          );
        })}
      </ul>
      {choisi !== null ? (
        <div className="apparait mt-3 rounded-2xl bg-white/10 px-4 py-3 text-center">
          <p className="font-bold">{q.pourquoi}</p>
          <button type="button" onClick={() => { taire(); setChoisi(null); setI(i + 1); if (choisi === q.bonne && (i + 1) % 2 === 0) plumeDit("Tu as bien lu ta leçon !", 2500); }} className="bouton-jeu mt-3 w-full rounded-full py-3 font-display text-xl">Suivante</button>
        </div>
      ) : null}
    </main>
  );
}
