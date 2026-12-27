// Transforme un texte écrit en texte agréable à écouter : dates, flèches, abréviations, signes.
// Exemple : « 13 000 av. J.-C. → 9 500 av. J.-C. » devient « de 13 000 à 9 500 avant Jésus-Christ ».
const ROMAINS: Record<string, number> = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7, VIII: 8, IX: 9, X: 10, XI: 11, XII: 12, XIII: 13, XIV: 14, XV: 15, XVI: 16, XVII: 17, XVIII: 18, XIX: 19, XX: 20, XXI: 21 };
const ORDINAUX = ["", "premier", "deuxième", "troisième", "quatrième", "cinquième", "sixième", "septième", "huitième", "neuvième", "dixième", "onzième", "douzième", "treizième", "quatorzième", "quinzième", "seizième", "dix-septième", "dix-huitième", "dix-neuvième", "vingtième", "vingt et unième"];
const CARDINAUX = ["", "premier", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "douze", "treize", "quatorze", "quinze", "seize", "dix-sept", "dix-huit", "dix-neuf", "vingt", "vingt et un"];
const N = String.raw`(\d{1,3}(?:[\s\u00a0\u202f]\d{3})*|\d+)`;
const AV = String.raw`av\.?\s*J\.?-?\s*C\.?`;
const AP = String.raw`apr\.?\s*J\.?-?\s*C\.?`;
const ENTRE = String.raw`\s*(?:→|->|–|—|-|à|jusqu'à)\s*`;

export function dire(t: string): string {
  let s = t;
  s = s.replace(/[\u{12000}-\u{1254F}]/gu, ""); // signes cunéiformes : rien à prononcer
  s = s.replace(/\{([^}]*)\}/g, ""); // déterminatifs {d}, {ki}…
  s = s.replace(/([a-zšŋḫ])[\d₀-₉]+(?=[\s.,;:!?)\-]|$)/gi, "$1"); // e₂, du3 → e, du
  // Sons du sumérien : š = ch, ŋ = ng, ḫ = h (Še se dit « Ché »)
  s = s.replace(/\bŠe\b/g, "Ché");
  s = s.replace(/š/g, "ch").replace(/Š/g, "Ch").replace(/ŋ/g, "ng").replace(/Ŋ/g, "Ng").replace(/ḫ/g, "h").replace(/Ḫ/g, "H");
  // Années négatives : « vers -1700 » → « vers 1700 avant Jésus-Christ »
  s = s.replace(/(^|[\s(])[-−]\s?(\d{3,5})\b(?!\s*(?:mètres|m\b|%|°))/g, "$1$2 av. J.-C.");
  s = s.replace(/[-−]\s?(\d)/g, "moins $1");
  // Intervalles de dates
  s = s.replace(new RegExp(String.raw`(?:\bde\s+)?(?:vers\s+)?${N}\s*${AV}${ENTRE}${N}\s*${AV}`, "gi"), "de $1 à $2 avant Jésus-Christ");
  s = s.replace(new RegExp(String.raw`(?:\bde\s+)?${N}\s*${AV}${ENTRE}${N}\s*${AP}`, "gi"), "de $1 avant Jésus-Christ à $2 après Jésus-Christ");
  s = s.replace(new RegExp(String.raw`(?:\bde\s+)?${N}${ENTRE}${N}\s*${AV}`, "gi"), "de $1 à $2 avant Jésus-Christ");
  s = s.replace(new RegExp(AV, "gi"), "avant Jésus-Christ").replace(new RegExp(AP, "gi"), "après Jésus-Christ");
  s = s.replace(/\bJ\.-C\.?/g, "Jésus-Christ");
  // Siècles et millénaires en chiffres romains : « IIIe millénaire » → « troisième millénaire »
  s = s.replace(/\b([IVX]{1,5})(?:er|e|ème)\b/g, (m, r) => (ROMAINS[r] ? ORDINAUX[ROMAINS[r]] : m));
  // Numéro après un nom : « Ur III », « Ramsès II », « tablette XI » → « Ur trois »…
  s = s.replace(/\b([A-Za-zÀ-ÿ]{2,})\s+([IVX]{1,5})\b(?!\.)/g, (m, mot, r) => (ROMAINS[r] ? `${mot} ${CARDINAUX[ROMAINS[r]]}` : m));
  s = s.replace(/\b(\d{1,2})(?:er|re)\b/g, (m, n) => (n === "1" ? "premier" : m));
  s = s.replace(/\b(\d{1,2})(?:e|ème)\b/g, (m, n) => ORDINAUX[Number(n)] ?? m);
  // Abréviations et signes
  const remp: [RegExp, string][] = [
    [/\benv\.\s*/gi, "environ "], [/\bapprox\.\s*/gi, "environ "], [/\bex\.\s*/gi, "par exemple "], [/\bn°\s*/gi, "numéro "],
    [/\bcf\.\s*/gi, "voir "], [/\bvol\.\s*/gi, "volume "], [/\bp\.\s*(\d)/g, "page $1"], [/\bc\.\s*(\d)/g, "vers $1"],
    [/\bkm²/g, " kilomètres carrés"], [/\bkm\b/g, " kilomètres"], [/\bm²/g, " mètres carrés"], [/(\d)\s*m\b/g, "$1 mètres"], [/(\d)\s*cm\b/g, "$1 centimètres"],
    [/(\d)\s*kg\b/g, "$1 kilos"], [/(\d)\s*ha\b/g, "$1 hectares"], [/°C/g, " degrés"], [/(\d)\s*°/g, "$1 degrés"], [/(\d)\s*%/g, "$1 pour cent"],
    [/\+\s*(\d)/g, "plus $1"], [/(\d)\s*[×x]\s*(\d)/g, "$1 fois $2"], [/[≈~]\s*/g, "environ "],
    [/\s*(?:→|->|⇒)\s*/g, ", puis "], [/\s*[←⇐]\s*/g, ", "], [/\s*[•·|]\s*/g, ", "], [/[↗↘▼▲›‹«»"]/g, " "], [/\s*[—–]\s*/g, ", "],
    [/\s*\/\s*/g, " ou "], [/\(\s*\?\s*\)/g, "(on ne sait pas)"], [/\[[^\]]*\]/g, ""], [/\s*\?\s*\?/g, " ? "],
    [/\.\.(?!\.)/g, "."], [/\s*:\s*/g, " : "],
  ];
  for (const [a, b] of remp) s = s.replace(a, b);
  return s.replace(/\s+([,.])/g, "$1").replace(/,\s*,/g, ",").replace(/\s{2,}/g, " ").trim();
}
