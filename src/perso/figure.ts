// Les bonshommes des conteurs : un seul dessin, beaucoup d'apparences (moteur repris de Footdex, habillé à la mode de Sumer).
// Tout est dessiné en SVG, rien n'est téléchargé. Bouche, yeux, bras et mains s'animent avec les classes CSS.
export type Look = { corps: number; peau: number; coiffure: number; cheveux: number; tenue: number; acc: string[] };

export const CORPS = [
  { nom: "Mince", sw: 84, sc: 1 }, { nom: "Rond", sw: 98, sc: 1 }, { nom: "Large", sw: 108, sc: 1 },
  { nom: "Costaud", sw: 116, sc: 1 }, { nom: "Petit", sw: 92, sc: 0.92 }, { nom: "Grand et fin", sw: 86, sc: 1.05 },
];
export const PEAUX = ["#f0cfae", "#e5b98f", "#d9a67a", "#b8845a", "#8a5a38", "#5e3a24"];
export const COIFFURES = [
  { id: "rase", nom: "Crâne rasé (prêtre)" }, { id: "long", nom: "Longs et ondulés" }, { id: "chignon", nom: "Chignon" },
  { id: "boucles", nom: "Bouclés" }, { id: "court", nom: "Courts" }, { id: "gris", nom: "Gris (sage)" },
  { id: "perruque", nom: "Perruque égyptienne" }, { id: "chignon-homme", nom: "Chignon de roi (Akkad)" },
];
export const COULEURS_CHEVEUX = ["#17120d", "#3a2616", "#5a3a22", "#7a3b1e", "#cfd4dc"];
// Les tenues, rangées par époque, d'après ce que montrent les statues, les bas-reliefs et les peintures.
export const TENUES: { nom: string; type: string; c1: string; c2: string; motif?: string; epoque: string }[] = [
  { nom: "Peaux de bêtes", type: "peau", c1: "#a07a4e", c2: "#5e4026", epoque: "natoufiens" },
  { nom: "Pagne de cuir", type: "pagne", c1: "#8a5e36", c2: "#4e3420", epoque: "gobekli" },
  { nom: "Tunique de laine tissée", type: "peau", c1: "#cbb48a", c2: "#8a2e22", epoque: "catal" },
  { nom: "Pagne de lin", type: "pagne", c1: "#e9dcc0", c2: "#8a6a3e", epoque: "obeid" },
  { nom: "Jupe à résille du roi-prêtre", type: "kaunakes", c1: "#e6d6b2", c2: "#7a5a32", motif: "filet", epoque: "uruk" },
  { nom: "Jupe de laine", type: "kaunakes", c1: "#d8c8a4", c2: "#8a6e44", motif: "rayures", epoque: "djemdet" },
  { nom: "Kaunakès de laine", type: "kaunakes", c1: "#efe4cc", c2: "#b9a27a", epoque: "cites" },
  { nom: "Kaunakès brun", type: "kaunakes", c1: "#9c7448", c2: "#6e4e2c", epoque: "cites" },
  { nom: "Robe de taverne", type: "robe", c1: "#b4553a", c2: "#f0c86a", epoque: "cites" },
  { nom: "Robe de prêtresse", type: "robe", c1: "#f4efe2", c2: "#2b5aa8", epoque: "cites" },
  { nom: "Pagne de scribe", type: "pagne", c1: "#e9dcc0", c2: "#8a6a3e", epoque: "cites" },
  { nom: "Manteau royal d'Akkad", type: "royal", c1: "#efe0bc", c2: "#9a6b25", motif: "franges", epoque: "akkad" },
  { nom: "Robe drapée d'Ur", type: "royal", c1: "#d9c79c", c2: "#6e4e2c", motif: "franges", epoque: "ur3" },
  { nom: "Manteau à franges de Babylone", type: "royal", c1: "#2b4a8c", c2: "#e8b64a", motif: "franges", epoque: "babylone" },
  { nom: "Robe longue babylonienne", type: "robe", c1: "#7a2e2a", c2: "#f0d9a0", motif: "franges", epoque: "babylone" },
  { nom: "Pagne blanc égyptien (shendyt)", type: "pagne", c1: "#fbf8ef", c2: "#e8b64a", epoque: "egypte" },
  { nom: "Robe fourreau de lin (kalasiris)", type: "fourreau", c1: "#fbf8ef", c2: "#2b8aa0", epoque: "egypte" },
  { nom: "Pagne doré du pharaon", type: "pagne", c1: "#f6e7b0", c2: "#2b4a8c", epoque: "egypte" },
  { nom: "Châle à trèfles du roi-prêtre", type: "royal", c1: "#efe4cc", c2: "#a3342a", motif: "trefles", epoque: "indus" },
  { nom: "Pagne de coton", type: "pagne", c1: "#efe9d8", c2: "#b5703e", epoque: "indus" },
  { nom: "Bandelettes de momie", type: "momie", c1: "#e9dfc4", c2: "#b8a77e", epoque: "egypte" },
  { nom: "Tenue de joueur de balle", type: "pagne", c1: "#8a5a2e", c2: "#e8b64a", epoque: "olmeques" },
];

export const ACCESSOIRES = [
  { id: "barbe", nom: "Longue barbe" }, { id: "bandeau", nom: "Bandeau d'or" }, { id: "couronne", nom: "Coiffe royale" },
  { id: "collier", nom: "Collier de lapis" }, { id: "bracelets", nom: "Bracelets" }, { id: "tablette", nom: "Tablette d'argile" },
  { id: "calame", nom: "Roseau de scribe" }, { id: "biere", nom: "Pot de bière et paille" }, { id: "baton", nom: "Bâton" },
  { id: "orge", nom: "Gerbe d'orge" }, { id: "sandales", nom: "Sandales" }, { id: "moustache", nom: "Moustache" },
  { id: "barbe-courte", nom: "Barbe courte" }, { id: "coiffe-ronde", nom: "Coiffe ronde (Hammurabi)" }, { id: "nemes", nom: "Némès du pharaon" },
  { id: "ousekh", nom: "Grand collier égyptien" }, { id: "khol", nom: "Yeux au khôl" }, { id: "fausse-barbe", nom: "Barbe postiche du pharaon" },
  { id: "plume", nom: "Plume dans les cheveux" }, { id: "lance", nom: "Lance de chasseur" },
  { id: "bandelettes-tete", nom: "Tête de momie" }, { id: "sacoche", nom: "Sacoche de plantes (médecin)" }, { id: "ceinture-balle", nom: "Ceinture de joueur de balle" }, { id: "casque", nom: "Casque olmèque" }, { id: "genouillere", nom: "Genouillère" },
];

/** Habiller un conteur à la mode d'une époque, en un toucher. */
export const MODES: { epoque: string; nom: string; femme: Look; homme: Look }[] = [
  { epoque: "natoufiens", nom: "Natoufiens", homme: { corps: 0, peau: 3, coiffure: 1, cheveux: 1, tenue: 0, acc: ["barbe-courte", "lance", "plume"] }, femme: { corps: 0, peau: 3, coiffure: 1, cheveux: 1, tenue: 0, acc: ["collier"] } },
  { epoque: "gobekli", nom: "Göbekli Tepe", homme: { corps: 3, peau: 3, coiffure: 4, cheveux: 0, tenue: 1, acc: ["barbe-courte", "lance"] }, femme: { corps: 0, peau: 3, coiffure: 1, cheveux: 0, tenue: 1, acc: ["collier"] } },
  { epoque: "catal", nom: "Çatal Höyük", homme: { corps: 1, peau: 2, coiffure: 4, cheveux: 1, tenue: 2, acc: ["barbe-courte"] }, femme: { corps: 1, peau: 2, coiffure: 2, cheveux: 1, tenue: 2, acc: ["collier", "bracelets"] } },
  { epoque: "obeid", nom: "Obeid et Eridu", homme: { corps: 0, peau: 3, coiffure: 0, cheveux: 0, tenue: 3, acc: ["orge"] }, femme: { corps: 0, peau: 3, coiffure: 2, cheveux: 0, tenue: 3, acc: ["collier"] } },
  { epoque: "uruk", nom: "Uruk", homme: { corps: 3, peau: 2, coiffure: 1, cheveux: 0, tenue: 4, acc: ["barbe", "bandeau"] }, femme: { corps: 1, peau: 2, coiffure: 2, cheveux: 0, tenue: 9, acc: ["collier"] } },
  { epoque: "djemdet", nom: "Djemdet Nasr", homme: { corps: 0, peau: 2, coiffure: 0, cheveux: 0, tenue: 5, acc: ["tablette"] }, femme: { corps: 0, peau: 2, coiffure: 2, cheveux: 0, tenue: 5, acc: ["collier"] } },
  { epoque: "cites", nom: "Cités-États de Sumer", homme: { corps: 1, peau: 2, coiffure: 0, cheveux: 0, tenue: 6, acc: ["sandales"] }, femme: { corps: 1, peau: 2, coiffure: 2, cheveux: 1, tenue: 8, acc: ["collier", "bracelets", "biere"] } },
  { epoque: "akkad", nom: "Akkad", homme: { corps: 3, peau: 2, coiffure: 7, cheveux: 0, tenue: 11, acc: ["barbe", "bandeau", "baton"] }, femme: { corps: 0, peau: 2, coiffure: 2, cheveux: 0, tenue: 11, acc: ["collier", "bandeau"] } },
  { epoque: "ur3", nom: "Ur (3e dynastie)", homme: { corps: 1, peau: 2, coiffure: 0, cheveux: 0, tenue: 12, acc: ["barbe", "sandales"] }, femme: { corps: 0, peau: 2, coiffure: 2, cheveux: 0, tenue: 12, acc: ["collier"] } },
  { epoque: "babylone", nom: "Babylone", homme: { corps: 3, peau: 2, coiffure: 1, cheveux: 0, tenue: 13, acc: ["barbe", "coiffe-ronde", "bracelets", "sandales"] }, femme: { corps: 1, peau: 2, coiffure: 1, cheveux: 0, tenue: 14, acc: ["collier", "bandeau", "bracelets"] } },
  { epoque: "egypte", nom: "Égypte", homme: { corps: 5, peau: 3, coiffure: 6, cheveux: 0, tenue: 15, acc: ["ousekh", "khol", "sandales"] }, femme: { corps: 0, peau: 3, coiffure: 6, cheveux: 0, tenue: 16, acc: ["ousekh", "khol", "bracelets"] } },
  { epoque: "egypte", nom: "Pharaon", homme: { corps: 5, peau: 3, coiffure: 0, cheveux: 0, tenue: 17, acc: ["nemes", "fausse-barbe", "ousekh", "khol", "baton"] }, femme: { corps: 0, peau: 3, coiffure: 6, cheveux: 0, tenue: 16, acc: ["nemes", "ousekh", "khol"] } },
  { epoque: "olmeques", nom: "Joueur de balle (Olmèques)", homme: { corps: 3, peau: 4, coiffure: 4, cheveux: 0, tenue: 21, acc: ["ceinture-balle", "casque", "genouillere", "collier"] }, femme: { corps: 0, peau: 4, coiffure: 2, cheveux: 0, tenue: 21, acc: ["ceinture-balle", "genouillere", "collier"] } },
  { epoque: "indus", nom: "Indus", homme: { corps: 1, peau: 4, coiffure: 4, cheveux: 0, tenue: 18, acc: ["barbe-courte", "bandeau", "bracelets"] }, femme: { corps: 0, peau: 4, coiffure: 2, cheveux: 0, tenue: 19, acc: ["bracelets", "collier"] } },
];

let compteur = 0;
/** Le dessin SVG d'un bonhomme. `taille` : largeur en pixels ; `buste` : seulement le haut. */
export function figure(look: Look, o: { taille?: number; buste?: boolean; nom?: string } = {}): string {
  const c = CORPS[look.corps] ?? CORPS[0];
  const t = TENUES[look.tenue] ?? TENUES[0];
  const taille = o.taille ?? 196;
  const sc = (taille / 196) * (o.buste ? 1 : c.sc);
  return dessin({ sw: c.sw, sk: PEAUX[look.peau] ?? PEAUX[0], coiffure: (COIFFURES[look.coiffure] ?? COIFFURES[0]).id, hc: COULEURS_CHEVEUX[look.cheveux] ?? COULEURS_CHEVEUX[0], type: t.type, c1: t.c1, c2: t.c2, motif: t.motif, acc: look.acc, buste: !!o.buste, sc, nom: o.nom ?? "personnage" }, compteur++);
}

type O = { sw: number; sk: string; coiffure: string; hc: string; type: string; c1: string; c2: string; motif?: string; acc: string[]; buste: boolean; sc: number; nom: string };
function dessin(o: O, n: number): string {
  const a = (x: string) => o.acc.includes(x);
  const id = "f" + n, cx = 90, sw2 = o.sw * 0.8, top = 122, bot = 160, sk = o.sk;
  const TL = cx - sw2 / 2, TR = cx + sw2 / 2;
  const momie = o.type === "momie";
  const torseNu = o.type === "kaunakes" || o.type === "pagne" || o.type === "peau";
  const torso = `M${TL} ${top + 10} Q${TL} ${top} ${TL + 10} ${top} L${TR - 10} ${top} Q${TR} ${top} ${TR} ${top + 10} L${TR + 2} ${bot - 6} Q${TR + 2} ${bot} ${TR - 6} ${bot} L${TL + 6} ${bot} Q${TL - 2} ${bot} ${TL - 2} ${bot - 6}Z`;
  const brow = o.coiffure === "gris" || o.hc === "#cfd4dc" ? "#9aa1ad" : "#2a2018";
  let hair = "";
  if (o.coiffure === "court") hair = `<path d="M40 52 Q38 14 80 12 Q122 14 120 52 Q112 30 80 30 Q48 30 40 52Z" fill="${o.hc}"/>`;
  if (o.coiffure === "boucles") hair = ([[48, 28], [62, 16], [80, 12], [98, 16], [112, 28], [42, 44], [118, 44], [40, 62], [120, 62]] as number[][]).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="${o.hc}"/>`).join("");
  if (o.coiffure === "long") hair = `<path d="M36 60 Q30 10 80 10 Q130 10 124 60 L128 100 Q118 92 116 70 Q112 30 80 30 Q48 30 44 70 Q42 92 32 100Z" fill="${o.hc}"/>`;
  if (o.coiffure === "chignon") hair = `<path d="M40 54 Q38 14 80 12 Q122 14 120 54 Q112 30 80 30 Q48 30 40 54Z" fill="${o.hc}"/><ellipse cx="80" cy="14" rx="20" ry="13" fill="${o.hc}"/><path d="M40 46 Q80 30 120 46" stroke="#e8b64a" stroke-width="4" fill="none"/>`;
  if (o.coiffure === "gris") hair = `<path d="M42 54 Q40 20 80 19 Q120 20 118 54 Q112 36 80 36 Q48 36 42 54Z" fill="${o.hc}"/><path d="M40 54 Q36 70 43 76 Q41 62 44 54Z" fill="${o.hc}"/><path d="M120 54 Q124 70 117 76 Q119 62 116 54Z" fill="${o.hc}"/>`;
  if (o.coiffure === "perruque") hair = `<path d="M34 64 Q30 8 80 8 Q130 8 126 64 L128 96 L112 96 L112 44 Q80 34 48 44 L48 96 L32 96Z" fill="#14110d"/>${[40, 120].map((x) => `<path d="M${x} 50 V94" stroke="#2a2420" stroke-width="2"/>`).join("")}`;
  if (o.coiffure === "chignon-homme") hair = `<path d="M40 52 Q38 14 80 12 Q122 14 120 52 Q112 30 80 30 Q48 30 40 52Z" fill="${o.hc}"/><ellipse cx="122" cy="50" rx="12" ry="10" fill="${o.hc}"/>`;
  if (o.coiffure === "rase") hair = `<ellipse cx="66" cy="26" rx="15" ry="6" fill="#fff" opacity=".18"/>`;
  const head = `
  <ellipse cx="41" cy="62" rx="6" ry="9" fill="${sk}"/><ellipse cx="119" cy="62" rx="6" ry="9" fill="${sk}"/>
  <ellipse cx="80" cy="58" rx="40" ry="38" fill="${sk}"/>
  <path d="M52 86 Q80 104 108 86 Q104 98 80 98 Q56 98 52 86Z" fill="#00000012"/>
  ${hair}
  <ellipse cx="67" cy="58" rx="12.5" ry="13" fill="#fff" stroke="#00000040" stroke-width="1.2"/><ellipse cx="93" cy="58" rx="12.5" ry="13" fill="#fff" stroke="#00000040" stroke-width="1.2"/>
  <g class="pup"><circle cx="69" cy="60" r="4.4" fill="#3b2616"/><circle cx="91" cy="60" r="4.4" fill="#3b2616"/><circle cx="70.5" cy="58.5" r="1.3" fill="#fff"/><circle cx="92.5" cy="58.5" r="1.3" fill="#fff"/></g>
  <ellipse class="lid" cx="67" cy="58" rx="13" ry="13.6" fill="${sk}"/><ellipse class="lid" cx="93" cy="58" rx="13" ry="13.6" fill="${sk}"/>
  <g class="brows"><path d="M53 41 L75 45" stroke="${brow}" stroke-width="4.4" stroke-linecap="round"/><path d="M107 41 L85 45" stroke="${brow}" stroke-width="4.4" stroke-linecap="round"/></g>
  <ellipse cx="80" cy="71" rx="4.6" ry="3.4" fill="#00000026"/>
  ${a("barbe") ? `<path d="M44 72 Q44 118 60 128 L100 128 Q116 118 116 72 Q106 94 80 94 Q54 94 44 72Z" fill="${o.hc}"/>${[100, 108, 116, 124].map((y) => `<path d="M54 ${y} H106" stroke="#00000033" stroke-width="2.4" stroke-dasharray="4 3"/>`).join("")}` : ""}
  <g class="m-static"><path d="M64 84 Q80 96 96 84" stroke="#6e2f27" stroke-width="3.8" fill="none" stroke-linecap="round"/></g>
  <g class="m-open"><path d="M61 82 Q61 108 80 108 Q99 108 99 82Z" fill="#5a2019"/><ellipse cx="80" cy="102" rx="11" ry="5" fill="#e7806f"/><rect x="66" y="82" width="28" height="5" rx="2" fill="#fff"/></g>
  ${a("moustache") ? `<path d="M60 80 Q70 70 80 76 Q90 70 100 80 Q90 87 80 82 Q70 87 60 80Z" fill="${o.hc}"/>` : ""}
  ${a("khol") ? `<path d="M55 55 Q67 43 78 53 M105 55 Q93 43 82 53" stroke="#14110d" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M55 55 L46 58 M105 55 L114 58" stroke="#14110d" stroke-width="2" stroke-linecap="round"/>` : ""}
  ${a("barbe-courte") ? `<path d="M46 74 Q48 104 80 108 Q112 104 114 74 Q104 92 80 92 Q56 92 46 74Z" fill="${o.hc}" opacity=".9"/>` : ""}
  ${a("fausse-barbe") ? `<rect x="73" y="98" width="14" height="30" rx="3" fill="#14110d"/>${[104, 110, 116, 122].map((y) => `<path d="M74 ${y} H86" stroke="#e8b64a" stroke-width="1.6"/>`).join("")}` : ""}
  ${a("nemes") ? `<path d="M36 56 Q34 6 80 6 Q126 6 124 56 L134 104 L112 100 L114 50 Q80 36 46 50 L48 100 L26 104Z" fill="#e8b64a" stroke="#9a6b25" stroke-width="1.4"/>${[16, 26, 36].map((y) => `<path d="M40 ${y + 8} Q80 ${y - 6} 120 ${y + 8}" stroke="#2b4a8c" stroke-width="4" fill="none"/>`).join("")}${[60, 70, 80, 90].map((y) => `<path d="M30 ${y + 6} L46 ${y + 4} M114 ${y + 4} L130 ${y + 6}" stroke="#2b4a8c" stroke-width="4"/>`).join("")}<path d="M44 46 Q80 32 116 46" stroke="#2b4a8c" stroke-width="5" fill="none"/><path d="M80 10 q-5 7 0 14 q5 -7 0 -14" fill="#c0392b"/>` : ""}
  ${a("coiffe-ronde") ? `<path d="M36 48 Q36 10 80 10 Q124 10 124 48Z" fill="#7a2e2a"/><rect x="32" y="42" width="96" height="10" rx="5" fill="#e8b64a" stroke="#9a6b25" stroke-width="1"/>` : ""}
  ${a("bandelettes-tete") ? `<path d="M38 60 Q36 14 80 14 Q124 14 122 60 Q124 96 80 100 Q36 96 38 60Z" fill="#e9dfc4"/>${[24, 34, 44, 74, 84, 92].map((y, i) => `<path d="M${40 + (i % 2) * 4} ${y} Q80 ${y + (i % 2 ? 8 : -6)} ${120 - (i % 2) * 4} ${y + 4}" stroke="#b8a77e" stroke-width="2.4" fill="none"/>`).join("")}<rect x="52" y="48" width="56" height="22" rx="8" fill="#3a2a1a"/><circle cx="68" cy="59" r="5" fill="#fff8d0"/><circle cx="92" cy="59" r="5" fill="#fff8d0"/><circle cx="69" cy="60" r="2" fill="#111"/><circle cx="93" cy="60" r="2" fill="#111"/>` : ""}
  ${a("casque") ? `<path d="M36 54 Q36 6 80 4 Q124 6 124 54 L126 80 L112 80 L114 52 Q80 38 46 52 L48 80 L34 80Z" fill="#6b4a2a" stroke="#3a2616" stroke-width="1.6"/><path d="M40 44 Q80 28 120 44" stroke="#e8b64a" stroke-width="4" fill="none"/>${[52, 66, 80, 94, 108].map((x) => `<circle cx="${x}" cy="22" r="3" fill="#8a6a3e"/>`).join("")}` : ""}
  ${a("plume") ? `<path d="M110 30 Q132 0 124 -14 Q114 6 106 28Z" fill="#6e4e2c" stroke="#3a2616" stroke-width="1"/>` : ""}
  ${a("bandeau") ? `<path d="M40 44 Q80 28 120 44 L120 51 Q80 35 40 51Z" fill="#e8b64a" stroke="#9a6b25" stroke-width="1"/><circle cx="80" cy="36" r="4" fill="#2b5aa8"/>` : ""}
  ${a("couronne") ? `<path d="M38 50 Q38 6 80 4 Q122 6 122 50Z" fill="#e8b64a" stroke="#9a6b25" stroke-width="1.6"/><path d="M38 46 Q80 32 122 46" stroke="#9a6b25" stroke-width="3" fill="none"/>${[52, 66, 80, 94, 108].map((x) => `<path d="M${x} 12 Q${x + 4} 26 ${x} 40" stroke="#c8962e" stroke-width="2" fill="none"/>`).join("")}` : ""}`;
  // Bras avec de vraies mains (doigts) ; les objets tenus suivent la main.
  const bras = (x: number, cls: string, dir: number) => `<g class="arm ${cls}" style="transform-origin:${x}px ${top + 8}px">
    <rect x="${x - 6.5}" y="${top + 8}" width="13" height="32" rx="6.5" fill="${momie ? o.c1 : torseNu || o.type === "pagne" ? sk : o.c1}"/>${momie ? `<path d="M${x - 6} ${top + 16} l12 4 M${x - 6} ${top + 25} l12 4 M${x - 6} ${top + 34} l12 3" stroke="${o.c2}" stroke-width="1.6"/>` : ""}
    ${a("bracelets") ? `<rect x="${x - 7.5}" y="${top + 30}" width="15" height="4" rx="2" fill="#e8b64a"/>` : ""}
    <circle cx="${x + dir}" cy="${top + 42}" r="8" fill="${sk}"/>
    <ellipse cx="${x - dir * 6.5}" cy="${top + 39}" rx="2.6" ry="4.6" fill="${sk}" transform="rotate(${dir * 24} ${x - dir * 6.5} ${top + 39})"/>
    <path d="M${x - 4} ${top + 48} v3 M${x} ${top + 49} v3 M${x + 4} ${top + 48} v3" stroke="${sk}" stroke-width="3" stroke-linecap="round"/>
    ${dir < 0 && a("tablette") ? `<g transform="rotate(-8 ${x} ${top + 50})"><rect x="${x - 13}" y="${top + 38}" width="24" height="30" rx="5" fill="#c79a5e" stroke="#8a6232" stroke-width="1.5"/>${[44, 50, 56, 62].map((y) => `<path d="M${x - 9} ${top + y} h16" stroke="#8a6232" stroke-width="1.3" stroke-dasharray="2 2"/>`).join("")}</g>` : ""}
    ${dir > 0 && a("calame") ? `<path d="M${x + 2} ${top + 46} L${x + 16} ${top + 14}" stroke="#a5884a" stroke-width="3" stroke-linecap="round"/>` : ""}
    ${dir < 0 && a("lance") ? `<path d="M${x + 6} ${top - 30} L${x + 8} ${top + 92}" stroke="#7a5a32" stroke-width="4" stroke-linecap="round"/><path d="M${x + 6} ${top - 44} L${x + 1} ${top - 28} L${x + 11} ${top - 28}Z" fill="#555"/>` : ""}
    ${dir < 0 && a("baton") ? `<path d="M${x + 6} ${top - 10} L${x + 8} ${top + 92}" stroke="#6b4a2a" stroke-width="5" stroke-linecap="round"/>` : ""}
    ${dir > 0 && a("biere") ? `<g><path d="M${x - 12} ${top + 46} Q${x - 14} ${top + 72} ${x} ${top + 74} Q${x + 14} ${top + 72} ${x + 12} ${top + 46}Z" fill="#b5703e" stroke="#7a4a24" stroke-width="1.5"/><path d="M${x - 10} ${top + 52} H${x + 10}" stroke="#e0b070" stroke-width="2"/><path d="M${x + 4} ${top + 48} L${x + 18} ${top + 8}" stroke="#d8c27a" stroke-width="2.4" stroke-linecap="round"/></g>` : ""}
    ${dir > 0 && a("orge") ? `<g>${[-6, 0, 6].map((d) => `<path d="M${x} ${top + 46} L${x + d * 2} ${top + 6}" stroke="#c8962e" stroke-width="1.8"/><ellipse cx="${x + d * 2}" cy="${top + 8}" rx="3" ry="7" fill="#e8bc62"/>`).join("")}</g>` : ""}
  </g>`;
  const pied = (x: number) => `<ellipse cx="${x}" cy="${bot + 47}" rx="11" ry="5" fill="${sk}"/>${a("sandales") ? `<path d="M${x - 10} ${bot + 49} H${x + 10}" stroke="#7a4a24" stroke-width="3"/><path d="M${x - 5} ${bot + 43} L${x} ${bot + 47} L${x + 5} ${bot + 43}" stroke="#7a4a24" stroke-width="2" fill="none"/>` : ""}`;
  const lw = 17;
  const jambes = momie
    ? `<rect x="${cx - lw - 3}" y="${bot - 6}" width="${lw}" height="50" rx="6" fill="${o.c1}"/><rect x="${cx + 3}" y="${bot - 6}" width="${lw}" height="50" rx="6" fill="${o.c1}"/>${[6, 16, 26, 36].map((d) => `<path d="M${cx - lw - 3} ${bot + d} l${lw} 5 M${cx + 3} ${bot + d} l${lw} 5" stroke="${o.c2}" stroke-width="1.6"/>`).join("")}<path d="M${cx + lw} ${bot + 30} q10 14 4 24" stroke="${o.c1}" stroke-width="4" fill="none" class="lambeau-pend"/>`
    : o.type === "pagne" || o.type === "peau"
    ? `<rect x="${cx - lw - 3}" y="${bot}" width="${lw}" height="44" rx="6" fill="${sk}"/><rect x="${cx + 3}" y="${bot}" width="${lw}" height="44" rx="6" fill="${sk}"/>${a("genouillere") ? `<rect x="${cx - lw - 4}" y="${bot + 22}" width="${lw + 2}" height="9" rx="3" fill="#6b4a2a"/>` : ""}`
    : "";
  const jupe = momie ? ""
    : o.type === "peau"
    ? `<path d="M${TL - 4} ${bot - 8} L${TR + 4} ${bot - 8} L${TR + 8} ${bot + 14} L${TR} ${bot + 22} L${cx + 6} ${bot + 16} L${cx - 4} ${bot + 26} L${TL - 2} ${bot + 18} L${TL - 9} ${bot + 22}Z" fill="${o.c1}" stroke="${o.c2}" stroke-width="1.6"/>${[[cx - 12, bot + 4], [cx + 10, bot + 10], [cx - 2, bot + 16]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4" ry="3" fill="${o.c2}" opacity=".6"/>`).join("")}`
    : o.type === "pagne"
    ? `<path d="M${TL - 4} ${bot - 8} L${TR + 4} ${bot - 8} L${TR + 8} ${bot + 20} Q${cx} ${bot + 26} ${TL - 8} ${bot + 20}Z" fill="${o.c1}" stroke="#00000030" stroke-width="1.2"/><path d="M${TL - 6} ${bot + 16} Q${cx} ${bot + 22} ${TR + 6} ${bot + 16}" stroke="${o.c2}" stroke-width="3" fill="none"/>`
    : o.type === "fourreau" ? `<path d="M${TL - 2} ${bot - 8} L${TR + 2} ${bot - 8} L${TR + 8} ${bot + 44} Q${cx} ${bot + 48} ${TL - 8} ${bot + 44}Z" fill="${o.c1}" stroke="#00000020" stroke-width="1"/><path d="M${TL - 8} ${bot + 42} Q${cx} ${bot + 47} ${TR + 8} ${bot + 42}" stroke="${o.c2}" stroke-width="3" fill="none"/>`
    : `<path d="M${TL - 3} ${bot - 8} L${TR + 3} ${bot - 8} L${TR + 16} ${bot + 44} Q${cx} ${bot + 50} ${TL - 16} ${bot + 44}Z" fill="${o.c1}" stroke="#00000030" stroke-width="1.2"/>
       ${o.type === "kaunakes" ? [0, 1, 2, 3, 4].map((i) => { const y = bot - 2 + i * 10, l = TL - 4 - i * 2.6, r = TR + 4 + i * 2.6; return Array.from({ length: Math.round((r - l) / 7) }, (_, k) => `<path d="M${l + k * 7} ${y} q3.5 9 7 0" fill="${o.c2}" opacity=".55"/>`).join(""); }).join("") : ""}
       ${o.motif === "filet" ? Array.from({ length: 6 }, (_, k) => `<path d="M${TL - 6 + k * 12} ${bot - 6} L${TL + 20 + k * 12} ${bot + 42} M${TR + 6 - k * 12} ${bot - 6} L${TR - 20 - k * 12} ${bot + 42}" stroke="${o.c2}" stroke-width="1.4" opacity=".6"/>`).join("") : ""}
       ${o.motif === "rayures" ? [0, 1, 2, 3].map((i) => `<path d="M${TL - 6 - i * 3} ${bot + 4 + i * 11} H${TR + 6 + i * 3}" stroke="${o.c2}" stroke-width="3" opacity=".6"/>`).join("") : ""}
       ${o.motif === "franges" ? [0, 1, 2, 3].map((i) => `<path d="M${TL - 6 - i * 3} ${bot + 6 + i * 11} H${TR + 6 + i * 3}" stroke="${o.c2}" stroke-width="2.6" stroke-dasharray="1.5 2" opacity=".9"/>`).join("") : ""}
       ${o.motif === "trefles" ? [[cx - 14, bot + 6], [cx + 10, bot + 14], [cx - 6, bot + 28], [cx + 16, bot + 34], [cx - 22, bot + 32]].map(([x, y]) => `<g fill="${o.c2}" opacity=".85"><circle cx="${x}" cy="${y - 2}" r="2.6"/><circle cx="${x - 2.4}" cy="${y + 1.6}" r="2.6"/><circle cx="${x + 2.4}" cy="${y + 1.6}" r="2.6"/></g>`).join("") : ""}
       ${o.type === "royal" || o.type === "robe" ? `<path d="M${TL - 15} ${bot + 42} Q${cx} ${bot + 48} ${TR + 15} ${bot + 42}" stroke="${o.c2}" stroke-width="4" fill="none" stroke-dasharray="${o.type === "royal" ? "2 2" : "0"}"/>` : ""}`;
  const haut = momie
    ? `<path d="${torso}" fill="${o.c1}"/><g clip-path="url(#${id})">${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${TL - 4} ${top + 2 + i * 7} L${TR + 4} ${top + 8 + i * 7}" stroke="${o.c2}" stroke-width="1.8"/>`).join("")}</g>`
    : torseNu
    ? `<path d="${torso}" fill="${sk}"/><path d="M${TL + 4} ${top + 4} Q${cx - 4} ${top + 16} ${TR - 2} ${bot - 6} L${TR + 2} ${bot - 6} L${TR + 2} ${top + 30} Q${cx + 8} ${top + 6} ${TL + 14} ${top - 1}Z" fill="${o.c1}" opacity="${o.type === "kaunakes" ? 0.95 : 0}"/><ellipse cx="${cx - 10}" cy="${top + 18}" rx="7" ry="3" fill="#00000014"/><ellipse cx="${cx + 10}" cy="${top + 18}" rx="7" ry="3" fill="#00000014"/>`
    : o.type === "fourreau"
    ? `<path d="${torso}" fill="${sk}"/><path d="M${TL + 2} ${top + 18} H${TR - 2} L${TR + 2} ${bot} H${TL - 2}Z" fill="${o.c1}"/><path d="M${TL + 8} ${top + 18} L${TL + 10} ${top} M${TR - 8} ${top + 18} L${TR - 10} ${top}" stroke="${o.c1}" stroke-width="5"/>`
    : `<path d="${torso}" fill="${o.c1}"/>${o.motif === "trefles" ? [[cx - 10, top + 14], [cx + 12, top + 24], [cx - 4, top + 32]].map(([x, y]) => `<g fill="${o.c2}"><circle cx="${x}" cy="${y - 2}" r="2.6"/><circle cx="${x - 2.4}" cy="${y + 1.6}" r="2.6"/><circle cx="${x + 2.4}" cy="${y + 1.6}" r="2.6"/></g>`).join("") : ""}<path d="M${cx - 11} ${top} Q${cx} ${top + 12} ${cx + 11} ${top}" fill="none" stroke="${o.c2}" stroke-width="3.6"/>${o.type === "royal" ? `<path d="M${TL - 2} ${top + 6} L${TR + 2} ${bot - 10}" stroke="${o.c2}" stroke-width="9" opacity=".9"/><path d="M${TL - 2} ${top + 6} L${TR + 2} ${bot - 10}" stroke="#00000030" stroke-width="1" stroke-dasharray="2 3"/>` : ""}`;
  const corps = `
   <defs><clipPath id="${id}"><path d="${torso}"/></clipPath></defs>
   ${jambes}${pied(cx - lw / 2 - 3)}${pied(cx + lw / 2 + 3)}
   <g class="torso">
     ${bras(TL - 1, "armL", 1)}${bras(TR + 1, "armR", -1)}
     ${jupe}${haut}
     ${a("sacoche") ? `<path d="M${TL + 2} ${top + 2} L${TR + 6} ${bot + 6}" stroke="#6b4a2a" stroke-width="3"/><rect x="${TR - 4}" y="${bot - 4}" width="24" height="20" rx="5" fill="#8a5a2e" stroke="#4e3420" stroke-width="1.5"/><path d="M${TR + 2} ${bot - 4} q4 -10 10 -4" stroke="#5e8a3a" stroke-width="3" fill="none"/><circle cx="${TR + 8}" cy="${bot + 6}" r="2.5" fill="#e8b64a"/>` : ""}
     ${a("ceinture-balle") ? `<path d="M${TL - 8} ${bot - 14} Q${cx} ${bot - 20} ${TR + 8} ${bot - 14} L${TR + 10} ${bot + 4} Q${cx} ${bot - 2} ${TL - 10} ${bot + 4}Z" fill="#5a3a1e" stroke="#2a1a0c" stroke-width="1.5"/>${[-18, -6, 6, 18].map((d) => `<path d="M${cx + d} ${bot - 16} V${bot + 1}" stroke="#8a6232" stroke-width="2"/>`).join("")}` : ""}
     ${a("ousekh") ? `<path d="M${cx - 26} ${top - 2} Q${cx} ${top + 34} ${cx + 26} ${top - 2} Q${cx} ${top + 14} ${cx - 26} ${top - 2}Z" fill="#2b8aa0"/>${[6, 12, 18].map((d) => `<path d="M${cx - 24 + d / 2} ${top} Q${cx} ${top + 14 + d} ${cx + 24 - d / 2} ${top}" stroke="${d === 12 ? "#e8b64a" : "#a3342a"}" stroke-width="2.6" fill="none"/>`).join("")}` : ""}
     ${a("collier") ? `<path d="M${cx - 16} ${top + 1} Q${cx} ${top + 20} ${cx + 16} ${top + 1}" stroke="#2b5aa8" stroke-width="4.5" fill="none" stroke-dasharray="4 2.5"/><circle cx="${cx}" cy="${top + 12}" r="3.4" fill="#e8b64a"/>` : ""}
   </g>`;
  const vh = o.buste ? 150 : 214, W = 196 * o.sc, H = vh * o.sc;
  return `<svg class="mfig${o.buste ? " mfig--bust" : ""}" viewBox="-8 0 196 ${vh}" width="${W}" height="${H}" role="img" aria-label="${o.nom}">${corps}<g class="headg"><g transform="translate(90 72) scale(1.5) translate(-80 -58)">${head}</g></g></svg>`;
}

// Les tenues créées dans l'atelier (ajoutées à la fin de la liste, gardées sur le téléphone).
export type TenuePerso = { nom: string; type: string; c1: string; c2: string; motif?: string };
const CLE_TENUES = "civ-tenues";
export function tenuesPerso(): TenuePerso[] { try { return JSON.parse(localStorage.getItem(CLE_TENUES) || "[]"); } catch { return []; } }
const NB_BASE = TENUES.length;
for (const t of tenuesPerso()) TENUES.push({ ...t, epoque: "perso" });
export function creerTenue(t: TenuePerso): number { const l = [...tenuesPerso(), t]; try { localStorage.setItem(CLE_TENUES, JSON.stringify(l)); } catch { /* rien */ } TENUES.push({ ...t, epoque: "perso" }); return NB_BASE + l.length - 1; }
export const TYPES_TENUE: [string, string][] = [["peau", "Peaux de bêtes"], ["pagne", "Pagne"], ["kaunakes", "Jupe de laine (kaunakès)"], ["robe", "Robe longue"], ["fourreau", "Robe fourreau"], ["royal", "Manteau drapé"], ["momie", "Bandelettes"]];
export const MOTIFS: [string, string][] = [["", "Uni"], ["franges", "Franges"], ["rayures", "Rayures"], ["filet", "Résille"], ["trefles", "Trèfles"]];
export const COULEURS_TISSU = ["#efe4cc", "#d9c79c", "#9c7448", "#6e4e2c", "#b4553a", "#7a2e2a", "#2b4a8c", "#2b8aa0", "#3e7a5a", "#e8b64a", "#fbf8ef", "#14110d"];
