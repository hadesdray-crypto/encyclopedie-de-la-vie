// Section « Religions » : les trois grandes religions nées au Proche-Orient (judaïsme, christianisme, islam)
// et les ressemblances que les historiens relèvent avec des textes plus anciens (Sumer, Babylone, Égypte).
// Règle : on présente les faits (dates des textes, ce qu'ils racontent), puis les explications proposées par les chercheurs,
// sans trancher à la place du lecteur. Pour les croyants, ces textes ont un autre sens que pour l'historien.

export const RELIGIONS = [
  {
    id: "judaisme", nom: "Le judaïsme", symbole: "✡", couleur: "#1F4E9C",
    origine: "Né chez les Israélites, au pays de Canaan (Israël et Palestine actuels). Les plus anciens textes de la Bible hébraïque datent d'environ -1000 à -500 ; ils sont mis en forme en grande partie entre -600 et -400.",
    texte: "La Bible hébraïque (Tanakh), dont la Torah : les cinq premiers livres (Genèse, Exode, Lévitique, Nombres, Deutéronome).",
    croyance: "Un seul Dieu, qui fait alliance avec Abraham puis avec le peuple d'Israël, à qui il donne la Loi par Moïse.",
    lien: "Abraham, d'après la Genèse, vient d'« Ur des Chaldéens », en Mésopotamie (Genèse 11, 31). Une partie de la Bible a été rédigée pendant ou après l'exil des Judéens à Babylone (-587 à -539).",
    fideles: "environ 15 millions de personnes (Pew Research Center, chiffres de 2020)",
  },
  {
    id: "christianisme", nom: "Le christianisme", symbole: "✝", couleur: "#A8572E",
    origine: "Né au Ier siècle en Judée, autour de Jésus de Nazareth, juif de Galilée, mort vers l'an 30. Il se répand dans l'Empire romain.",
    texte: "La Bible chrétienne : l'Ancien Testament (repris de la Bible hébraïque) et le Nouveau Testament (Évangiles, lettres des apôtres), écrit en grec entre environ 50 et 120.",
    croyance: "Un seul Dieu ; Jésus est reconnu comme le Christ, le Fils de Dieu, mort et ressuscité.",
    lien: "Il reprend tous les récits de la Genèse (création, déluge, tour de Babel, Abraham) : les ressemblances avec les textes mésopotamiens le concernent donc aussi.",
    fideles: "environ 2,3 milliards de personnes (Pew Research Center, chiffres de 2020)",
  },
  {
    id: "islam", nom: "L'islam", symbole: "☪", couleur: "#2E7D4F",
    origine: "Né au VIIe siècle en Arabie, autour du prophète Mahomet (Muhammad), à La Mecque puis à Médine (l'Hégire, en 622).",
    texte: "Le Coran, en arabe, mis par écrit au VIIe siècle. Il reprend de nombreuses figures de la Bible : Adam, Noé (Nûh), Abraham (Ibrâhîm), Moïse (Mûsâ), Jésus (Îsâ).",
    croyance: "Un seul Dieu (Allah) ; Mahomet est le dernier des prophètes, après Abraham, Moïse et Jésus.",
    lien: "Le récit du déluge de Noé occupe toute la sourate 71 et une partie de la sourate 11. Abraham y est présenté comme le père des croyants, comme dans la Bible.",
    fideles: "environ 2 milliards de personnes (Pew Research Center, chiffres de 2020)",
  },
];

export type Parallele = {
  id: string; titre: string; ancien: string; ancienDate: string; ancienSource: string;
  recit: string; ressemblances: string[]; differences: string[]; explication: string; tablette?: string;
};

export const PARALLELES: Parallele[] = [
  {
    id: "deluge", titre: "Le Déluge", tablette: "gilgamesh",
    ancien: "Ziusudra (Sumer), Atrahasis (Babylone), Utnapishtim (épopée de Gilgamesh)", ancienDate: "Récit sumérien : copies vers -1700 ; Atrahasis : vers -1700 ; Gilgamesh, tablette XI : copie de Ninive vers -650 (texte plus ancien)",
    ancienSource: "Tablette XI de l'épopée de Gilgamesh (British Museum, K 3375), « Genèse d'Eridu » sumérienne, poème d'Atrahasis",
    recit: "Les dieux décident de noyer l'humanité. Un dieu (Enki ou Ea) prévient un homme juste et lui dit de construire un grand bateau, d'y mettre sa famille et des animaux. Après la tempête, le bateau s'arrête sur une montagne ; l'homme lâche des oiseaux pour savoir si la terre est sèche, puis fait un sacrifice.",
    ressemblances: ["Un homme choisi est prévenu et construit un bateau.", "Il y fait monter sa famille et des animaux.", "Le bateau s'échoue sur une montagne (Nisir dans Gilgamesh ; Ararat dans la Genèse 8, 4 ; le mont Jûdî dans le Coran 11, 44).", "Des oiseaux sont lâchés : colombe, hirondelle et corbeau dans Gilgamesh ; corbeau et colombe dans la Genèse 8, 6-12.", "Un sacrifice à la fin, dont la divinité « sent l'odeur agréable » (Gilgamesh XI ; Genèse 8, 21)."],
    differences: ["En Mésopotamie, plusieurs dieux, et le déluge vient parfois du bruit des humains qui les dérange (Atrahasis).", "Dans la Bible et le Coran, un seul Dieu, et le déluge punit le mal et l'injustice des hommes.", "Dans le Coran, un des fils de Noé refuse de monter et se noie (11, 42-43)."],
    explication: "C'est la ressemblance la plus étudiée. La tablette XI a été publiée par George Smith en 1872 et a fait sensation. La plupart des historiens pensent que le récit biblique reprend une tradition mésopotamienne plus ancienne, connue dans tout le Proche-Orient. Les croyants y voient souvent le souvenir d'un même événement, raconté de deux façons.",
  },
  {
    id: "creation", titre: "La création du monde : les eaux et le ciel séparés", tablette: "gilgamesh",
    ancien: "Enuma Elish (Babylone) et l'ouverture sumérienne de « Gilgamesh, Enkidu et le monde d'en bas »", ancienDate: "Enuma Elish : vers -1100 (peut-être plus ancien) ; texte sumérien : copies vers -1800",
    ancienSource: "Tablettes de l'Enuma Elish (bibliothèque d'Assurbanipal, Ninive) ; dans l'appli, la tablette « Gilgamesh, Enkidu et le monde d'en bas », lignes 8-9",
    recit: "Au début, il n'y a que des eaux (Apsû, l'eau douce, et Tiamat, la mer). Le dieu Marduk coupe Tiamat en deux : une moitié fait le ciel, l'autre la terre. En sumérien, on lit aussi : « quand le ciel fut séparé de la terre ».",
    ressemblances: ["Au commencement, les eaux et l'abîme (« tehôm » dans la Genèse 1, 2, un mot proche de « Tiamat »).", "Le ciel est créé en séparant les eaux d'en haut et d'en bas (Genèse 1, 6-8).", "La création se fait en étapes, et les astres sont mis en place pour marquer le temps."],
    differences: ["Dans l'Enuma Elish, la création naît d'un combat entre dieux.", "Dans la Genèse, un seul Dieu crée par sa parole, sans combat."],
    explication: "Le lien « tehôm / Tiamat » est accepté par beaucoup de linguistes : les deux mots viennent d'une même racine sémitique. Beaucoup de chercheurs pensent que la Genèse 1, rédigée vers l'époque de l'exil à Babylone, répond à ce récit : même cadre, mais un seul Dieu. Ce point reste discuté.",
  },
  {
    id: "argile", titre: "L'homme façonné avec de l'argile",
    ancien: "Enki et Ninmah (Sumer) ; Atrahasis (Babylone)", ancienDate: "Copies vers -1800 à -1700",
    ancienSource: "Poème sumérien « Enki et Ninmah » ; poème babylonien d'Atrahasis",
    recit: "Les dieux sont fatigués de travailler. Enki fait façonner les humains avec de l'argile, pour qu'ils travaillent à leur place. Dans Atrahasis, l'argile est mêlée au sang d'un dieu.",
    ressemblances: ["L'homme est fait de terre ou d'argile : « Dieu forma l'homme de la poussière de la terre » (Genèse 2, 7) ; « Il a créé l'homme d'argile » (Coran 55, 14).", "Un souffle ou un élément divin lui donne la vie (le souffle de vie dans la Genèse ; le sang d'un dieu dans Atrahasis)."],
    differences: ["En Mésopotamie, l'homme est créé pour servir les dieux et les nourrir.", "Dans la Bible et le Coran, l'homme est créé par un Dieu unique, qui lui confie la terre."],
    explication: "L'idée de l'homme modelé dans la terre se retrouve dans beaucoup de cultures (Égypte, Grèce…). Les historiens y voient une image commune à tout le Proche-Orient, plutôt qu'un emprunt direct.",
  },
  {
    id: "eden", titre: "Le jardin des origines : Dilmun et l'Éden",
    ancien: "Enki et Ninhursag (Sumer)", ancienDate: "Copies vers -1800",
    ancienSource: "Poème sumérien « Enki et Ninhursag », tablette de Nippur",
    recit: "Dilmun est un pays pur, où il n'y a ni maladie ni vieillesse. Enki mange des plantes interdites et tombe malade. La déesse fait naître des divinités pour soigner chaque partie de son corps ; celle de la côte s'appelle Nin-ti.",
    ressemblances: ["Un jardin parfait au début, sans mort ni maladie.", "Une nourriture interdite est mangée, et cela entraîne une punition.", "Une « dame de la côte » (Nin-ti) : en sumérien, « ti » veut dire à la fois « côte » et « vie ». Ève, faite d'une côte d'Adam, est appelée « la mère de tous les vivants » (Genèse 3, 20)."],
    differences: ["Dans le récit sumérien, c'est un dieu qui désobéit, pas les humains.", "L'Éden et le jardin du Coran (Adam et son épouse, sourate 2, 35-36 et sourate 7) parlent de la faute des premiers humains."],
    explication: "Le jeu de mots « Nin-ti » a été proposé par Samuel Noah Kramer dans les années 1940. C'est une hypothèse célèbre, mais beaucoup de chercheurs la jugent fragile. Dilmun correspond aujourd'hui à Bahreïn : un vrai pays, que les Sumériens voyaient comme un paradis.",
  },
  {
    id: "serpent", titre: "Le serpent et l'immortalité perdue", tablette: "gilgamesh",
    ancien: "Épopée de Gilgamesh, tablette XI", ancienDate: "Version babylonienne vers -1200 ; copie de Ninive vers -650",
    ancienSource: "Tablette XI de l'épopée de Gilgamesh",
    recit: "Gilgamesh trouve au fond de l'eau une plante qui rend la jeunesse. Pendant qu'il se baigne, un serpent la vole et la mange, puis change de peau. Gilgamesh rentre sans l'immortalité.",
    ressemblances: ["Un serpent fait perdre aux hommes la vie éternelle.", "L'immortalité est liée à une plante ou à un arbre (l'arbre de vie, Genèse 3, 22)."],
    differences: ["Dans Gilgamesh, le serpent est un simple animal qui vole une plante.", "Dans la Genèse, le serpent parle et pousse à désobéir à Dieu."],
    explication: "Le serpent qui « rajeunit » en changeant de peau est une image ancienne de l'immortalité. Les chercheurs y voient un thème commun, sans pouvoir prouver un emprunt.",
  },
  {
    id: "babel", titre: "La tour de Babel et les ziggourats",
    ancien: "La ziggourat Etemenanki de Babylone ; le récit sumérien d'« Enmerkar et le seigneur d'Aratta »", ancienDate: "Etemenanki reconstruite vers -600 ; Enmerkar : copies vers -1800",
    ancienSource: "Fouilles de Babylone (Robert Koldewey, 1899-1917) ; tablette de Babylone sur Etemenanki ; poème d'Enmerkar",
    recit: "À Babylone, la grande ziggourat Etemenanki (« maison du fondement du ciel et de la terre ») montait à environ 90 mètres. Dans le poème d'Enmerkar, on parle d'un temps où tous les peuples parlaient une seule langue, puis Enki change les paroles.",
    ressemblances: ["Une tour de briques cuites et de bitume « dont le sommet touche au ciel », à Babel, c'est-à-dire Babylone (Genèse 11, 1-9).", "Un temps où l'humanité n'avait qu'une seule langue, puis la confusion des langues (Enmerkar et Genèse 11)."],
    differences: ["Pour les Babyloniens, la ziggourat était un temple, une fierté.", "Dans la Genèse, la tour est un signe d'orgueil, arrêté par Dieu."],
    explication: "Pour la plupart des historiens, la tour de Babel s'inspire des ziggourats de Babylone, que les Judéens exilés ont pu voir. Le lien avec Enmerkar est discuté : le passage peut se traduire de deux façons.",
  },
  {
    id: "moise", titre: "Le bébé dans un panier sur le fleuve",
    ancien: "Légende de la naissance de Sargon d'Akkad", ancienDate: "Texte écrit vers -700 (Sargon a régné vers -2334 à -2279)",
    ancienSource: "Tablettes néo-assyriennes de la « Légende de Sargon » (British Museum)",
    recit: "La mère de Sargon le met dans un panier de roseaux enduit de bitume et le confie au fleuve. Un puiseur d'eau le trouve et l'élève. Sargon devient roi.",
    ressemblances: ["Moïse bébé est mis dans une corbeille de joncs enduite de bitume et de poix, sur le Nil (Exode 2, 3).", "Il est recueilli et élevé par quelqu'un d'autre, puis devient un chef.", "On retrouve l'histoire de Moïse dans le Coran (sourate 20, 38-39 et sourate 28, 7)."],
    differences: ["Sargon devient roi par sa propre force.", "Moïse est sauvé par Dieu pour libérer son peuple."],
    explication: "C'est un thème connu dans de nombreuses cultures (Romulus et Rémus, Cyrus…). Les deux textes, celui de Sargon et celui de l'Exode, ont été écrits à peu près à la même époque. Les historiens hésitent sur qui a influencé qui.",
  },
  {
    id: "lois", titre: "« Œil pour œil » : les premières lois",
    ancien: "Codes d'Ur-Nammu (vers -2100) et de Hammurabi (vers -1754)", ancienDate: "Ur-Nammu : vers -2100 ; Hammurabi : stèle vers -1754 (Louvre)",
    ancienSource: "Stèle de Hammurabi (musée du Louvre) ; tablettes du code d'Ur-Nammu (Istanbul) — voir la bibliothèque de l'appli",
    recit: "Les rois écrivent des lois sous la forme « si quelqu'un fait ceci, alors… ». Le code de Hammurabi prévoit : si un homme crève l'œil d'un homme libre, on lui crève l'œil (loi 196).",
    ressemblances: ["« Œil pour œil, dent pour dent » (Exode 21, 24 ; Lévitique 24, 20) ; le Coran cite aussi cette règle donnée dans la Torah (5, 45).", "Même façon d'écrire : « si un homme… alors… ».", "Des cas très proches, comme le bœuf qui encorne quelqu'un (Hammurabi 250-252 ; Exode 21, 28-32)."],
    differences: ["En Mésopotamie, c'est le roi qui donne les lois, au nom des dieux.", "Dans la Bible, la Loi est donnée directement par Dieu à tout le peuple.", "Ur-Nammu punit souvent par des amendes, plus que par des châtiments corporels."],
    explication: "Les historiens parlent d'une tradition juridique commune au Proche-Orient. La ressemblance du « bœuf qui encorne » est si forte que beaucoup pensent à une source commune.",
  },
  {
    id: "patriarches", titre: "Les rois d'avant le Déluge et les patriarches",
    ancien: "Liste royale sumérienne", ancienDate: "Copies vers -1800 (prisme Weld-Blundell, Ashmolean Museum)",
    ancienSource: "Prisme Weld-Blundell (Oxford, Ashmolean Museum)",
    recit: "« La royauté descendit du ciel. » La liste donne huit rois avant le Déluge, avec des règnes immenses (des dizaines de milliers d'années), puis des règnes de plus en plus courts.",
    ressemblances: ["Une liste de dix patriarches avant le Déluge, de très longue vie : Mathusalem vit 969 ans (Genèse 5).", "Les vies raccourcissent après le Déluge, dans les deux cas."],
    differences: ["Les chiffres sumériens sont beaucoup plus grands (des milliers d'années).", "La Bible donne une généalogie de famille, pas une liste de rois."],
    explication: "Beaucoup de chercheurs voient un même modèle : un temps des origines où l'on vivait très longtemps, séparé de notre temps par le Déluge.",
  },
  {
    id: "juste", titre: "Le juste qui souffre : Job",
    ancien: "« Un homme et son dieu » (Sumer) ; « Ludlul bēl nēmeqi » (Babylone)", ancienDate: "Texte sumérien : vers -1800 ; Ludlul : vers -1200",
    ancienSource: "Tablettes de Nippur et de Ninive",
    recit: "Un homme pieux perd tout : santé, richesse, amis. Il se plaint et ne comprend pas pourquoi les dieux le punissent. À la fin, son dieu le guérit.",
    ressemblances: ["Le livre de Job raconte un homme juste qui perd tout, se plaint et est finalement rétabli.", "La même question : pourquoi les justes souffrent-ils ?", "Job (Ayyûb) est aussi cité dans le Coran comme modèle de patience (21, 83-84 ; 38, 41-44)."],
    differences: ["Dans Job, un dialogue avec Dieu lui-même et une réflexion plus longue.", "Les textes mésopotamiens parlent de plusieurs dieux et de démons."],
    explication: "Les chercheurs parlent d'un genre littéraire commun au Proche-Orient : la « littérature de sagesse ».",
  },
  {
    id: "egypte", titre: "Les sages d'Égypte : proverbes et hymne au soleil",
    ancien: "Enseignement d'Aménémopé ; Grand hymne à Aton (Akhenaton)", ancienDate: "Aménémopé : vers -1100 ; hymne à Aton : vers -1340",
    ancienSource: "Papyrus du British Museum (Aménémopé) ; tombe d'Ay à Amarna (hymne à Aton)",
    recit: "Aménémopé donne 30 chapitres de conseils à son fils. Le pharaon Akhenaton chante le dieu Soleil unique, qui donne la vie à toute la création.",
    ressemblances: ["Proverbes 22, 17 à 24, 22 suit de très près l'Enseignement d'Aménémopé, parfois presque phrase par phrase.", "Le Psaume 104 décrit la nature (la nuit, les lions, les bateaux) avec des images très proches de l'hymne à Aton."],
    differences: ["Dans les Proverbes et les Psaumes, il s'agit du Dieu d'Israël.", "Le culte d'Aton a disparu après la mort d'Akhenaton."],
    explication: "Pour Aménémopé, la plupart des spécialistes admettent un emprunt direct par le livre des Proverbes. Pour l'hymne à Aton, c'est plus discuté : il peut s'agir d'images communes.",
  },
];

export const RELIGIONS_SOURCES = [
  "Textes mésopotamiens : ETCSL (Oxford) et les éditions de référence des tablettes citées.",
  "Bible : références par livre, chapitre et verset (traduction Louis Segond, 1910, domaine public, pour les citations courtes).",
  "Coran : références par numéro de sourate et de verset.",
  "Nombre de fidèles : Pew Research Center, paysage religieux mondial 2010-2020.",
  "Les explications résument les positions des historiens ; pour les croyants, ces textes ont un sens religieux qui ne se réduit pas à l'histoire.",
];
