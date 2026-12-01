// L'anglais de l'école de Plume (cycle 2 : surtout écouter, comprendre et reconnaître des mots familiers).
// Plume dit le mot en anglais (voix anglaise de l'appareil), Léonie choisit ce qu'il veut dire, ou l'inverse.
import { avecChoix, type Competence } from "@/lib/ecole";
import { PHRASES, THEMES, VOCABULAIRE } from "@/data/ecole/anglais";

function vocabulaire(n: 1 | 2 | 3): Competence | null {
  const idx = VOCABULAIRE.map((m, i) => [m, i] as const).filter(([m]) => m.n === n).map(([, i]) => String(i));
  if (!idx.length) return null;
  const id = `a-mots-${n}`;
  return {
    id,
    matiere: "anglais",
    nom: n === 1 ? "Premiers mots d'anglais" : n === 2 ? "Mots d'anglais du CE2" : "Mots d'anglais pour aller plus loin",
    n,
    items: idx,
    gen: (r, item) => {
      const m = VOCABULAIRE[Number(item)];
      const memeTheme = VOCABULAIRE.filter((x) => x.theme === m.theme && x.en !== m.en);
      const autres = (memeTheme.length >= 3 ? memeTheme : VOCABULAIRE.filter((x) => x.en !== m.en)).slice();
      const cle = `${id}|${item}`;
      const aide = `« ${m.en} » veut dire « ${m.fr} ». (${THEMES[m.theme] ?? ""})`;
      const t = r();
      if (m.couleur && t < 0.5) {
        const { choix, bon } = avecChoix(r, m.en, autres.map((x) => x.en));
        return { cle, comp: id, matiere: "anglais", type: "choix", enonce: "What colour is it?", sous: "Quelle est cette couleur en anglais ?", couleur: m.couleur, dire: { texte: "What colour is it?", langue: "en" }, choix, bon, aide, solution: m.en };
      }
      if (t < 0.6) {
        const { choix, bon } = avecChoix(r, m.fr, autres.map((x) => x.fr));
        return { cle, comp: id, matiere: "anglais", type: "choix", enonce: "Écoute Plume. Que veut dire ce mot ?", sous: m.en, dire: { texte: m.en, langue: "en" }, choix, bon, aide, solution: m.fr };
      }
      const { choix, bon } = avecChoix(r, m.en, autres.map((x) => x.en));
      return { cle, comp: id, matiere: "anglais", type: "choix", enonce: `Comment dit-on « ${m.fr} » en anglais ?`, choix, bon, aide, solution: m.en, dire: undefined };
    },
  };
}

function phrases(n: 1 | 2 | 3): Competence | null {
  const idx = PHRASES.map((p, i) => [p, i] as const).filter(([p]) => p.n === n).map(([, i]) => String(i));
  if (!idx.length) return null;
  const id = `a-phrases-${n}`;
  return {
    id,
    matiere: "anglais",
    nom: "Petites phrases en anglais",
    n,
    items: idx,
    gen: (r, item) => {
      const p = PHRASES[Number(item)];
      const { choix, bon } = avecChoix(r, p.fr, PHRASES.filter((x) => x.en !== p.en).map((x) => x.fr), 3);
      return { cle: `${id}|${item}`, comp: id, matiere: "anglais", type: "choix", enonce: "Écoute Plume. Que veut dire cette phrase ?", sous: p.en, dire: { texte: p.en, langue: "en" }, choix, bon, aide: `« ${p.en} » veut dire « ${p.fr} »`, solution: p.fr };
    },
  };
}

const NIVEAUX = [1, 2, 3] as const;
export const COMP_ANGLAIS: Competence[] = [...NIVEAUX.map(vocabulaire), ...NIVEAUX.map(phrases)].filter((c): c is Competence => !!c);
