// L'écriture attachée : Léonie repasse au doigt (ou au stylet) sur le modèle, sur des lignes de cahier.
// Le modèle utilise l'écriture scolaire française (police Playwrite FR Trad, licence libre SIL OFL).
import type { Competence } from "@/lib/ecole";

const MINUSCULES = "abcdefghijklmnopqrstuvwxyz".split("");
const MAJUSCULES = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const MOTS_COURTS = ["le", "la", "un", "une", "et", "chat", "loup", "ours", "lion", "rat", "lit", "nid", "île", "été", "mer", "ami", "oie", "pie", "lama", "zèbre"];
const MOTS_CE2 = ["chouette", "renard", "hibou", "girafe", "lapin", "oiseau", "souris", "tortue", "baleine", "écureuil", "toujours", "beaucoup", "maintenant", "aujourd'hui", "Plume", "Léonie"];

function tracer(id: string, n: 1 | 2 | 3, nom: string, modeles: string[]): Competence {
  return {
    id,
    matiere: "ecriture",
    nom,
    n,
    items: modeles,
    gen: (_r, item) => ({
      cle: `${id}|${item}`,
      comp: id,
      matiere: "ecriture",
      type: "tracer",
      enonce: modeles === MINUSCULES || modeles === MAJUSCULES ? `Écris la lettre « ${item} »` : `Écris le mot « ${item} »`,
      sous: "Repasse sur le modèle avec ton doigt, sans lever le doigt si tu peux.",
      modele: item,
      aide: "Commence en haut, suis bien la forme grise, et reste entre les lignes. Sur ton cahier, entraîne-toi aussi avec un crayon !",
      solution: item,
    }),
  };
}

export const COMP_ECRITURE: Competence[] = [
  tracer("e-minuscules", 1, "Les lettres attachées", MINUSCULES),
  tracer("e-mots-courts", 1, "Petits mots attachés", MOTS_COURTS),
  tracer("e-majuscules", 2, "Les majuscules", MAJUSCULES),
  tracer("e-mots", 2, "Mots attachés", MOTS_CE2),
];
