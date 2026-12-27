// Les conteurs : trois personnages de Sumer, chacun avec sa voix et sa façon de raconter.
export type Conteur = {
  id: "kubaba" | "lunanna" | "se";
  nom: string; titre: string; qui: string; genre: "femme" | "homme" | "enfant";
  image: string; couleur: string;
  hauteur: number; vitesse: number; // réglages de départ (le joueur peut les changer)
  annonce: string; essai: string; intros: string[]; relances: string[]; fins: string[];
};
export const CONTEURS: Conteur[] = [
  {
    id: "kubaba", nom: "Kubaba", titre: "la cabaretière devenue reine de Kish", genre: "femme",
    qui: "D'après la Liste royale sumérienne, Kubaba tenait une taverne avant de devenir reine de Kish. Elle raconte avec malice, un pot de bière à la main.",
    image: "img/boutons/medaillon-cites.webp", couleur: "#A8572E", hauteur: 0.95, vitesse: 0.93, annonce: "Ce soir, je te raconte : {t}.",
    essai: "Approche, voyageur ! Je suis Kubaba. J'ai servi la bière à Kish avant d'en devenir la reine. Assieds-toi, je vais te raconter.",
    intros: ["Approche, voyageur, assieds-toi près du feu.", "Ah, te revoilà ! Pose ton sac, ma bière est fraîche.", "Écoute bien, voyageur, Kubaba va te raconter."],
    relances: ["Et ce n'est pas tout…", "Écoute la suite.", "Tu suis toujours ? Alors continuons.", "Attends, le meilleur arrive."],
    fins: ["Voilà ce que je sais. Reviens me voir quand tu veux !", "C'est tout pour cette fois. Ma taverne t'attend.", "Et voilà ! À la tienne, voyageur."],
  },
  {
    id: "lunanna", nom: "Lu-Nanna", titre: "le vieux scribe d'Ur", genre: "homme",
    qui: "Un vieux maître de la « maison des tablettes ». Il a passé sa vie à copier les textes. Il parle lentement, d'une voix grave, comme on lit une tablette.",
    image: "img/boutons/medaillon-signes.webp", couleur: "#1F4E9C", hauteur: 0.72, vitesse: 0.86, annonce: "La leçon du jour : {t}.",
    essai: "Je suis Lu-Nanna, scribe d'Ur. Soixante ans que je presse le roseau dans l'argile. Écoute, élève, et retiens.",
    intros: ["Assieds-toi, élève. Ouvre grand les oreilles.", "Le roseau est prêt. Écoute ce qui est écrit.", "Voici ce que disent les tablettes."],
    relances: ["Poursuivons.", "Retiens bien ceci.", "Passons à la ligne suivante.", "Le scribe continue."],
    fins: ["Ainsi s'achève la tablette.", "C'est fini pour aujourd'hui. Range ton roseau.", "Voilà. Que Nisaba, déesse des scribes, te garde."],
  },
  {
    id: "se", nom: "Épi", titre: "l'épi d'orge de Sumer", genre: "enfant",
    qui: "Le petit guide de l'appli. Un épi d'orge : à Sumer, la même orge servait à faire le pain et la bière. Lequel des deux a fait naître les villes ? On ne sait toujours pas ! Il parle vite et il est curieux de tout.",
    image: "", couleur: "#C8962E", hauteur: 1.35, vitesse: 1.05, annonce: "Aujourd'hui, on découvre : {t} !",
    essai: "Coucou ! Je suis Épi, l'épi d'orge de Sumer. Avec moi, on fait du pain… ou de la bière ! On y va ?",
    intros: ["Coucou ! On y va ?", "Allez, je te raconte !", "Viens, c'est passionnant !"],
    relances: ["Et après…", "Tu sais quoi ?", "Ça continue !", "Attends, il y a encore mieux !"],
    fins: ["Fini ! C'était bien, hein ?", "Et voilà ! On en lit une autre ?", "Terminé ! À bientôt !"],
  },
];
export const conteurDe = (id?: string) => CONTEURS.find((c) => c.id === id) ?? CONTEURS[0];
export const auHasard = <T,>(l: T[]) => l[Math.floor(Math.random() * l.length)];
