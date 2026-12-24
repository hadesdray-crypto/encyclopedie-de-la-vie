// Traducteur intégré, sans Internet : dictionnaire de toutes les formes écrites sur les tablettes (Oracc, CC0)
// + règles de grammaire sumérienne pour les mots jamais vus et pour remettre la phrase en ordre français.

type Entree = [string, string, string, number]; // racine, nature, sens français, fréquence
type Dico = { formes: Record<string, Entree[]>; cuneiforme: Record<string, string>; racines: Record<string, [string, string]>; ecrit: Record<string, string> };
let DICO: Dico | null = null;
export async function chargerDico() { if (!DICO) DICO = await (await fetch("bibliotheque/dictionnaire.json")).json(); return DICO!; }

export type Analyse = {
  forme: string; sens: string; nature: string; racine: string;
  sur: boolean;            // vrai = forme écrite telle quelle sur une tablette
  notes: string[];         // grammaire reconnue
  role: "agent" | "objet" | "verbe" | "pour" | "dans" | "depuis" | "vers" | "avec" | "comme" | "de" | "nom" | "autre";
  possessif?: string; negatif?: boolean; souhait?: boolean; accompli?: boolean; pluriel?: boolean;
};

const SUB: Record<string, string> = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉" };
export function normaliser(s: string) {
  return s.trim().toLowerCase().replace(/ĝ|j/g, "ŋ").replace(/sz|sh/g, "š").replace(/ḫ/g, "h")
    .replace(/([a-zšŋ])(\d+)/g, (_, a, d) => a + d.split("").map((c: string) => SUB[c]).join("")).replace(/[\[\]⸢⸣?!#*]/g, "");
}

// Suffixes (de la fin vers le début) : [forme écrite, note, effet]
const SUFFIXES: [string, string, Partial<Analyse>][] = [
  ["me-en", "« -me-en » : je suis / tu es", {}], ["am₃", "« -am₃ » : c'est", {}], ["eš", "« -eš » : ils / elles (pluriel)", { pluriel: true }],
  ["ŋu₁₀", "« -ŋu₁₀ » : mon, ma", { possessif: "mon" }], ["zu", "« -zu » : ton, ta", { possessif: "ton" }], ["a-ni", "« -a-ni » : son, sa (personne)", { possessif: "son" }],
  ["ni", "« -ni » : son, sa", { possessif: "son" }], ["bi", "« -bi » : son, sa (chose) ; ce", { possessif: "son" }], ["me", "« -me » : notre", { possessif: "notre" }],
  ["e-ne", "« -ene » : pluriel des personnes", { pluriel: true }], ["ke₄", "« -ke₄ » : celui qui agit (après un génitif)", { role: "agent" }],
  ["e", "« -e » : celui qui agit", { role: "agent" }], ["ra", "« -ra » : pour, à (quelqu'un)", { role: "pour" }], ["ta", "« -ta » : depuis, hors de", { role: "depuis" }],
  ["še₃", "« -še₃ » : vers, jusqu'à", { role: "vers" }], ["da", "« -da » : avec", { role: "avec" }], ["gin₇", "« -gin₇ » : comme", { role: "comme" }],
  ["ka", "« -ak-a » : dans … de", { role: "dans" }], ["ak", "« -ak » : de (génitif)", { role: "de" }], ["la", "« -(a)k » : de", { role: "de" }], ["ma", "« -(a)k » : de", { role: "de" }],
  ["a", "« -a » : dans, sur", { role: "dans" }],
];
const PREFIXES: [string, string, Partial<Analyse>][] = [
  ["nu", "« nu- » : ne… pas", { negatif: true }], ["he₂", "« ḫe₂- » : que… ! (souhait)", { souhait: true }], ["ga", "« ga- » : que je… !", { souhait: true }],
  ["mu", "« mu- » : action faite", { accompli: true }], ["i₃", "« i₃- » : action", { accompli: true }], ["ba", "« ba- » : action faite (passif ou séparation)", { accompli: true }],
  ["bi₂", "« bi₂- » : action faite", { accompli: true }], ["im", "« im- » : action vers ici", { accompli: true }], ["in", "« in- » : il / elle a fait", { accompli: true }],
  ["an", "« an- » : action", { accompli: true }], ["na", "« -na- » : à lui / à elle", {}], ["ne", "« -ne- » : à eux", {}], ["ni", "« -ni- » : dedans", {}],
  ["ši", "« -ši- » : vers", {}], ["ra", "« -ra- » : à toi", {}], ["ma", "« ma- » : à moi", {}], ["da", "« -da- » : avec", {}], ["un", "« -un- » : il / elle", {}], ["ab", "« -ab- » : cela", {}],
];
const NOMS_PROPRES = new Set(["DN", "RN", "PN", "GN", "SN", "TN", "WN", "EN", "MN", "ON"]);
const estVerbe = (n: string) => n.startsWith("V");

function chercher(d: Dico, forme: string): Entree | null { const e = d.formes[forme]; return e ? e[0] : null; }

export function analyserMot(d: Dico, brut: string): Analyse {
  let forme = normaliser(brut);
  if (/^[\u{12000}-\u{1254F}]+$/u.test(brut.trim())) forme = d.cuneiforme[brut.trim()] ?? forme;
  const exact = chercher(d, forme);
  const base: Analyse = { forme, sens: "?", nature: "", racine: "", sur: false, notes: [], role: "autre" };
  const parts = forme.split("-");
  // 1. forme exacte écrite sur une tablette
  if (exact) {
    const a: Analyse = { ...base, sens: exact[2], nature: exact[1], racine: exact[0], sur: true };
    grammaire(a, parts, true);
    return a;
  }
  // 2. jamais vue : on enlève préfixes et suffixes connus jusqu'à trouver la racine
  for (let debut = 0; debut < parts.length; debut++) {
    for (let fin = parts.length; fin > debut; fin--) {
      const coeur = parts.slice(debut, fin).join("-");
      const e = chercher(d, coeur) ?? (d.racines[coeur] ? [coeur, d.racines[coeur][0], d.racines[coeur][1], 1] as Entree : null);
      if (e) {
        const a: Analyse = { ...base, sens: e[2], nature: e[1], racine: e[0], sur: false };
        a.notes.push(`Mot jamais vu tel quel : racine « ${coeur} » reconnue, le reste lu avec la grammaire.`);
        grammaire(a, parts.slice(0, debut), false, "avant");
        grammaire(a, parts.slice(fin), false, "apres");
        return a;
      }
    }
  }
  return base;
}

function grammaire(a: Analyse, parts: string[], exact: boolean, cote?: "avant" | "apres") {
  const verbe = estVerbe(a.nature);
  if (verbe) a.role = "verbe";
  else if (NOMS_PROPRES.has(a.nature) || a.nature === "N" || a.nature === "AJ") a.role = "objet";
  // préfixes du verbe
  if (verbe && cote !== "apres") {
    const debut = exact ? parts.slice(0, -1) : parts;
    for (const p of debut) { const r = PREFIXES.find(([f]) => f === p); if (r) { a.notes.push(r[1]); Object.assign(a, r[2]); } }
  }
  // suffixes (sur la fin du mot)
  if (cote !== "avant") {
    const fin = exact ? parts.slice(1) : parts;
    const texte = fin.join("-");
    for (const [f, note, effet] of SUFFIXES) {
      if (texte === f || texte.endsWith("-" + f) || (exact && fin.length && fin[fin.length - 1] === f)) {
        a.notes.push(note);
        if (!verbe || !effet.role) Object.assign(a, effet);
        break;
      }
    }
  }
  if (!verbe && a.role === "autre" && a.nature) a.role = "objet";
}

// Conjugaison française simple pour la phrase automatique
const PARTICIPES: Record<string, string> = { construire: "construit", faire: "fait", dire: "dit", prendre: "pris", mettre: "mis", voir: "vu", détruire: "détruit", offrir: "offert", écrire: "écrit",
  aller: "allé", venir: "venu", tenir: "tenu", vivre: "vécu", naître: "né", mourir: "mort", rendre: "rendu", vendre: "vendu", recevoir: "reçu", boire: "bu", savoir: "su", ouvrir: "ouvert", couvrir: "couvert", conquérir: "conquis", établir: "établi", choisir: "choisi" };
function participe(inf: string) {
  if (PARTICIPES[inf]) return PARTICIPES[inf];
  if (inf.endsWith("er")) return inf.slice(0, -2) + "é";
  if (inf.endsWith("ir")) return inf.slice(0, -2) + "i";
  if (inf.endsWith("re")) return inf.slice(0, -2) + "u";
  return inf;
}
const premier = (s: string) => s.split(/[,;]/)[0].replace(/\s*\(.*?\)\s*/g, " ").trim();
const MASC = new Set(["temple", "peuple", "fleuve", "monde", "verbe", "nombre", "signe", "dieu", "homme", "père", "frère", "prince", "maître", "chef", "berger", "scribe", "seigneur"]);
function feminin(mot: string) { const m = mot.split(" ")[0]; if (MASC.has(m)) return false; return /(e|tion|son|té)$/.test(m); }
function groupe(a: Analyse) {
  let s = premier(a.sens);
  const propre = NOMS_PROPRES.has(a.nature);
  if (propre) return s.replace(/\s*\(.*$/, "");
  if (a.possessif) {
    const f = feminin(s);
    const p = { mon: f ? "ma" : "mon", ton: f ? "ta" : "ton", son: f ? "sa" : "son", notre: "notre" }[a.possessif] ?? a.possessif;
    return `${/^[aeiouéèh]/.test(s) && f ? a.possessif : p} ${s}`;
  }
  if (a.nature === "N") return (/^[aeiouéèh]/.test(s) ? "l'" : feminin(s) ? "la " : "le ") + s;
  return s;
}

export function phraseAutomatique(mots: Analyse[]) {
  if (!mots.length) return "";
  const verbe = [...mots].reverse().find((m) => m.role === "verbe");
  const agents = mots.filter((m) => m.role === "agent");
  const objets = mots.filter((m) => m.role === "objet" && m !== verbe);
  const autres = mots.filter((m) => !["agent", "objet", "verbe"].includes(m.role) && m.sens !== "?");
  const inconnus = mots.filter((m) => m.sens === "?").length;
  const morceaux: string[] = [];
  if (agents.length) morceaux.push(agents.map(groupe).join(" "));
  if (verbe) {
    const v = premier(verbe.sens).replace(/^être /, "");
    const inf = v.split(" ")[0];
    const reste = v.split(" ").slice(1).join(" ");
    if (verbe.souhait) morceaux.push(`que soit ${participe(inf)}${reste ? " " + reste : ""}`);
    else if (verbe.negatif) morceaux.push(`n'a pas ${participe(inf)}${reste ? " " + reste : ""}`);
    else if (verbe.accompli) morceaux.push(`a ${participe(inf)}${reste ? " " + reste : ""}`);
    if (verbe.notes.some((n) => n.includes("-na-"))) morceaux.push("pour lui");
    else morceaux.push(v);
  }
  const pourLui = morceaux[morceaux.length - 1] === "pour lui" ? morceaux.pop() : null;
  if (objets.length) morceaux.push(objets.map(groupe).join(", "));
  if (pourLui) morceaux.push(pourLui);
  for (const m of autres) {
    const g = groupe(m);
    morceaux.push({ pour: `pour ${g}`, dans: `dans ${g}`, depuis: `depuis ${g}`, vers: `vers ${g}`, avec: `avec ${g}`, comme: `comme ${g}`, de: `de ${g}` }[m.role as string] ?? g);
  }
  let p = morceaux.filter(Boolean).join(" ");
  if (inconnus) p += ` [${inconnus} mot${inconnus > 1 ? "s" : ""} inconnu${inconnus > 1 ? "s" : ""}]`;
  return p.charAt(0).toUpperCase() + p.slice(1);
}

export async function traduireTexte(texte: string) {
  const d = await chargerDico();
  const mots = texte.split(/\s+/).filter(Boolean).map((w) => analyserMot(d, w));
  return { mots, phrase: phraseAutomatique(mots) };
}

// Français → sumérien : chaque mot français est cherché dans le dictionnaire ; le verbe est placé à la fin (ordre sumérien).
let INVERSE: Map<string, { forme: string; racine: string; nature: string; sens: string; n: number }[]> | null = null;
export async function versSumerien(francais: string) {
  const d = await chargerDico();
  if (!INVERSE) {
    // pour chaque sens d'une racine : la forme écrite la plus simple et la plus fréquente
    const meilleur = new Map<string, { forme: string; racine: string; nature: string; sens: string; n: number }>();
    for (const [forme, ent] of Object.entries(d.formes)) {
      for (const [racine, nature, sens, n] of ent) {
        if (NOMS_PROPRES.has(nature)) continue;
        const cle = racine + "|" + sens;
        const actuel = meilleur.get(cle);
        const score = (f: string, k: number) => (f.includes("-") ? 0 : 100000) + k;
        if (!actuel || score(forme, n) > score(actuel.forme, actuel.n)) meilleur.set(cle, { forme, racine, nature, sens, n });
      }
    }
    INVERSE = new Map();
    for (const e of meilleur.values()) {
      for (const mot of e.sens.toLowerCase().split(/[^a-zàâäéèêëîïôöùûüç'-]+/).filter((x) => x.length > 2)) {
        const l = INVERSE.get(mot) ?? [];
        if (!l.some((x) => x.forme === e.forme)) l.push(e);
        INVERSE.set(mot, l);
      }
    }
    for (const l of INVERSE.values()) l.sort((a, b) => b.n - a.n);
  }
  const VIDES = new Set(["le", "la", "les", "un", "une", "des", "du", "de", "d'", "l'", "et", "a", "à", "au", "aux", "en", "est", "il", "elle", "ils", "elles", "que", "qui", "ce", "cette", "son", "sa", "ses", "mon", "ma", "mes"]);
  const mots = francais.toLowerCase().replace(/[.,!?;:]/g, " ").split(/\s+/).filter((m) => m && !VIDES.has(m));
  const res = mots.map((m) => {
    const cle = [m, m.replace(/s$/, ""), m.replace(/(é|ée|és|ées|it|ait)$/, "er"), m.replace(/it$/, "ire"), m.replace(/u$/, "re")].find((k) => INVERSE!.has(k));
    return { francais: m, propositions: cle ? INVERSE!.get(cle)!.slice(0, 3) : [] };
  });
  const trouves = res.filter((r) => r.propositions.length).map((r) => r.propositions[0]);
  const ordre = [...trouves.filter((x) => !estVerbe(x.nature)), ...trouves.filter((x) => estVerbe(x.nature))];
  const transitif = ordre.some((x) => x.nature === "V/t");
  let premierNom = true;
  const phrase = ordre.map((x) => {
    if (estVerbe(x.nature)) return "mu-" + x.forme;
    if (transitif && premierNom && x.nature === "N") { premierNom = false; return x.forme + "-e"; }
    premierNom = false;
    return x.forme;
  }).join(" ");
  return { mots: res, phrase };
}
export function cuneiformeDe(d: Dico, forme: string) {
  for (const [c, f] of Object.entries(d.cuneiforme)) if (f === forme) return c;
  return "";
}
