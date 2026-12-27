// Les conteurs : trois personnages de Sumer, chacun avec sa voix et sa façon de raconter.
export type Conteur = {
  id: string;
  nom: string; titre: string; qui: string; genre: "femme" | "homme" | "enfant";
  image: string; couleur: string;
  hauteur: number; vitesse: number; // réglages de départ (le joueur peut les changer)
  annonce: string; essai: string; intros: string[]; relances: string[]; fins: string[]; aie?: string[]; coucou?: string[];
};
export const CONTEURS: Conteur[] = [
  {
    id: "kubaba", nom: "Kubaba", titre: "la cabaretière devenue reine de Kish", genre: "femme",
    qui: "D'après la Liste royale sumérienne, Kubaba tenait une taverne avant de devenir reine de Kish. Elle raconte avec malice, un pot de bière à la main.",
    image: "img/boutons/medaillon-cites.webp", couleur: "#A8572E", hauteur: 0.95, vitesse: 0.93, annonce: "Ce soir, je te raconte : {t}.",
    essai: "Approche, voyageur ! Je suis Kubaba. J'ai servi la bière à Kish avant d'en devenir la reine. Assieds-toi, je vais te raconter.",
    intros: ["Approche, voyageur, assieds-toi près du feu.", "Ah, te revoilà ! Pose ton sac, ma bière est fraîche.", "Écoute bien, voyageur, Kubaba va te raconter."],
    relances: ["Et ce n'est pas tout…", "Écoute la suite.", "Tu suis toujours ? Alors continuons.", "Attends, le meilleur arrive."],
    aie: ["Aïe ! Ma bière ! Tu as tout renversé !", "Hé ! On ne lance pas une reine, voyageur !", "Ouille… Heureusement que j'ai l'habitude des clients agités."],
    coucou: ["Tu as besoin de quelque chose, voyageur ?", "Oui ? Kubaba t'écoute."],
    fins: ["Voilà ce que je sais. Reviens me voir quand tu veux !", "C'est tout pour cette fois. Ma taverne t'attend.", "Et voilà ! À la tienne, voyageur."],
  },
  {
    id: "lunanna", nom: "Lu-Nanna", titre: "le vieux scribe d'Ur", genre: "homme",
    qui: "Un vieux maître de la « maison des tablettes ». Il a passé sa vie à copier les textes. Il parle lentement, d'une voix grave, comme on lit une tablette.",
    image: "img/boutons/medaillon-signes.webp", couleur: "#1F4E9C", hauteur: 0.72, vitesse: 0.86, annonce: "La leçon du jour : {t}.",
    essai: "Je suis Lu-Nanna, scribe d'Ur. Soixante ans que je presse le roseau dans l'argile. Écoute, élève, et retiens.",
    intros: ["Assieds-toi, élève. Ouvre grand les oreilles.", "Le roseau est prêt. Écoute ce qui est écrit.", "Voici ce que disent les tablettes."],
    relances: ["Poursuivons.", "Retiens bien ceci.", "Passons à la ligne suivante.", "Le scribe continue."],
    aie: ["Par Nisaba ! On ne lance pas un vieux scribe !", "Mes pauvres os… J'ai soixante ans, élève !", "Aïe ! Ma tablette a failli se briser !"],
    coucou: ["Oui, élève ?", "Que veux-tu apprendre ?"],
    fins: ["Ainsi s'achève la tablette.", "C'est fini pour aujourd'hui. Range ton roseau.", "Voilà. Que Nisaba, déesse des scribes, te garde."],
  },
  {
    id: "balam", nom: "Balam", titre: "le joueur de balle olmèque", genre: "homme",
    qui: "Il vient du Mexique, chez les Olmèques. Il frappe sa balle de caoutchouc avec les hanches et l'envoie valdinguer partout. Il connaît toute l'histoire, mais attention à sa balle !",
    image: "", couleur: "#6b4a2a", hauteur: 0.92, vitesse: 1.08, annonce: "Allez, je te raconte {t}, et après on joue !",
    essai: "Salut ! Moi c'est Balam, joueur de balle olmèque. Attention, ma balle rebondit partout !",
    intros: ["Attends, je pose ma balle… Voilà !", "Hop ! Écoute bien, ça va aller vite !", "Balam est là, la balle aussi !"],
    relances: ["Et hop, la suite !", "Tu suis ? On continue !", "Rebond suivant !", "Ce n'est pas fini !"],
    fins: ["Et voilà ! On reprend la partie ?", "Fini ! Ma balle m'attend.", "C'est tout ! Attention, je relance !"],
    aie: ["Hé ! Un joueur de balle, ça se respecte !", "Aïe ! Même ma balle tombe moins fort que moi.", "Ouille ! Faute ! Faute !"],
    coucou: ["Tu veux jouer ?", "Oui ? Vite, ma balle roule !"],
  },
  {
    id: "asu", nom: "Ninazu", titre: "l'asû, le médecin de Sumer", genre: "homme",
    qui: "À Sumer et à Babylone, l'asû soignait avec des plantes, des onguents et des bandages. Dès qu'un copain tombe trop fort, il accourt avec sa sacoche.",
    image: "", couleur: "#3e7a5a", hauteur: 0.85, vitesse: 0.95, annonce: "Laisse-moi t'expliquer {t}, calmement.",
    essai: "Bonjour, je suis Ninazu, l'asû. Un bobo ? Ma sacoche de plantes est toujours prête.",
    intros: ["Respire bien, et écoute.", "Assieds-toi, je vais t'expliquer.", "Pas de panique, je raconte."],
    relances: ["Ensuite…", "Voyons la suite.", "Continuons doucement."],
    fins: ["Voilà. Prends soin de toi !", "C'est fini. Bois de l'eau, surtout !", "Terminé. Repose-toi un peu."],
    aie: ["Aïe ! Même le médecin a besoin d'un médecin !", "Ouille… Je me soignerai tout seul.", "Hé ! Je suis là pour soigner, pas pour voler !"],
    coucou: ["Quelqu'un est blessé ?", "Oui ? Tout va bien ?"],
  },
  {
    id: "momie", nom: "Nebou", titre: "la momie zombie d'Égypte", genre: "homme",
    qui: "Une momie d'Égypte qui s'est réveillée. Elle avance les bras tendus, tout le monde s'enfuit… Si on la lance trop fort, ses bandelettes se défont !",
    image: "", couleur: "#8a7a52", hauteur: 0.62, vitesse: 0.82, annonce: "Approche… je vais te raconter… {t}…",
    essai: "Mmmh… Je suis Nebou… la momie… N'aie pas peur… je raconte bien.",
    intros: ["Mmmh… Réveillé… Écoute…", "Trois mille ans de sommeil… et me voilà…", "Approche… n'aie pas peur…"],
    relances: ["Mmmh… ensuite…", "Ce n'est pas fini…", "Écoute encore…"],
    fins: ["Voilà… Je retourne dormir…", "Fini… Où est mon sarcophage ?", "C'est tout… Mmmh…"],
    aie: ["Mes bandelettes ! Ne regarde pas !", "Ouuuh… Je me défais de partout !", "Hé ! Trois mille ans, et on me lance encore !"],
    coucou: ["Mmmh… Tu m'appelles ?", "Câlin ? Non ? Dommage…"],
  },
  {
    id: "se", nom: "Épi", titre: "l'épi d'orge de Sumer", genre: "enfant",
    qui: "Le petit guide de l'appli. Un épi d'orge : à Sumer, la même orge servait à faire le pain et la bière. Lequel des deux a fait naître les villes ? On ne sait toujours pas ! Il parle vite et il est curieux de tout.",
    image: "", couleur: "#C8962E", hauteur: 1.35, vitesse: 1.05, annonce: "Aujourd'hui, on découvre : {t} !",
    essai: "Coucou ! Je suis Épi, l'épi d'orge de Sumer. Avec moi, on fait du pain… ou de la bière ! On y va ?",
    intros: ["Coucou ! On y va ?", "Allez, je te raconte !", "Viens, c'est passionnant !"],
    relances: ["Et après…", "Tu sais quoi ?", "Ça continue !", "Attends, il y a encore mieux !"],
    aie: ["Hé ! Un épi, ça ne vole pas !", "Wouaaah ! J'ai perdu trois grains !", "Encore ! Non, je rigole… Aïe !"],
    coucou: ["Coucou ! On fait quoi ?", "Oui ? Je suis là !"],
    fins: ["Fini ! C'était bien, hein ?", "Et voilà ! On en lit une autre ?", "Terminé ! À bientôt !"],
  },
];
// Les personnages créés dans l'atelier : autant qu'on veut, chacun avec son nom, son genre, son allure et sa voix.
export type Cree = { id: string; nom: string; genre: "femme" | "homme" };
const CLE_CREES = "civ-crees";
export function crees(): Cree[] { try { return JSON.parse(localStorage.getItem(CLE_CREES) || "[]"); } catch { return []; } }
function ecrire(l: Cree[]) { try { localStorage.setItem(CLE_CREES, JSON.stringify(l)); } catch { /* rien */ } }
export function creerPerso(nom: string, genre: "femme" | "homme"): string { const id = "cree-" + Date.now().toString(36); ecrire([...crees(), { id, nom, genre }]); return id; }
export function modifierPerso(id: string, p: Partial<Cree>) { ecrire(crees().map((c) => (c.id === id ? { ...c, ...p } : c))); }
export function supprimerPerso(id: string) { ecrire(crees().filter((c) => c.id !== id)); }
function versConteur(c: Cree): Conteur {
  return {
    id: c.id as Conteur["id"], nom: c.nom || "Sans nom", titre: "créé dans l'atelier", genre: c.genre,
    qui: "Un personnage que tu as créé toi-même dans l'atelier.", image: "", couleur: "#5E7A2E",
    hauteur: c.genre === "femme" ? 1.05 : 0.85, vitesse: 0.95, annonce: "Aujourd'hui, je vais te parler de {t}.",
    essai: `Salut ! Je suis ${c.nom || "ton personnage"}. C'est toi qui m'as créé${c.genre === "femme" ? "e" : ""} ! Je suis prêt${c.genre === "femme" ? "e" : ""} à raconter.`,
    intros: ["Bienvenue, ami !", "Me voici, prêt à raconter.", "Installe-toi bien."],
    aie: ["Aïe ! Doucement !", "Hé ! Ça ne se fait pas !", "Ouille, ma tête…"], coucou: ["Oui ? Je suis là.", "Tu m'appelles ?"],
    relances: ["Et ensuite…", "Continuons.", "Écoute ça.", "La suite est passionnante."],
    fins: ["Voilà pour cette page !", "C'est fini. À bientôt !", "Merci de m'avoir écouté."],
  };
}
/** Tous les conteurs : les trois de l'appli, puis ceux créés dans l'atelier. */
export function tousConteurs(): Conteur[] { return [...CONTEURS, ...crees().map(versConteur)]; }
export const conteurDe = (id?: string) => tousConteurs().find((c) => c.id === id) ?? CONTEURS[0];
export const auHasard = <T,>(l: T[]) => l[Math.floor(Math.random() * l.length)];

/** Ce que Balam raconte entre deux coups de balle (faits vérifiés). */
export const FAITS_BALAM = [
  "Le jeu de balle existe depuis au moins 1650 avant Jésus-Christ, au Mexique et en Amérique centrale.",
  "Ma balle est en caoutchouc plein. Certaines pesaient jusqu'à 4 kilos !",
  "On frappe la balle surtout avec les hanches, pas avec les pieds. C'est pour ça que j'ai cette grosse ceinture.",
  "Le plus vieux terrain connu est à Paso de la Amada, au Mexique. Il a environ 3 600 ans.",
  "Des balles de caoutchouc vieilles d'environ 3 600 ans ont été trouvées à El Manatí, au Mexique.",
  "Les anneaux de pierre où passe la balle sont arrivés bien plus tard dans l'histoire du jeu.",
  "Pendant que je joue, à Babylone, Hammurabi fait graver ses lois sur une grande pierre.",
  "Les Olmèques, mon peuple, ont sculpté des têtes géantes en pierre, avec des casques comme le mien !",
  "Les Sumériens ont inventé l'écriture vers 3300 avant Jésus-Christ. Moi j'ai inventé le rebond !",
];

/** Ce que dit le médecin en soignant (faits : asû mésopotamien, lois de Hammurabi, papyrus Edwin Smith). */
export const SOINS = [
  "Un peu d'onguent de plantes, un bandage, et ça ira mieux.",
  "À Babylone, les lois de Hammurabi fixaient même le prix des soins du médecin !",
  "Ne bouge pas. Un emplâtre de farine et de plantes, comme on faisait à Sumer.",
  "En Égypte, un vieux papyrus de médecine explique déjà comment soigner les blessures.",
  "Voilà ! Et la prochaine fois, évite de te faire lancer !",
];

export const PEUR_MOMIE = ["Aaah ! La momie !", "Au secours, elle arrive !", "Ne me touche pas, Nebou !", "Cours, cours !"];
