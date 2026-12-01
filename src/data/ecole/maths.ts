// Les maths de l'école de Plume, d'après le programme du cycle 2 (BO n°41 du 31 octobre 2024) :
// nombres jusqu'à 10 000, calcul mental, tables, opérations, fractions, mesures, monnaie, durées, géométrie, problèmes.
// n = 1 : attendus du CE1 ; n = 2 : CE2 ; n = 3 : CM1 (pour aller plus loin).
// Les questions sont fabriquées à chaque fois (toujours nouvelles), sauf les tables, qui se mémorisent une par une.
import { avecChoix, entier, melanger, unDe, type Competence, type Hasard, type Question } from "@/lib/ecole";

// ---------------------------------------------------------------- les nombres en lettres (orthographe de 1990, enseignée à l'école : des traits d'union partout)
const UNITES = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "douze", "treize", "quatorze", "quinze", "seize", "dix-sept", "dix-huit", "dix-neuf"];
const DIZAINES = ["", "dix", "vingt", "trente", "quarante", "cinquante", "soixante", "soixante", "quatre-vingt", "quatre-vingt"];
function moinsDeCent(n: number): string {
  if (n < 20) return UNITES[n];
  const d = Math.floor(n / 10);
  const u = n % 10;
  if (d === 7 || d === 9) {
    const reste = n - (d === 7 ? 60 : 80);
    const lien = d === 7 && reste === 11 ? "-et-" : "-";
    return `${DIZAINES[d]}${lien}${UNITES[reste]}`;
  }
  if (u === 0) return d === 8 ? "quatre-vingts" : DIZAINES[d];
  if (u === 1 && d !== 8) return `${DIZAINES[d]}-et-un`;
  return `${DIZAINES[d]}-${UNITES[u]}`;
}
function moinsDeMille(n: number, finale: boolean): string {
  const c = Math.floor(n / 100);
  const r = n % 100;
  const parties: string[] = [];
  if (c > 0) parties.push(c === 1 ? "cent" : `${UNITES[c]}-cent${r === 0 && finale ? "s" : ""}`);
  if (r > 0 || c === 0) parties.push(moinsDeCent(r));
  let texte = parties.join("-");
  // « quatre-vingts » perd son s s'il est suivi de « mille ».
  if (!finale && texte.endsWith("quatre-vingts")) texte = texte.slice(0, -1);
  return texte;
}
export function enLettres(n: number): string {
  if (n === 0) return "zéro";
  const milliers = Math.floor(n / 1000);
  const reste = n % 1000;
  const parties: string[] = [];
  if (milliers > 0) parties.push(milliers === 1 ? "mille" : `${moinsDeMille(milliers, false)}-mille`);
  if (reste > 0) parties.push(moinsDeMille(reste, true));
  return parties.join("-");
}
/** 12 345 : les espaces entre les classes, comme à l'école. */
export function ecrire(n: number) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}
const virgule = (n: number) => String(Math.round(n * 100) / 100).replace(".", ",");

// ---------------------------------------------------------------- de quoi raconter des problèmes
const ANIMAUX_PLURIEL = ["chouettes", "renards", "lapins", "écureuils", "hérissons", "pingouins", "koalas", "dauphins", "zèbres", "girafes"];
const PRENOMS = ["Léo", "Inès", "Noé", "Jade", "Tom", "Lina", "Sami", "Zoé"];

// ---------------------------------------------------------------- fabriquer une question
function q(c: { id: string; n: 1 | 2 | 3 }, cle: string, champs: Omit<Question, "cle" | "comp" | "matiere">): Question {
  return { cle, comp: c.id, matiere: "maths", ...champs };
}
function saisie(c: { id: string; n: 1 | 2 | 3 }, enonce: string, resultat: number | string, aide: string, sous?: string): Question {
  const rep = typeof resultat === "number" ? String(resultat) : resultat;
  return q(c, c.id, { type: "saisie", enonce, sous, reponses: [rep, rep.replace(/\s/g, "")], clavier: "chiffres", aide, solution: rep });
}
function choix(c: { id: string; n: 1 | 2 | 3 }, enonce: string, bonne: string, autres: string[], aide: string, r: Hasard, sous?: string): Question {
  const { choix: liste, bon } = avecChoix(r, bonne, autres);
  return q(c, c.id, { type: "choix", enonce, sous, choix: liste, bon, aide, solution: bonne });
}
const voisins = (r: Hasard, n: number, ecarts = [1, 2, 10, -1, -2, -10]) => melanger(r, ecarts).map((e) => String(n + e)).filter((s) => Number(s) >= 0);

// ---------------------------------------------------------------- les tables de multiplication (une carte par calcul)
function tables(id: string, n: 1 | 2 | 3, nom: string, tablesListe: number[]): Competence {
  const items = tablesListe.flatMap((a) => [2, 3, 4, 5, 6, 7, 8, 9, 10].map((b) => `${a}x${b}`));
  const c: Competence = {
    id,
    matiere: "maths",
    nom,
    n,
    items,
    gen: (r, item) => {
      const [a, b] = item.split("x").map(Number);
      const cle = `${id}|${item}`;
      const [x, y] = r() < 0.5 ? [a, b] : [b, a];
      const produit = a * b;
      // Dans les deux sens (programme) : 7 × 8 = ?, ou 7 × ? = 56, ou 56 = 7 × ?.
      const sens = n === 1 ? 0 : entier(r, 0, 3);
      const astuce = a === 9 || b === 9 ? " Astuce pour la table de 9 : × 10, puis on enlève une fois le nombre." : a === 5 || b === 5 ? " Dans la table de 5, les résultats finissent par 0 ou 5." : "";
      if (sens === 1) return q(c, cle, { type: "saisie", enonce: `${x} × … = ${produit}`, sous: "Quel nombre manque ?", reponses: [String(y)], clavier: "chiffres", aide: `${x} × ${y} = ${produit}.${astuce}`, solution: String(y) });
      if (sens === 2) return q(c, cle, { type: "saisie", enonce: `${produit} = ${x} × …`, sous: "Quel nombre manque ?", reponses: [String(y)], clavier: "chiffres", aide: `${produit} = ${x} × ${y}.${astuce}`, solution: String(y) });
      return q(c, cle, { type: "saisie", enonce: `${x} × ${y} = …`, reponses: [String(produit)], clavier: "chiffres", aide: `${x} × ${y} = ${produit}.${astuce}`, solution: String(produit) });
    },
  };
  return c;
}

/** Les calculs du défi des tables (12 en 1 minute, l'objectif officiel de fin de CE2). */
export function calculTable(r: Hasard, niveau: number) {
  const liste = niveau < 2 ? [2, 3, 4, 5] : [2, 3, 4, 5, 6, 7, 8, 9];
  const a = unDe(r, liste);
  const b = entier(r, 2, 9);
  return r() < 0.5 ? { a, b, p: a * b } : { a: b, b: a, p: a * b };
}

// ---------------------------------------------------------------- toutes les compétences de maths
function comp(id: string, n: 1 | 2 | 3, nom: string, fab: (c: { id: string; n: 1 | 2 | 3 }, r: Hasard) => Question): Competence {
  const base = { id, n };
  return { id, matiere: "maths", nom, n, gen: (r) => fab(base, r) };
}

export const COMP_MATHS: Competence[] = [
  // ----- les tables
  tables("m-tables-a", 1, "Tables de 2, 3, 4 et 5", [2, 3, 4, 5]),
  tables("m-tables-b", 2, "Tables de 6, 7, 8 et 9", [6, 7, 8, 9]),

  // ----- calcul mental
  comp("m-tab-add", 1, "Tables d'addition", (c, r) => {
    const a = entier(r, 2, 9);
    const b = entier(r, 2, 9);
    return r() < 0.5 ? saisie(c, `${a} + ${b} = …`, a + b, `${a} + ${b} = ${a + b}. Astuce : on complète d'abord jusqu'à 10.`) : saisie(c, `${a} + … = ${a + b}`, b, `${a} + ${b} = ${a + b}.`, "Quel nombre manque ?");
  }),
  comp("m-doubles", 1, "Doubles et moitiés", (c, r) => {
    if (r() < 0.5) {
      const a = unDe(r, [6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 25, 30, 40, 50]);
      return saisie(c, `Le double de ${a} = …`, a * 2, `Le double, c'est 2 fois : ${a} + ${a} = ${a * 2}.`);
    }
    const a = entier(r, 3, 20) * 2;
    return saisie(c, `La moitié de ${a} = …`, a / 2, `La moitié, c'est partager en 2 parts égales : ${a / 2} + ${a / 2} = ${a}.`);
  }),
  comp("m-mental-1", 1, "Additions et soustractions dans la tête", (c, r) => {
    const a = entier(r, 12, 79);
    const b = entier(r, 3, 19);
    return r() < 0.5 ? saisie(c, `${a} + ${b} = …`, a + b, `${a} + ${b} = ${a + b}. On peut ajouter les dizaines, puis les unités.`) : saisie(c, `${a + b} − ${b} = …`, a, `${a + b} − ${b} = ${a}.`);
  }),
  comp("m-mental-2", 2, "Calcul malin : + 9, + 19, − 9…", (c, r) => {
    const a = entier(r, 25, 480);
    const b = unDe(r, [8, 9, 18, 19, 28, 29, 38, 39]);
    if (r() < 0.6) return saisie(c, `${a} + ${b} = …`, a + b, `Pour ajouter ${b}, on ajoute ${Math.ceil(b / 10) * 10}, puis on enlève ${Math.ceil(b / 10) * 10 - b} : ${a + b}.`);
    const s = unDe(r, [9, 19, 29, 39]);
    return saisie(c, `${a + s} − ${s} = …`, a, `Pour enlever ${s}, on enlève ${s + 1}, puis on ajoute 1.`);
  }),
  comp("m-fois-10", 2, "Multiplier par 10 et par 100", (c, r) => {
    const a = entier(r, 2, 99);
    const k = r() < 0.6 ? 10 : 100;
    return saisie(c, `${a} × ${k} = …`, a * k, `Multiplier par ${k}, c'est changer la valeur des chiffres : les unités deviennent des ${k === 10 ? "dizaines" : "centaines"}. ${a} × ${k} = ${ecrire(a * k)}.`);
  }),
  comp("m-dizaines-x", 2, "Multiplier des dizaines", (c, r) => {
    const a = entier(r, 2, 9);
    const b = entier(r, 2, 9) * 10;
    return saisie(c, `${a} × ${b} = …`, a * b, `${a} × ${b / 10} = ${(a * b) / 10}, donc ${a} × ${b} = ${a * b} (${(a * b) / 10} dizaines).`);
  }),

  // ----- les nombres
  comp("m-nombres-1", 1, "Les nombres jusqu'à 1 000", (c, r) => {
    const n = entier(r, 101, 999);
    if (r() < 0.5) return saisie(c, `Écris en chiffres : **${enLettres(n)}**`, n, `${enLettres(n)} s'écrit ${n}.`);
    return choix(c, `Combien de dizaines y a-t-il dans ${n} en tout ?`, String(Math.floor(n / 10)), [String(Math.floor(n / 100)), String(Math.floor(n / 10) % 10), String(n % 10), String(Math.floor(n / 10) + 1)], `Dans ${n}, il y a ${Math.floor(n / 10)} dizaines en tout (et ${n % 10} unité${n % 10 > 1 ? "s" : ""}).`, r);
  }),
  comp("m-nombres-2", 2, "Les nombres jusqu'à 10 000", (c, r) => {
    const n = entier(r, 1001, 9999);
    const t = entier(r, 0, 2);
    if (t === 0) return saisie(c, `Écris en chiffres : **${enLettres(n)}**`, ecrire(n), `${enLettres(n)} s'écrit ${ecrire(n)}.`);
    if (t === 1) {
      const fausses = [enLettres(n + 100), enLettres(n - 10 > 1000 ? n - 10 : n + 10), enLettres(Number(String(n).split("").reverse().join("")) || n + 1)];
      return choix(c, `Comment s'écrit **${ecrire(n)}** en lettres ?`, enLettres(n), fausses, `${ecrire(n)} se lit ${enLettres(n)}.`, r);
    }
    const rang = unDe(r, ["milliers", "centaines", "dizaines", "unités"] as const);
    const chiffres = String(n).split("").map(Number);
    const bon = chiffres[{ milliers: 0, centaines: 1, dizaines: 2, unites: 3, unités: 3 }[rang]];
    return choix(c, `Dans ${ecrire(n)}, quel est le chiffre des ${rang} ?`, String(bon), chiffres.map(String), `${ecrire(n)} : ${chiffres[0]} millier${chiffres[0] > 1 ? "s" : ""}, ${chiffres[1]} centaine${chiffres[1] > 1 ? "s" : ""}, ${chiffres[2]} dizaine${chiffres[2] > 1 ? "s" : ""}, ${chiffres[3]} unité${chiffres[3] > 1 ? "s" : ""}.`, r);
  }),
  comp("m-comparer", 2, "Comparer et ranger", (c, r) => {
    const a = entier(r, 1000, 9999);
    let b = entier(r, 1000, 9999);
    if (r() < 0.5) b = Number(String(a).slice(0, 2) + String(b).slice(2));
    if (a === b) b = a + 1;
    const signe = a < b ? "<" : ">";
    return choix(c, `${ecrire(a)} … ${ecrire(b)}`, signe, ["<", ">", "="], `On compare d'abord les milliers, puis les centaines, puis les dizaines. ${ecrire(a)} ${signe} ${ecrire(b)}.`, r, "Quel signe faut-il mettre ?");
  }),
  comp("m-grands-nombres", 3, "Les grands nombres", (c, r) => {
    const n = entier(r, 10001, 999999);
    return saisie(c, `Écris en chiffres : **${enLettres(n)}**`, ecrire(n), `${enLettres(n)} s'écrit ${ecrire(n)}. On sépare les classes par un espace.`);
  }),

  // ----- opérations posées
  comp("m-addition", 2, "Additions posées", (c, r) => {
    const a = entier(r, 1200, 6800);
    const b = entier(r, 250, 2999);
    return saisie(c, `${ecrire(a)} + ${ecrire(b)} = …`, ecrire(a + b), `On pose l'addition en alignant les unités, et on n'oublie pas les retenues : ${ecrire(a + b)}.`, "Tu peux poser le calcul sur une feuille.");
  }),
  comp("m-soustraction", 2, "Soustractions posées", (c, r) => {
    const a = entier(r, 2000, 9800);
    const b = entier(r, 300, a - 500);
    return saisie(c, `${ecrire(a)} − ${ecrire(b)} = …`, ecrire(a - b), `On pose la soustraction en alignant les unités. Vérifie : ${ecrire(a - b)} + ${ecrire(b)} = ${ecrire(a)}.`, "Tu peux poser le calcul sur une feuille.");
  }),
  comp("m-multiplication", 2, "Multiplications posées", (c, r) => {
    const a = entier(r, 12, 399);
    const b = entier(r, 3, 9);
    return saisie(c, `${a} × ${b} = …`, ecrire(a * b), `On multiplie les unités, puis les dizaines, puis les centaines, avec les retenues : ${a} × ${b} = ${ecrire(a * b)}.`, "Tu peux poser le calcul sur une feuille.");
  }),
  comp("m-multiplication-2", 3, "Multiplier par un nombre à 2 chiffres", (c, r) => {
    const a = entier(r, 12, 99);
    const b = entier(r, 12, 49);
    return saisie(c, `${a} × ${b} = …`, ecrire(a * b), `${a} × ${b} = ${a} × ${b % 10} + ${a} × ${b - (b % 10)} = ${a * (b % 10)} + ${a * (b - (b % 10))} = ${ecrire(a * b)}.`, "Pose le calcul sur une feuille.");
  }),
  comp("m-division", 2, "Partager : la division", (c, r) => {
    const b = entier(r, 2, 9);
    const k = entier(r, 2, 9);
    if (r() < 0.5) return saisie(c, `${b * k} ÷ ${b} = …`, k, `${b} × ${k} = ${b * k}, donc ${b * k} ÷ ${b} = ${k}. La division est l'inverse de la multiplication.`);
    const animaux = unDe(r, ANIMAUX_PLURIEL);
    return saisie(c, `${b * k} ${animaux} se rangent en ${b} groupes égaux. Combien de ${animaux} dans chaque groupe ?`, k, `${b * k} ÷ ${b} = ${k}, car ${b} × ${k} = ${b * k}.`);
  }),
  comp("m-division-reste", 3, "Division avec un reste", (c, r) => {
    const b = entier(r, 3, 9);
    const k = entier(r, 3, 12);
    const reste = entier(r, 1, b - 1);
    const a = b * k + reste;
    return saisie(c, `${a} œufs dans des boîtes de ${b}. Combien de boîtes pleines ?`, k, `${b} × ${k} = ${b * k}, il reste ${reste} œuf${reste > 1 ? "s" : ""}. Donc ${k} boîtes pleines.`);
  }),

  // ----- les fractions
  comp("m-fractions-1", 1, "Moitié, tiers, quart", (c, r) => {
    const [nom, d] = unDe(r, [["la moitié", 2], ["le tiers", 3], ["le quart", 4]] as const);
    const total = d * entier(r, 2, 6);
    return saisie(c, `Combien vaut ${nom} de ${total} ?`, total / d, `${nom.replace(/^l[ae] /, "").replace(/^l'/, "")} : on partage ${total} en ${d} parts égales. ${total} ÷ ${d} = ${total / d}.`);
  }),
  comp("m-fractions-2", 2, "Les fractions", (c, r) => {
    const t = entier(r, 0, 2);
    const d = entier(r, 3, 12);
    if (t === 0) {
      const n = entier(r, 1, d - 1);
      return choix(c, `Une tarte est coupée en ${d} parts égales. Le renard en mange ${n}. Quelle fraction de la tarte a-t-il mangée ?`, `${n}/${d}`, [`${d}/${n}`, `${n}/${d + 1}`, `${d - n}/${d}`, `1/${d}`], `${n} parts sur ${d} : c'est ${n}/${d}. Le nombre du bas dit en combien de parts on a coupé.`, r);
    }
    if (t === 1) {
      const a = entier(r, 1, d - 1);
      let b = entier(r, 1, d - 1);
      if (a === b) b = a === 1 ? 2 : a - 1;
      const signe = a < b ? "<" : ">";
      return choix(c, `${a}/${d} … ${b}/${d}`, signe, ["<", ">", "="], `Même nombre de parts : celle qui en prend le plus est la plus grande. ${a}/${d} ${signe} ${b}/${d}.`, r, "Quel signe faut-il mettre ?");
    }
    const a = entier(r, 1, d - 2);
    const b = entier(r, 1, d - 1 - a);
    return choix(c, `${a}/${d} + ${b}/${d} = …`, `${a + b}/${d}`, [`${a + b}/${d * 2}`, `${a * b}/${d}`, `${a + b + 1}/${d}`], `Les parts ont la même taille : on additionne les nombres du haut. ${a} + ${b} = ${a + b}, donc ${a + b}/${d}.`, r);
  }),
  comp("m-fractions-egales", 3, "Fractions égales et dixièmes", (c, r) => {
    const k = entier(r, 2, 5);
    const [n, d] = unDe(r, [[1, 2], [1, 3], [1, 4], [3, 4], [2, 3]] as const);
    return saisie(c, `${n}/${d} = …/${d * k}`, n * k, `On multiplie le haut et le bas par ${k} : ${n}/${d} = ${n * k}/${d * k}.`, "Quel nombre manque ?");
  }),

  // ----- mesures, monnaie, durées
  comp("m-mesures", 2, "Longueurs, masses, contenances", (c, r) => {
    const t = entier(r, 0, 4);
    if (t === 0) {
      const m = entier(r, 2, 9);
      return saisie(c, `${m} m = … cm`, m * 100, `1 m = 100 cm, donc ${m} m = ${m * 100} cm.`);
    }
    if (t === 1) {
      const kg = entier(r, 2, 9);
      return saisie(c, `${kg} kg = … g`, ecrire(kg * 1000), `1 kg = 1 000 g, donc ${kg} kg = ${ecrire(kg * 1000)} g.`);
    }
    if (t === 2) {
      const l = entier(r, 2, 6);
      return saisie(c, `${l} L = … cL`, l * 100, `1 L = 100 cL, donc ${l} L = ${l * 100} cL.`);
    }
    if (t === 3) {
      const km = entier(r, 2, 9);
      return saisie(c, `${km} km = … m`, ecrire(km * 1000), `1 km = 1 000 m, donc ${km} km = ${ecrire(km * 1000)} m.`);
    }
    const [objet, bonne, autres] = unDe(r, [
      ["Une girafe adulte mesure environ…", "5 m", ["5 cm", "5 km", "50 m"]],
      ["Un éléphant pèse environ…", "5 t", ["5 kg", "5 g", "50 g"]],
      ["Une coccinelle mesure environ…", "6 mm", ["6 m", "6 km", "60 cm"]],
      ["Une baignoire contient environ…", "150 L", ["150 cL", "15 cL", "1 500 L"]],
      ["Une souris pèse environ…", "20 g", ["20 kg", "2 t", "200 kg"]],
      ["Un verre d'eau contient environ…", "20 cL", ["20 L", "2 L", "200 L"]],
    ] as const);
    return choix(c, objet, bonne, [...autres], `La bonne unité : ${bonne}. Imagine l'objet pour choisir une mesure qui a du sens.`, r);
  }),
  comp("m-monnaie", 2, "La monnaie", (c, r) => {
    const prix = entier(r, 120, 980) / 100;
    const donne = prix < 5 ? 5 : 10;
    const rendu = Math.round((donne - prix) * 100) / 100;
    if (r() < 0.5) return saisie(c, `Un livre sur les oiseaux coûte ${virgule(prix)} €. Tu donnes ${donne} €. Combien te rend-on ?`, virgule(rendu), `${donne} − ${virgule(prix)} = ${virgule(rendu)} €. Astuce : on complète jusqu'à l'euro suivant, puis jusqu'à ${donne} €.`, "Écris le prix avec une virgule, par exemple 2,50.");
    const a = entier(r, 110, 690) / 100;
    const b = entier(r, 110, 390) / 100;
    return saisie(c, `Une peluche hérisson à ${virgule(a)} € et un crayon à ${virgule(b)} €. Combien en tout ?`, virgule(a + b), `${virgule(a)} + ${virgule(b)} = ${virgule(a + b)} €. On additionne les euros, puis les centimes (100 centimes = 1 €).`, "Écris le prix avec une virgule, par exemple 4,75.");
  }),
  comp("m-heures", 1, "Les heures", (c, r) => {
    const h = entier(r, 7, 18);
    const m = unDe(r, [0, 15, 30, 45]);
    const ajout = unDe(r, [15, 30, 45, 60]);
    const fin = h * 60 + m + ajout;
    const hh = Math.floor(fin / 60);
    const mm = fin % 60;
    const texte = (x: number, y: number) => `${x} h ${y ? String(y).padStart(2, "0") : ""}`.trim();
    return choix(c, `Le spectacle des otaries commence à ${texte(h, m)} et dure ${ajout === 60 ? "1 heure" : `${ajout} minutes`}. À quelle heure finit-il ?`, texte(hh, mm), [texte(hh + 1, mm), texte(hh, (mm + 15) % 60), texte(h, m + 1 > 59 ? 0 : m === 0 ? 30 : 0)], `${texte(h, m)} + ${ajout} min = ${texte(hh, mm)}. 1 heure = 60 minutes.`, r);
  }),
  comp("m-durees", 2, "Calculer une durée", (c, r) => {
    const h = entier(r, 8, 16);
    const m = unDe(r, [0, 10, 15, 20, 30, 40, 45]);
    const duree = unDe(r, [25, 35, 40, 45, 50, 55, 70, 75, 90, 105]);
    const fin = h * 60 + m + duree;
    const t = (x: number) => `${Math.floor(x / 60)} h ${String(x % 60).padStart(2, "0")}`;
    return saisie(c, `Le koala dort de ${t(h * 60 + m)} à ${t(fin)}. Combien de minutes a-t-il dormi ?`, duree, `De ${t(h * 60 + m)} à ${t(fin)}, il y a ${duree} minutes. On peut compter de dix en dix, ou passer par l'heure pile.`);
  }),

  // ----- géométrie
  comp("m-geometrie", 2, "Figures et solides", (c, r) => {
    const items: [string, string, string[], string][] = [
      ["Combien de côtés a un hexagone ?", "6", ["5", "8", "4"], "Un hexagone a 6 côtés (comme une case de ruche !)."],
      ["Combien de côtés a un pentagone ?", "5", ["6", "4", "8"], "Un pentagone a 5 côtés."],
      ["Combien de faces a un cube ?", "6", ["4", "8", "12"], "Un cube a 6 faces carrées, 8 sommets et 12 arêtes."],
      ["Combien de sommets a un cube ?", "8", ["6", "4", "12"], "Un cube a 8 sommets."],
      ["Combien d'arêtes a un cube ?", "12", ["6", "8", "10"], "Un cube a 12 arêtes."],
      ["Quelle figure a 4 côtés égaux et 4 angles droits ?", "le carré", ["le rectangle", "le losange", "le triangle"], "Le carré a 4 côtés égaux et 4 angles droits."],
      ["Quelle figure a 4 côtés égaux, mais pas forcément d'angle droit ?", "le losange", ["le rectangle", "le cercle", "le triangle"], "Le losange a 4 côtés égaux."],
      ["Quelle figure a 4 angles droits et des côtés opposés de même longueur ?", "le rectangle", ["le losange", "le triangle", "le pentagone"], "Le rectangle a 4 angles droits ; ses côtés opposés ont la même longueur."],
      ["Comment s'appelle le trait qui va du centre d'un cercle jusqu'au bord ?", "le rayon", ["le diamètre", "le côté", "l'arête"], "Le rayon va du centre au bord. Le diamètre traverse tout le cercle en passant par le centre : il vaut 2 rayons."],
      ["Un cercle a un rayon de 4 cm. Combien mesure son diamètre ?", "8 cm", ["4 cm", "2 cm", "16 cm"], "Le diamètre vaut 2 fois le rayon : 4 × 2 = 8 cm."],
      ["Avec quel outil vérifie-t-on un angle droit ?", "l'équerre", ["le compas", "la gomme", "la calculatrice"], "On vérifie un angle droit avec l'équerre."],
      ["Avec quel outil trace-t-on un cercle ?", "le compas", ["l'équerre", "la règle", "le rapporteur"], "On trace un cercle avec le compas."],
      ["Un angle plus petit qu'un angle droit est…", "aigu", ["obtus", "plat", "droit"], "Plus petit qu'un angle droit : aigu. Plus grand : obtus."],
      ["Quel solide roule et n'a aucune arête ?", "la boule", ["le cube", "le pavé", "la pyramide"], "La boule n'a ni face plate, ni arête, ni sommet."],
      ["Combien de côtés a un triangle ?", "3", ["4", "5", "6"], "Un triangle a 3 côtés et 3 sommets."],
    ];
    const [enonce, bonne, autres, aide] = unDe(r, items);
    return choix(c, enonce, bonne, autres, aide, r);
  }),
  comp("m-perimetre", 3, "Le périmètre", (c, r) => {
    const a = entier(r, 3, 15);
    const b = entier(r, 2, 12);
    if (r() < 0.5) return saisie(c, `Un enclos rectangulaire mesure ${a} m de long et ${b} m de large. Quel est son périmètre (le tour) en mètres ?`, 2 * (a + b), `Le périmètre, c'est le tour : ${a} + ${b} + ${a} + ${b} = ${2 * (a + b)} m.`);
    return saisie(c, `Un carré a des côtés de ${a} cm. Quel est son périmètre en cm ?`, 4 * a, `Le carré a 4 côtés égaux : ${a} × 4 = ${4 * a} cm.`);
  }),

  // ----- problèmes
  comp("m-problemes-1", 1, "Petits problèmes", (c, r) => {
    const animaux = unDe(r, ANIMAUX_PLURIEL);
    const a = entier(r, 12, 60);
    const b = entier(r, 5, 30);
    if (r() < 0.5) return saisie(c, `Dans le parc, il y a ${a} ${animaux}. ${b} autres arrivent. Combien y a-t-il de ${animaux} maintenant ?`, a + b, `Ils arrivent : on ajoute. ${a} + ${b} = ${a + b}.`);
    return saisie(c, `Il y a ${a + b} ${animaux}. ${b} partent se cacher. Combien en reste-t-il ?`, a, `Ils partent : on enlève. ${a + b} − ${b} = ${a}.`);
  }),
  comp("m-problemes-2", 2, "Problèmes de multiplication", (c, r) => {
    const p = unDe(r, PRENOMS);
    const t = entier(r, 0, 3);
    if (t === 0) {
      const n = entier(r, 3, 9);
      const k = entier(r, 4, 9);
      return saisie(c, `${p} range ses cartes d'animaux dans ${n} pages. Chaque page contient ${k} cartes. Combien de cartes en tout ?`, n * k, `${n} pages de ${k} cartes : ${n} × ${k} = ${n * k}.`);
    }
    if (t === 1) {
      const a = entier(r, 4, 12);
      const k = unDe(r, [2, 3, 4, 5]);
      return saisie(c, `Un lapin mange ${a} carottes par semaine. Un cheval en mange ${k} fois plus. Combien de carottes mange le cheval ?`, a * k, `« ${k} fois plus » : on multiplie. ${a} × ${k} = ${a * k}.`);
    }
    if (t === 2) {
      const pattes = unDe(r, [[4, "chats"], [2, "poules"], [6, "coccinelles"], [8, "araignées"]] as const);
      const n = entier(r, 3, 9);
      return saisie(c, `Combien de pattes ont ${n} ${pattes[1]} en tout ?`, n * pattes[0], `Chaque animal a ${pattes[0]} pattes : ${n} × ${pattes[0]} = ${n * pattes[0]}.`);
    }
    const a = entier(r, 120, 480);
    const b = entier(r, 60, 250);
    const d = entier(r, 30, 120);
    return saisie(c, `Un hérisson mange ${a} insectes lundi et ${b} mardi. Il en a déjà digéré ${d}. Combien en reste-t-il à digérer ?`, a + b - d, `D'abord on ajoute : ${a} + ${b} = ${a + b}. Puis on enlève : ${a + b} − ${d} = ${a + b - d}.`);
  }),
  comp("m-problemes-3", 3, "Problèmes en plusieurs étapes", (c, r) => {
    const prix = entier(r, 3, 9);
    const n = entier(r, 3, 8);
    const donne = Math.ceil((prix * n) / 10) * 10 + 10;
    return saisie(c, `Tu achètes ${n} livres à ${prix} € chacun. Tu paies avec ${donne} €. Combien te rend-on ?`, donne - prix * n, `D'abord le prix : ${n} × ${prix} = ${prix * n} €. Puis le rendu : ${donne} − ${prix * n} = ${donne - prix * n} €.`);
  }),
];

/** Pour vérifier les nombres en lettres (tests). */
export const _enLettres = enLettres;
export const _voisins = voisins;
