// Mode apprentissage : signes cunéiformes, vocabulaire, grammaire, phrases, prononciation.
// Signes et lectures : liste officielle des signes Oracc (OSL). Sens : dictionnaire sumérien de Pennsylvanie (ePSD).
// Prononciation : reconstituée par les chercheurs (personne n'a entendu le sumérien depuis 4 000 ans).

export type Signe = { c: string; lu: string; nom: string; sens: string; dit: string; lecon: number };
// « dit » : comment le lire à voix haute en français (š = ch, ŋ = ng, ḫ = kh, u = ou).
export const SIGNES: Signe[] = [
  { c: "𒀭", lu: "an / diŋir", nom: "AN", sens: "ciel ; dieu (devant un nom de dieu)", dit: "ane, diñguir", lecon: 1 },
  { c: "𒆠", lu: "ki", nom: "KI", sens: "terre, lieu", dit: "ki", lecon: 1 },
  { c: "𒌓", lu: "ud / utu", nom: "UD", sens: "jour ; soleil ; le dieu Soleil", dit: "oud, outou", lecon: 1 },
  { c: "𒀀", lu: "a", nom: "A", sens: "eau", dit: "a", lecon: 1 },
  { c: "𒈗", lu: "lugal", nom: "LUGAL", sens: "roi (mot à mot : grand homme)", dit: "lougal", lecon: 1 },
  { c: "𒂍", lu: "e₂", nom: "E₂", sens: "maison, temple", dit: "é", lecon: 1 },
  { c: "𒇽", lu: "lu₂", nom: "LU₂", sens: "homme, personne", dit: "lou", lecon: 1 },
  { c: "𒊩", lu: "munus", nom: "SAL", sens: "femme", dit: "mounous", lecon: 1 },
  { c: "𒌉", lu: "dumu / tur", nom: "TUR", sens: "enfant, fils ; petit", dit: "doumou, tour", lecon: 2 },
  { c: "𒂗", lu: "en", nom: "EN", sens: "seigneur ; grand prêtre", dit: "ène", lecon: 2 },
  { c: "𒎏", lu: "nin", nom: "NIN", sens: "dame, reine", dit: "nine", lecon: 2 },
  { c: "𒆳", lu: "kur", nom: "KUR", sens: "montagne ; pays étranger", dit: "kour", lecon: 2 },
  { c: "𒌷", lu: "uru", nom: "URU", sens: "ville", dit: "ourou", lecon: 2 },
  { c: "𒌦", lu: "kalam", nom: "KALAM", sens: "le Pays (Sumer)", dit: "kalam", lecon: 2 },
  { c: "𒅗", lu: "ka / dug₄", nom: "KA", sens: "bouche ; dire", dit: "ka, doug", lecon: 2 },
  { c: "𒋗", lu: "šu", nom: "ŠU", sens: "main", dit: "chou", lecon: 2 },
  { c: "𒃻", lu: "ninda / ŋar", nom: "GAR", sens: "pain ; placer", dit: "ninnda, ngar", lecon: 3 },
  { c: "𒁉", lu: "kaš / bi", nom: "BI", sens: "bière", dit: "kach, bi", lecon: 3 },
  { c: "𒊺", lu: "še", nom: "ŠE", sens: "orge", dit: "ché", lecon: 3 },
  { c: "𒄞", lu: "gu₄", nom: "GUD", sens: "bœuf", dit: "gou", lecon: 3 },
  { c: "𒇻", lu: "udu", nom: "LU", sens: "mouton", dit: "oudou", lecon: 3 },
  { c: "𒄩", lu: "ku₆", nom: "HA", sens: "poisson", dit: "kou", lecon: 3 },
  { c: "𒄷", lu: "mušen", nom: "HU", sens: "oiseau", dit: "mouchène", lecon: 3 },
  { c: "𒄑", lu: "ŋiš", nom: "GIŠ", sens: "arbre, bois", dit: "nguich", lecon: 3 },
  { c: "𒊕", lu: "saŋ", nom: "SAG", sens: "tête", dit: "sang", lecon: 4 },
  { c: "𒅆", lu: "igi", nom: "IGI", sens: "œil ; devant", dit: "igui", lecon: 4 },
  { c: "𒈬", lu: "mu", nom: "MU", sens: "nom ; année", dit: "mou", lecon: 4 },
  { c: "𒁾", lu: "dub", nom: "DUB", sens: "tablette", dit: "doub", lecon: 4 },
  { c: "𒃲", lu: "gal", nom: "GAL", sens: "grand", dit: "gal", lecon: 4 },
  { c: "𒉡", lu: "nu", nom: "NU", sens: "non, ne… pas", dit: "nou", lecon: 4 },
  { c: "𒈨", lu: "me", nom: "ME", sens: "pouvoir divin ; être", dit: "mé", lecon: 4 },
  { c: "𒍣", lu: "zi", nom: "ZI", sens: "vie ; juste", dit: "zi", lecon: 4 },
  { c: "𒁺", lu: "du / ra₂ / gub", nom: "DU", sens: "aller ; se tenir debout", dit: "dou, ra, goub", lecon: 5 },
  { c: "𒆕", lu: "du₃", nom: "KAK", sens: "construire", dit: "dou", lecon: 5 },
  { c: "𒁮", lu: "dam", nom: "DAM", sens: "époux, épouse", dit: "dam", lecon: 5 },
  { c: "𒂼", lu: "ama", nom: "AMA", sens: "mère", dit: "ama", lecon: 5 },
  { c: "𒀯", lu: "mul", nom: "MUL", sens: "étoile", dit: "moul", lecon: 5 },
  { c: "𒌗", lu: "iti", nom: "ITI", sens: "mois", dit: "iti", lecon: 5 },
  { c: "𒁹", lu: "diš", nom: "DIŠ", sens: "un (chiffre 1)", dit: "dich", lecon: 6 },
  { c: "𒌋", lu: "u", nom: "U", sens: "dix (chiffre 10)", dit: "ou", lecon: 6 },
];
export const LECONS = [
  { n: 1, titre: "Le ciel, la terre et les gens", texte: "Les premiers signes étaient des dessins. 𒀭 était une étoile : il veut dire « ciel », et placé devant un nom, il indique un dieu." },
  { n: 2, titre: "La famille et le pays", texte: "Beaucoup de signes ont plusieurs lectures. 𒅗 se lit « ka » (bouche) ou « dug₄ » (dire) : c'est le contexte qui décide." },
  { n: 3, titre: "Manger et boire", texte: "Le pain, la bière, l'orge : les premiers comptes de l'histoire parlent de nourriture." },
  { n: 4, titre: "Le corps et l'écrit", texte: "𒁾 « dub », la tablette : le scribe se disait « dub-sar », celui qui écrit les tablettes." },
  { n: 5, titre: "Agir et construire", texte: "Les rois écrivaient : « tel dieu, son temple, il a construit » (𒆕 du₃)." },
  { n: 6, titre: "Compter", texte: "Les Sumériens comptaient par 60. Les clous verticaux font les unités, les chevrons les dizaines." },
];

export const GRAMMAIRE = [
  { titre: "L'ordre des mots", texte: "Le verbe est toujours à la fin. On dit « le roi la maison a construit » : lugal-e e₂ mu-du₃." },
  { titre: "Pas de genre", texte: "Le sumérien ne fait pas de différence entre masculin et féminin. Il sépare les personnes des choses." },
  { titre: "Des petits bouts collés", texte: "Le sens se fait en collant des morceaux au mot. Ils s'ajoutent à la fin du groupe de mots." },
  { titre: "-e : celui qui agit", texte: "lugal-e = « le roi (qui fait l'action) ». Ce -e marque l'auteur d'une action qui a un objet." },
  { titre: "-ra : pour quelqu'un", texte: "lugal-ra = « pour le roi »." },
  { titre: "-a : dans", texte: "e₂-a = « dans la maison »." },
  { titre: "-ta : depuis", texte: "kur-ta = « depuis la montagne »." },
  { titre: "-še₃ : vers", texte: "uru-še₃ = « vers la ville »." },
  { titre: "Mon, ton, son", texte: "-ŋu₁₀ = mon (e₂-ŋu₁₀, ma maison) ; -zu = ton ; -a-ni = son, pour une personne ; -bi = son, pour une chose." },
  { titre: "Le pluriel", texte: "-ene pour les personnes (lugal-ene, les rois) ; ou le mot répété (kur-kur, les pays)." },
  { titre: "Le verbe", texte: "Devant le verbe, des préfixes disent qui fait quoi, et pour qui. mu-na-du₃ = « il lui a construit »." },
];

export type Phrase = { su: string; signes: string; mot: string; fr: string; dit: string; source: string };
// Phrases tirées de vraies inscriptions (formules de construction des rois), ou mots attestés.
export const PHRASES: Phrase[] = [
  { su: "lugal", signes: "𒈗", mot: "roi", fr: "Roi.", dit: "lougal", source: "mot attesté" },
  { su: "lugal kalam-ma", signes: "𒈗 𒌦 𒈠", mot: "roi | du Pays", fr: "Roi du Pays (de Sumer).", dit: "lougal kalama", source: "titre royal" },
  { su: "lugal ki-en-gi ki-uri", signes: "𒈗 𒆠 𒂗 𒄀 𒆠 𒌵", mot: "roi | Sumer | Akkad", fr: "Roi de Sumer et d'Akkad.", dit: "lougal kiénngui kiouri", source: "titre des rois d'Ur" },
  { su: "e₂-a-ni mu-na-du₃", signes: "𒂍 𒀀 𒉌 𒈬 𒈾 𒆕", mot: "sa maison | il lui a construit", fr: "Il lui a construit sa maison (son temple).", dit: "éani mounadou", source: "formule des inscriptions royales" },
  { su: "dub-sar", signes: "𒁾 𒊬", mot: "tablette | écrire", fr: "Scribe.", dit: "doubsar", source: "mot attesté" },
  { su: "e₂-dub-ba-a", signes: "𒂍 𒁾 𒁀 𒀀", mot: "maison | des tablettes", fr: "L'école (la maison des tablettes).", dit: "édoubbaa", source: "mot attesté" },
  { su: "dumu e₂-dub-ba-a", signes: "𒌉 𒂍 𒁾 𒁀 𒀀", mot: "enfant | de l'école", fr: "Écolier.", dit: "doumou édoubbaa", source: "textes d'école" },
  { su: "ninda kaš", signes: "𒃻 𒁉", mot: "pain | bière", fr: "Pain et bière.", dit: "ninnda kach", source: "comptes de rations" },
];

export const PRONONCIATION = [
  ["š", "ch (comme « chat »)"], ["ŋ (ĝ)", "ng (comme « parking »)"], ["ḫ", "kh (comme la jota espagnole)"],
  ["u", "ou"], ["e", "é"], ["g", "toujours dur (gu)"], ["s", "toujours s (jamais z)"], ["chiffres ₂ ₃", "ils ne se prononcent pas : ils séparent deux signes de même son"],
];
