// Le français de l'école de Plume (programme du cycle 2, BO n°41 du 31 octobre 2024) :
// conjugaison (présent, imparfait, futur, passé composé), grammaire, accords, homophones, mots à écrire (dictée), lecture.
import { avecChoix, unDe, melanger, type Competence, type Hasard, type Question } from "@/lib/ecole";
import { CONJUGAISONS, MOTS, NIVEAU_TEMPS, NIVEAU_VERBE } from "@/data/ecole/francais-mots";
import { ACCORDS, GRAMMAIRE, HOMOPHONES, LECTURE, type ItemChoix } from "@/data/ecole/francais-exercices";

type Temps = "present" | "imparfait" | "futur" | "passe";
const NOM_TEMPS: Record<Temps, string> = { present: "présent", imparfait: "imparfait", futur: "futur", passe: "passé composé" };
const PRONOMS = ["je", "tu", "il", "nous", "vous", "ils"];
const SUJETS_3: readonly (readonly [string, string])[] = [["il", "Le renard"], ["elle", "La chouette"], ["il", "Le hérisson"], ["elle", "La girafe"]];
const SUJETS_6: readonly (readonly [string, string])[] = [["ils", "Les lapins"], ["elles", "Les abeilles"], ["ils", "Les dauphins"], ["elles", "Les fourmis"]];
const AVEC_ETRE = new Set(["aller", "venir", "arriver", "partir", "tomber", "rester", "entrer", "naître", "sortir", "monter", "descendre"]);
const voyelle = (s: string) => /^[aeiouyéèêâîôûh]/i.test(s) && !/^h(a|i)ss/.test(s);

/** « je » devient « j' » devant une voyelle (j'ai, j'irai, j'habite). */
function avecPronom(p: string, forme: string) {
  return p === "je" && voyelle(forme) ? `j'${forme}` : `${p} ${forme}`;
}

/** Les accords possibles au passé composé avec être (allé, allée, allés, allées). */
function variantesEtre(forme: string, personne: number) {
  if (!forme.includes(" ")) return [forme];
  const [aux, part] = forme.split(" ");
  const racine = part.replace(/s$/, "").replace(/e$/, "");
  const liste = personne < 3 ? [racine, `${racine}e`] : [`${racine}s`, `${racine}es`];
  return liste.map((p) => `${aux} ${p}`);
}

// ---------------------------------------------------------------- la conjugaison : une carte par verbe, temps et personne
function conjugaison(temps: Temps): Competence {
  const id = `f-conj-${temps}`;
  const verbes = Object.keys(CONJUGAISONS).filter((v) => CONJUGAISONS[v]?.[temps]);
  const n = NIVEAU_TEMPS[temps];
  const items = verbes.flatMap((v) => [0, 1, 2, 3, 4, 5].map((p) => `${v}:${p}`));
  const c: Competence = {
    id,
    matiere: "francais",
    nom: `Conjugaison : ${NOM_TEMPS[temps]}`,
    n,
    items,
    gen: (r, item) => {
      const [verbe, ps] = item.split(":");
      const p = Number(ps);
      const formes = CONJUGAISONS[verbe][temps];
      const forme = formes[p];
      let pronom = PRONOMS[p];
      let sujetAffiche = pronom;
      if (p === 2 || p === 5) {
        const [pr, gn] = unDe(r, p === 2 ? SUJETS_3 : SUJETS_6);
        // Au passé composé avec être, on garde « il / ils » pour un accord simple ; sinon, parfois un vrai sujet (Le renard).
        if (!(temps === "passe" && AVEC_ETRE.has(verbe))) {
          pronom = pr;
          sujetAffiche = r() < 0.5 ? gn : pr;
        }
      }
      const acceptees = temps === "passe" && AVEC_ETRE.has(verbe) ? variantesEtre(forme, p) : [forme];
      const difficile = (NIVEAU_VERBE[verbe] ?? 2) >= 2 || temps === "passe" || temps === "imparfait";
      const cle = `${id}|${item}`;
      const elision = sujetAffiche === "je" && voyelle(forme);
      const debut = elision ? "j'" : `${sujetAffiche} `;
      const aide = `${NOM_TEMPS[temps].replace(/^./, (x) => x.toUpperCase())} de « ${verbe} » : ${formes.map((f, i) => avecPronom(PRONOMS[i], f)).join(", ")}.`;
      const solution = `${elision ? "j'" : sujetAffiche + " "}${forme}`;
      // Au début (verbe facile au présent ou au futur), on choisit parmi des formes ; ensuite, on écrit.
      if (!difficile && r() < 0.5) {
        const autres = melanger(r, formes.filter((f) => f !== forme));
        const { choix, bon } = avecChoix(r, forme, autres, 3);
        return { cle, comp: id, matiere: "francais", type: "choix", enonce: `${debut}___ (${verbe}, ${NOM_TEMPS[temps]})`, sous: "Choisis la bonne forme du verbe.", choix, bon, aide, solution };
      }
      return { cle, comp: id, matiere: "francais", type: "saisie", enonce: `${debut}___`, sous: `Conjugue « ${verbe} » au ${NOM_TEMPS[temps]}.`, reponses: acceptees, clavier: "texte", aide, solution };
    },
  };
  return c;
}

// ---------------------------------------------------------------- les exercices à choix (grammaire, accords, homophones)
function exercices(id: string, nom: string, liste: ItemChoix[], n: 1 | 2 | 3): Competence | null {
  const idx = liste.map((x, i) => [x, i] as const).filter(([x]) => x.n === n).map(([, i]) => String(i));
  if (!idx.length) return null;
  const c: Competence = {
    id: `${id}-${n}`,
    matiere: "francais",
    nom,
    n,
    items: idx,
    gen: (r, item) => {
      const x = liste[Number(item)];
      const ordre = melanger(r, x.choix.map((_, i) => i));
      return { cle: `${c.id}|${item}`, comp: c.id, matiere: "francais", type: "choix", enonce: x.q, choix: ordre.map((i) => x.choix[i]), bon: ordre.indexOf(x.bon), aide: x.aide, solution: x.choix[x.bon] };
    },
  };
  return c;
}

// ---------------------------------------------------------------- la dictée de mots : Plume dit le mot dans une phrase, Léonie l'écrit
function dictee(n: 1 | 2 | 3): Competence {
  const id = `f-dictee-${n}`;
  const idx = MOTS.map((m, i) => [m, i] as const).filter(([m]) => m.n === n).map(([, i]) => String(i));
  const c: Competence = {
    id,
    matiere: "francais",
    nom: n === 1 ? "Dictée : mots faciles" : n === 2 ? "Dictée : mots du CE2" : "Dictée : mots difficiles",
    n,
    items: idx,
    gen: (_r, item) => {
      const m = MOTS[Number(item)];
      const astuce = m.sorte === "invariable" ? "C'est un mot invariable : il s'écrit toujours pareil, il faut l'apprendre par cœur." : "Regarde bien le mot, épelle-le dans ta tête, puis cache-le et écris-le.";
      return {
        cle: `${id}|${item}`,
        comp: id,
        matiere: "francais",
        type: "dictee",
        enonce: "Écoute Plume et écris le mot.",
        sous: m.phrase.replace(new RegExp(`(^|[^\\p{L}])(${m.mot.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})(?=[^\\p{L}]|$)`, "iu"), "$1……"),
        dire: { texte: `Écris : ${m.mot}. ${m.phrase} Écris : ${m.mot}.`, langue: "fr" },
        reponses: [m.mot],
        clavier: "texte",
        aide: `Le mot s'écrit : ${m.mot}. ${astuce}`,
        solution: m.mot,
      };
    },
  };
  return c;
}

// ---------------------------------------------------------------- la lecture : un petit texte, puis une question
function lecture(n: 1 | 2 | 3): Competence | null {
  const items = LECTURE.flatMap((t, i) => (t.n === n ? t.questions.map((_, k) => `${i}:${k}`) : []));
  if (!items.length) return null;
  const id = `f-lecture-${n}`;
  const c: Competence = {
    id,
    matiere: "francais",
    nom: "Lire et comprendre",
    n,
    items,
    gen: (r, item) => {
      const [i, k] = item.split(":").map(Number);
      const t = LECTURE[i];
      const x = t.questions[k];
      const ordre = melanger(r, x.choix.map((_, j) => j));
      return { cle: `${id}|${item}`, comp: id, matiere: "francais", type: "choix", enonce: x.q, sous: t.titre, texte: t.texte, dire: { texte: `${t.titre}. ${t.texte}`, langue: "fr" }, choix: ordre.map((j) => x.choix[j]), bon: ordre.indexOf(x.bon), aide: x.aide, solution: x.choix[x.bon] };
    },
  };
  return c;
}

const NIVEAUX = [1, 2, 3] as const;
export const COMP_FRANCAIS: Competence[] = [
  ...(["present", "futur", "imparfait", "passe"] as Temps[]).map(conjugaison),
  ...NIVEAUX.map((n) => exercices("f-grammaire", "Grammaire", GRAMMAIRE, n)),
  ...NIVEAUX.map((n) => exercices("f-accords", "Les accords", ACCORDS, n)),
  ...NIVEAUX.map((n) => exercices("f-homophones", "Les mots qui se prononcent pareil", HOMOPHONES, n)),
  ...NIVEAUX.map(dictee),
  ...NIVEAUX.map(lecture),
].filter((c): c is Competence => !!c && (!c.items || c.items.length > 0));

/** Pour les tests. */
export const _questions = (r: Hasard) => COMP_FRANCAIS.map((c) => c.gen(r, c.items ? c.items[0] : c.id) as Question);
