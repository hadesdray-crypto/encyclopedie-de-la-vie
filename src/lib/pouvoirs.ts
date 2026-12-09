// « Mon livre des pouvoirs » : chaque chose bien apprise débloque un « pouvoir », avec ce qu'elle permet
// de faire dans la vraie vie (« Maintenant que tu connais la table de 7, tu peux… »).
// Les études sur la motivation montrent qu'on apprend mieux quand on voit à quoi ça sert,
// surtout si l'enfant dit elle-même à quoi ça lui servira : Plume lui pose donc la question.
// Tout reste sur l'appareil.
import { bilanCompetences, competences, jourActuel, type Matiere } from "@/lib/ecole";

export type Pouvoir = { id: string; titre: string; texte: string; j: number; usage?: string };
const CLE = "leonie-pouvoirs";

const TABLES: Record<number, string> = {
  1: "N'importe quel nombre fois 1 reste le même : 1 × 1 000 = 1 000. Facile, même avec des nombres géants !",
  2: "Tu peux compter les yeux d'un groupe d'animaux sans les compter un par un : 9 chouettes ont 18 yeux.",
  3: "Un triangle a 3 côtés : avec 8 triangles, tu sais tout de suite qu'il y a 24 côtés.",
  4: "Un loup a 4 pattes : une meute de 7 loups a 28 pattes. Tu le sais sans compter !",
  5: "Les aiguilles d'une horloge avancent de 5 minutes en 5 minutes : tu peux lire l'heure plus vite.",
  6: "Un insecte a 6 pattes : 9 fourmis ont 54 pattes. Tu peux le vérifier comme une vraie scientifique !",
  7: "Une semaine a 7 jours : 5 semaines, c'est 35 jours. Tu peux calculer dans combien de jours arrivent les vacances !",
  8: "Une araignée a 8 pattes : 6 araignées ont 48 pattes. Et une pieuvre a 8 bras !",
  9: "Astuce de pro : les chiffres d'un résultat de la table de 9 font toujours 9 ensemble (9 × 7 = 63, et 6 + 3 = 9). Tu peux vérifier tes calculs toute seule !",
  10: "Fois 10, on ajoute un zéro : 7 pièces de 10 centimes font 70 centimes. Tu peux compter ton argent en un clin d'œil.",
};
const COMPETENCES: Record<string, string> = {
  "m-heures": "Tu peux lire l'heure toute seule, et savoir quand commence ton dessin animé.",
  "m-durees": "Tu peux calculer combien de temps dure un film ou un trajet.",
  "m-monnaie": "Tu peux compter ton argent et vérifier qu'on te rend la bonne monnaie.",
  "m-division": "Tu peux partager des bonbons équitablement entre tes amis.",
  "m-division-reste": "Tu peux partager, et savoir combien il en reste quand ça ne tombe pas juste.",
  "m-fractions-1": "Tu peux partager une pizza ou un gâteau en parts égales.",
  "m-fractions-2": "Tu peux comprendre « un quart d'heure » ou « trois quarts du gâteau ».",
  "m-mesures": "Tu peux suivre une recette de cuisine et mesurer comme une vraie scientifique.",
  "m-perimetre": "Tu peux calculer la longueur de la clôture d'un jardin ou d'un enclos.",
  "m-grands-nombres": "Tu peux lire les grands nombres des animaux : une grande baleine bleue pèse plus de 100 000 kilos !",
  "m-nombres-2": "Tu peux lire et écrire les nombres jusqu'à 10 000.",
  "m-problemes-2": "Tu peux résoudre des problèmes de la vraie vie avec des multiplications.",
  "m-problemes-3": "Tu peux résoudre des problèmes en plusieurs étapes, comme un vrai détective.",
  "m-multiplication": "Tu peux multiplier de grands nombres, en posant l'opération.",
  "m-tab-add": "Tu fais les additions de tête, sans compter sur tes doigts.",
};
const PAR_MATIERE: Record<Matiere, string> = {
  maths: "Avec ça, tu peux résoudre des problèmes de la vraie vie : compter, partager, mesurer.",
  francais: "Avec ça, tu peux écrire des histoires et des messages que tout le monde comprend.",
  anglais: "Avec ça, tu peux comprendre des enfants d'autres pays, et ils peuvent te comprendre.",
  ecriture: "Avec ça, tu écris joliment, comme les grands.",
};
export const USAGES = ["Pour l'école", "Pour la vie de tous les jours", "Pour mes animaux et mes explorations"];

function lire(): Pouvoir[] {
  try {
    return JSON.parse(localStorage.getItem(CLE) || "[]");
  } catch {
    return [];
  }
}
function ecrire(l: Pouvoir[]) {
  try {
    localStorage.setItem(CLE, JSON.stringify(l));
  } catch {
    /* rien */
  }
  abonnes.forEach((f) => f());
}
const abonnes = new Set<() => void>();
export function abonnerPouvoirs(f: () => void) {
  abonnes.add(f);
  return () => {
    abonnes.delete(f);
  };
}
export const mesPouvoirs = () => lire();

// Les pouvoirs qui viennent d'être gagnés et pas encore montrés.
const aMontrer: Pouvoir[] = [];
export const prochainAMontrer = () => aMontrer[0] ?? null;
export function montre() {
  aMontrer.shift();
  abonnes.forEach((f) => f());
}

function debloquer(p: Omit<Pouvoir, "j">) {
  const l = lire();
  if (l.some((x) => x.id === p.id)) return;
  const nouveau = { ...p, j: jourActuel() };
  ecrire([nouveau, ...l]);
  aMontrer.push(nouveau);
  abonnes.forEach((f) => f());
}
export function noterUsage(id: string, usage: string) {
  ecrire(lire().map((x) => (x.id === id ? { ...x, usage } : x)));
}

export function pouvoirTable(t: number) {
  debloquer({ id: `table-${t}`, titre: `La table de ${t}, par cœur`, texte: `Maintenant que tu connais la table de ${t} par cœur… ${TABLES[t]}` });
  const toutes = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].every((n) => lire().some((x) => x.id === `table-${n}`));
  if (toutes)
    debloquer({
      id: "tables-toutes",
      titre: "Toutes les tables, par cœur !",
      texte: "Tu connais toutes les tables de multiplication par cœur ! Maintenant tu peux poser de grandes multiplications et faire des divisions. À l'école, on les apprend sur plusieurs années : toi, tu as travaillé et tu y es arrivée.",
    });
}

/** Après une réponse : si cette compétence est maintenant bien sue (6 réponses ou plus, 85 % justes), un pouvoir. */
export function verifierCompetence(idComp: string) {
  if (idComp.startsWith("m-tables")) return; // les tables ont leurs propres pouvoirs, une table à la fois
  const b = bilanCompetences().find((x) => x.c.id === idComp);
  if (!b || b.ok + b.ko < 6 || b.ok / (b.ok + b.ko) < 0.85) return;
  const c = competences().find((x) => x.id === idComp);
  if (!c) return;
  const texte = COMPETENCES[c.id] ? `Maintenant que tu sais ça… ${COMPETENCES[c.id]}` : `Maintenant que tu sais ça… ${PAR_MATIERE[c.matiere]}`;
  debloquer({ id: `comp-${c.id}`, titre: c.nom, texte });
}
