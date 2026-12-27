// Contenu de l'appli « Civilisations ». Les dates sont celles des sources citées dans « Sources » ;
// « vers » = date approximative, « hypothèse » = idée discutée par les chercheurs, pas prouvée.
import lignes from "./lignes.json";

export type Epoque = {
  id: string; nom: string; debut: number; fin: number; region: "proche-orient" | "egypte" | "indus";
  image: string; photo?: string; resume: string; faits: string[]; sites: string[];
};

export const EPOQUES: Epoque[] = [
  { id: "natoufiens", nom: "Les Natoufiens", debut: -13000, fin: -9500, region: "proche-orient", image: "epoque-natoufiens", photo: "natoufien",
    resume: "Des chasseurs-cueilleurs du Levant (Israël, Jordanie, Syrie) qui commencent à vivre une partie de l'année dans des villages de huttes rondes.",
    faits: ["Ils récoltent les céréales sauvages avec des faucilles en silex.", "À Raqefet (Israël), des mortiers creusés dans la roche ont gardé des traces d'une boisson de céréales fermentées, vers 13 000 ans avant aujourd'hui.", "Ils enterrent leurs morts sous les maisons."],
    sites: ["mallaha"] },
  { id: "gobekli", nom: "Göbekli Tepe", debut: -9600, fin: -8200, region: "proche-orient", image: "epoque-gobekli-tepe", photo: "gobekli",
    resume: "Le plus ancien grand ensemble de piliers sculptés connu, en Turquie. Construit avant l'agriculture, par des chasseurs-cueilleurs.",
    faits: ["Des piliers en T de plus de 5 mètres, sculptés d'animaux.", "Inscrit au patrimoine mondial de l'UNESCO en 2018.", "Hypothèse : de grands repas en commun y réunissaient beaucoup de monde."],
    sites: ["gobekli", "jericho"] },
  { id: "catal", nom: "Çatal Höyük", debut: -7400, fin: -6200, region: "proche-orient", image: "epoque-catal-hoyuk", photo: "catal",
    resume: "Une très grande agglomération de paysans en Turquie : des maisons collées les unes aux autres, sans rues.",
    faits: ["On entrait dans les maisons par le toit, avec une échelle.", "18 niveaux d'habitation empilés au fil des siècles.", "Murs peints et têtes de taureaux dans les maisons."],
    sites: ["catal"] },
  { id: "obeid", nom: "Obeid et Eridu", debut: -6500, fin: -3800, region: "proche-orient", image: "epoque-obeid-eridu", photo: "eridu",
    resume: "Les premiers villages du sud de la Mésopotamie (Irak), qui vivent grâce à l'irrigation des champs.",
    faits: ["Eridu était, pour les Sumériens eux-mêmes, la toute première ville.", "Un même temple d'Eridu a été reconstruit plus de 15 fois au même endroit.", "Poteries peintes en noir sur fond clair."],
    sites: ["eridu", "ur"] },
  { id: "uruk", nom: "L'époque d'Uruk", debut: -4000, fin: -3100, region: "proche-orient", image: "epoque-uruk", photo: "uruk",
    resume: "Uruk devient la plus grande ville du monde. On y invente l'écriture, d'abord pour compter.",
    faits: ["Vers -3300 à -3200 : les plus anciennes tablettes écrites, des comptes de céréales, de bière et de bétail.", "Le tour du potier et les bols fabriqués en série servent aux rations.", "Plusieurs dizaines de milliers d'habitants."],
    sites: ["uruk"] },
  { id: "djemdet", nom: "Djemdet Nasr", debut: -3100, fin: -2900, region: "proche-orient", image: "epoque-djemdet-nasr", photo: "t_uruk_proto",
    resume: "L'écriture se répand. Les signes dessinés deviennent peu à peu des traits en forme de coins : le cunéiforme.",
    faits: ["Les tablettes comptent les rations d'orge et de bière des travailleurs.", "Les sceaux-cylindres servent de signature."],
    sites: ["kish"] },
  { id: "cites", nom: "Les cités-États sumériennes", debut: -2900, fin: -2350, region: "proche-orient", image: "epoque-cites-etats", photo: "ur",
    resume: "Ur, Uruk, Lagash, Kish, Nippur… des villes rivales, chacune avec son roi (lugal) et son dieu.",
    faits: ["Les tombes royales d'Ur (vers -2600) contiennent or, lapis-lazuli et lyres.", "Les écoles de scribes apprennent à écrire sur des tablettes d'argile.", "Les plus vieux textes littéraires apparaissent vers -2600."],
    sites: ["ur", "lagash", "kish", "nippur", "shuruppak"] },
  { id: "akkad", nom: "L'empire d'Akkad", debut: -2350, fin: -2150, region: "proche-orient", image: "epoque-akkad", photo: "akkad",
    resume: "Sargon d'Akkad réunit toutes les villes sous un seul pouvoir : le premier empire connu.",
    faits: ["Sa fille Enheduanna, grande prêtresse à Ur, est la plus ancienne autrice connue par son nom.", "La stèle de victoire de son petit-fils Naram-Sin est au Louvre.", "On n'a jamais retrouvé la ville d'Akkad."],
    sites: ["mari", "ebla"] },
  { id: "ur3", nom: "La 3e dynastie d'Ur", debut: -2112, fin: -2004, region: "proche-orient", image: "epoque-ur-3", photo: "ur",
    resume: "Le roi Ur-Nammu fait construire la grande ziggourat d'Ur et rédige l'un des plus anciens recueils de lois connus.",
    faits: ["Le code d'Ur-Nammu punit souvent par des amendes en argent.", "Des dizaines de milliers de tablettes de comptes.", "Fin en -2004 : Ur est prise par les Élamites."],
    sites: ["ur", "suse"] },
  { id: "babylone", nom: "Babylone", debut: -2000, fin: -539, region: "proche-orient", image: "epoque-ecole-scribes", photo: "t_gilgamesh",
    resume: "Le sumérien n'est plus parlé mais reste la langue savante. Hammurabi fait de Babylone une capitale. Les scribes recopient les vieux textes, dont Gilgamesh.",
    faits: ["Hammurabi règne vers -1792 à -1750.", "Babylone est prise par Cyrus, roi des Perses, en -539.", "Les tablettes d'école recopient les textes sumériens."],
    sites: ["babylone", "assur", "ninive"] },
  { id: "egypte", nom: "L'Égypte des pharaons", debut: -3100, fin: -2181, region: "egypte", image: "epoque-egypte", photo: "gizeh",
    resume: "Vers -3100, l'Égypte est unifiée. Les hiéroglyphes apparaissent presque en même temps que le cunéiforme.",
    faits: ["La grande pyramide de Khéops est construite vers -2560.", "Le Nil donne les récoltes grâce à sa crue de chaque année."],
    sites: ["gizeh"] },
  { id: "indus", nom: "La civilisation de l'Indus", debut: -2600, fin: -1900, region: "indus", image: "epoque-indus", photo: "mohenjo",
    resume: "De grandes villes en briques cuites, avec des rues droites et des égouts, au Pakistan et en Inde.",
    faits: ["Mohenjo-daro et Harappa sont les plus connues.", "Leur écriture n'a toujours pas été déchiffrée.", "Elles commerçaient avec Sumer par la mer."],
    sites: ["mohenjo", "harappa"] },
];

export type Site = { id: string; nom: string; pays: string; x: number; y: number; debut: number; fin: number; photo?: string; texte: string; route?: boolean };
// x, y : position sur la carte du Proche-Orient (calculée depuis la latitude et la longitude réelles).
export const SITES: Site[] = [
  { id: "mallaha", nom: "Aïn Mallaha", pays: "Israël", x: 68.4, y: 102.8, debut: -12500, fin: -9500, photo: "natoufien", texte: "Village natoufien de maisons rondes en pierre, au bord d'un ancien lac." },
  { id: "jericho", nom: "Jéricho", pays: "Cisjordanie", x: 66.1, y: 112.2, debut: -9500, fin: -1500, texte: "Une des plus anciennes occupations continues : une tour en pierre de plus de 8 mètres vers -8000." },
  { id: "gobekli", nom: "Göbekli Tepe", pays: "Turquie", x: 93.9, y: 73.5, debut: -9600, fin: -8200, photo: "gobekli", texte: "Enclos de piliers sculptés, bâtis par des chasseurs-cueilleurs." },
  { id: "catal", nom: "Çatal Höyük", pays: "Turquie", x: 58.0, y: 65.1, debut: -7400, fin: -6200, photo: "catal", texte: "Grande agglomération de paysans, maisons entrées par le toit." },
  { id: "eridu", nom: "Eridu", pays: "Irak", x: 134.5, y: 126.9, debut: -5400, fin: -2000, photo: "eridu", texte: "La « première ville » selon les Sumériens, ville du dieu Enki." },
  { id: "ur", nom: "Ur", pays: "Irak", x: 135.3, y: 125.8, debut: -5000, fin: -500, photo: "ur", texte: "Grand port de Sumer. Tombes royales, ziggourat d'Ur-Nammu." },
  { id: "uruk", nom: "Uruk", pays: "Irak", x: 132.4, y: 122.8, debut: -5000, fin: 300, photo: "uruk", texte: "La plus grande ville du monde vers -3200. Berceau de l'écriture. Ville du roi Gilgamesh." },
  { id: "lagash", nom: "Lagash", pays: "Irak", x: 137.5, y: 122.4, debut: -3000, fin: -2000, texte: "Cité-État du roi Gudea, célèbre pour ses statues de diorite." },
  { id: "shuruppak", nom: "Shuruppak", pays: "Irak", x: 131.8, y: 119.2, debut: -3000, fin: -2000, photo: "t_shuruppak", texte: "Ville du sage Shuruppak et, dans les récits, du héros du Déluge." },
  { id: "nippur", nom: "Nippur", pays: "Irak", x: 130.1, y: 116.3, debut: -5000, fin: 800, texte: "Ville sainte du dieu Enlil. Des milliers de tablettes littéraires y ont été trouvées." },
  { id: "kish", nom: "Kish", pays: "Irak", x: 126.1, y: 112.8, debut: -3100, fin: -500, texte: "« La royauté descendit du ciel à Kish », dit la Liste royale sumérienne." },
  { id: "babylone", nom: "Babylone", pays: "Irak", x: 125.0, y: 112.8, debut: -2300, fin: -539, texte: "Capitale de Hammurabi, puis de Nabuchodonosor II." },
  { id: "suse", nom: "Suse", pays: "Iran", x: 150.2, y: 116.7, debut: -4200, fin: 1200, photo: "suse", texte: "Capitale de l'Élam, voisin et rival de Sumer." },
  { id: "mari", nom: "Mari", pays: "Syrie", x: 103.6, y: 95.4, debut: -2900, fin: -1760, texte: "Grande ville sur l'Euphrate, détruite par Hammurabi." },
  { id: "ebla", nom: "Ebla", pays: "Syrie", x: 79.3, y: 82.9, debut: -3000, fin: -1600, texte: "Plus de 17 000 fragments de tablettes y ont été retrouvés." },
  { id: "assur", nom: "Assur", pays: "Irak", x: 119.3, y: 89.6, debut: -2600, fin: -614, texte: "Ville du dieu Assur, cœur de l'Assyrie." },
  { id: "ninive", nom: "Ninive", pays: "Irak", x: 119.2, y: 82.5, debut: -6000, fin: -612, photo: "t_gilgamesh", texte: "Bibliothèque d'Assurbanipal : la tablette du Déluge de Gilgamesh y a été trouvée." },
  { id: "gizeh", nom: "Gizeh", pays: "Égypte", x: 36.1, y: 122.4, debut: -2600, fin: -2500, photo: "gizeh", texte: "Les pyramides de Khéops, Khéphren et Mykérinos." },
  { id: "mohenjo", nom: "Mohenjo-daro", pays: "Pakistan", x: 286.1, y: 147.9, debut: -2600, fin: -1900, photo: "mohenjo", texte: "Ville de l'Indus en briques cuites, avec un grand bassin." },
  { id: "harappa", nom: "Harappa", pays: "Pakistan", x: 312.9, y: 117.4, debut: -2600, fin: -1900, texte: "Ville qui a donné son nom à la civilisation harappéenne." },
  { id: "dilmun", nom: "Dilmun", pays: "Bahreïn", x: 164.8, y: 165.6, debut: -2500, fin: -1500, route: true, texte: "Escale des bateaux entre Sumer et l'Indus." },
  { id: "badakh", nom: "Badakhchan", pays: "Afghanistan", x: 292.0, y: 76.7, debut: -4000, fin: 0, route: true, texte: "Les mines de lapis-lazuli, la pierre bleue des bijoux de Sumer." },
];

export type Ailleurs = { annee: number; lieu: string; x: number; y: number; quoi: string };
// « Pendant ce temps dans le monde » : x, y sur la carte du monde (350 × 175).
export const MONDE: Ailleurs[] = [
  { annee: -12000, lieu: "Levant", x: 209.5, y: 56.5, quoi: "Les Natoufiens vivent dans les premiers villages de huttes." },
  { annee: -12000, lieu: "Japon", x: 304, y: 50, quoi: "Les chasseurs-cueilleurs Jōmon fabriquent parmi les plus anciennes poteries du monde." },
  { annee: -9500, lieu: "Turquie", x: 212.8, y: 51.3, quoi: "Göbekli Tepe : les grands piliers sculptés sont dressés." },
  { annee: -9500, lieu: "Jéricho", x: 209.5, y: 56.5, quoi: "Un village s'installe près d'une source, bientôt entouré d'un mur et d'une tour." },
  { annee: -7000, lieu: "Çatal Höyük", x: 206.9, y: 50.9, quoi: "Des milliers de paysans vivent dans des maisons collées." },
  { annee: -7000, lieu: "Chine : Jiahu", x: 285.5, y: 54.8, quoi: "Culture du riz, et des flûtes en os parmi les plus anciennes jouables." },
  { annee: -7000, lieu: "Pakistan : Mehrgarh", x: 240.7, y: 58.9, quoi: "Un des premiers villages de paysans d'Asie du Sud." },
  { annee: -5000, lieu: "Mésopotamie", x: 219.7, y: 57.4, quoi: "Les villages d'Obeid irriguent leurs champs. Eridu grandit." },
  { annee: -5000, lieu: "Chine : Yangshao", x: 282.9, y: 53.8, quoi: "Villages de paysans du millet et poteries peintes." },
  { annee: -4500, lieu: "France : Carnac", x: 172.0, y: 41.2, quoi: "Les alignements de menhirs commencent à être dressés." },
  { annee: -3200, lieu: "Sumer", x: 219.7, y: 57.4, quoi: "À Uruk, les premières tablettes écrites." },
  { annee: -3200, lieu: "Égypte", x: 205.2, y: 58.3, quoi: "Les premiers hiéroglyphes, juste avant l'unification du pays." },
  { annee: -3200, lieu: "Irlande : Newgrange", x: 168.7, y: 35.3, quoi: "Un grand tombeau dont le couloir s'éclaire au solstice d'hiver." },
  { annee: -3200, lieu: "Écosse : Skara Brae", x: 171.8, y: 30.1, quoi: "Un village de maisons en pierre avec meubles en pierre." },
  { annee: -2500, lieu: "Sumer", x: 219.7, y: 57.4, quoi: "Cités-États rivales : Ur, Uruk, Lagash. Rois, temples, écoles de scribes." },
  { annee: -2500, lieu: "Égypte", x: 205.2, y: 58.3, quoi: "L'époque des grandes pyramides de Gizeh." },
  { annee: -2500, lieu: "Vallée de l'Indus", x: 241.2, y: 61.0, quoi: "Grandes villes en briques : Harappa, Mohenjo-daro." },
  { annee: -2500, lieu: "Chine : Liangzhu", x: 291.7, y: 58.0, quoi: "Une ville entourée de digues, des objets en jade et la culture du riz." },
  { annee: -2500, lieu: "Pérou : Caral", x: 99.6, y: 98.1, quoi: "La plus ancienne ville connue d'Amérique, avec ses pyramides." },
  { annee: -2500, lieu: "Angleterre : Stonehenge", x: 173.2, y: 37.7, quoi: "Les grands blocs du cercle de pierres sont dressés." },
  { annee: -2300, lieu: "Akkad", x: 219.7, y: 57.4, quoi: "Sargon d'Akkad fonde le premier empire." },
  { annee: -2100, lieu: "Ur", x: 219.7, y: 57.4, quoi: "Ur-Nammu fait bâtir la ziggourat et écrire son code de lois." },
  { annee: -1800, lieu: "Babylone", x: 219.7, y: 57.4, quoi: "Hammurabi règne sur Babylone." },
  { annee: -1800, lieu: "Crète : Knossos", x: 199.5, y: 53.2, quoi: "Les palais minoens et leurs fresques." },
  { annee: -1800, lieu: "Chine : Erlitou", x: 285, y: 54, quoi: "Une grande ville avec un palais et des objets en bronze." },
  { annee: -1200, lieu: "Mexique : Olmèques", x: 83.0, y: 69.9, quoi: "La civilisation olmèque et ses têtes colossales en pierre." },
  { annee: -539, lieu: "Babylone", x: 219.7, y: 57.4, quoi: "Cyrus, roi des Perses, prend Babylone : fin des royaumes de Mésopotamie." },
];
export const PERIODES_MONDE = [-12000, -9500, -7000, -5000, -4500, -3200, -2500, -2300, -2100, -1800, -1200, -539];

export type Tablette = {
  id: string; titre: string; photo: string; date: string; lieu: string; musee: string; langue: string;
  resume: string; faits: string[]; lignes?: keyof typeof lignes; note?: string; source: string;
};
export const TABLETTES: Tablette[] = [
  { id: "gilgamesh", titre: "Gilgamesh, Enkidu et le monde d'en bas", photo: "t_gilgamesh", date: "Copies vers -1800", lieu: "Nippur, Ur (Irak)", musee: "Plusieurs musées (Philadelphie, Londres…)", langue: "Sumérien",
    resume: "Un récit sumérien du roi Gilgamesh d'Uruk. Il commence par le souvenir du tout début du monde : la séparation du ciel et de la terre, et le premier pain.",
    faits: ["La photo montre une autre tablette de Gilgamesh : la tablette XI de la version babylonienne (le Déluge), trouvée à Ninive.", "Le texte sumérien, lui, est connu par des dizaines de copies d'école.", "La 6e ligne parle du pain goûté dans les sanctuaires : le pain fait partie des choses « du début du monde »."],
    lignes: "gilgamesh", source: "ETCSL c.1.8.1.4, lignes 1 à 10 ; signes d'après la liste Oracc (OSL)" },
  { id: "enheduanna", titre: "L'exaltation d'Inanna (nin-me-šar-ra)", photo: "t_enheduanna", date: "Composée vers -2300", lieu: "Ur (Irak)", musee: "Disque : Penn Museum, Philadelphie (B16665)", langue: "Sumérien",
    resume: "Un hymne écrit par Enheduanna, fille de Sargon d'Akkad et grande prêtresse du dieu Lune à Ur. C'est la plus ancienne autrice connue par son nom.",
    faits: ["La photo est le disque d'albâtre qui la représente, trouvé à Ur.", "L'hymne compte 153 lignes et a été recopié dans les écoles pendant des siècles.", "Les « me » sont les pouvoirs divins qui font marcher la civilisation."],
    lignes: "enheduanna", source: "ETCSL c.4.07.2, lignes 1 à 8 ; signes d'après la liste Oracc (OSL)" },
  { id: "shuruppak", titre: "Les instructions de Shuruppak", photo: "t_shuruppak", date: "Vers -2500 (plus anciennes copies)", lieu: "Abu Salabikh (Irak)", musee: "Oriental Institute, Chicago", langue: "Sumérien",
    resume: "Des conseils d'un père, le sage Shuruppak, à son fils Ziusudra. Un des plus vieux textes de sagesse du monde.",
    faits: ["Il commence par les mêmes trois lignes que « Gilgamesh, Enkidu et le monde d'en bas » : une formule d'ouverture connue des scribes.", "Exemple de conseil : ne pas acheter un âne qui braille."],
    lignes: "shuruppak", source: "ETCSL c.5.6.1, lignes 1 à 3 ; signes d'après la liste Oracc (OSL)" },
  { id: "rations", titre: "Compte de malt et d'orge (proto-cunéiforme)", photo: "t_uruk_proto", date: "Vers -3100 à -2900", lieu: "Mésopotamie du Sud (Irak)", musee: "Metropolitan Museum, New York (1988.433.3)", langue: "Avant le sumérien écrit : signes-images et chiffres",
    resume: "Une des toutes premières écritures : un compte de malt et de gruau d'orge, ce qu'il faut pour faire la bière et le pain.",
    faits: ["Les encoches rondes et en croissant sont des chiffres.", "Ces premiers signes notent des choses et des quantités, pas encore des phrases.", "L'écriture est née pour compter les céréales, la bière et le bétail."],
    note: "Pas de traduction signe par signe : ces signes très anciens notent des quantités et des produits, pas une phrase.", source: "Fiche du Metropolitan Museum (domaine public)" },
  { id: "urnammu", titre: "Le code d'Ur-Nammu", photo: "t_urnammu", date: "Vers -2100", lieu: "Nippur (Irak)", musee: "Musée archéologique d'Istanbul", langue: "Sumérien",
    resume: "Un des plus anciens recueils de lois connus, environ 300 ans avant le code de Hammurabi.",
    faits: ["Beaucoup de fautes y sont punies par une amende en argent pesé.", "Le prologue présente Ur-Nammu comme le roi qui fait régner la justice."],
    note: "Traduction signe par signe : à venir dans une mise à jour.", source: "Fiche du musée et ETCSL" },
  { id: "shusin", titre: "Poème d'amour pour le roi Shu-Sin", photo: "t_enki_ninmah", date: "Vers -2030", lieu: "Nippur (Irak)", musee: "Musée archéologique d'Istanbul (Ni 2461)", langue: "Sumérien",
    resume: "Un chant d'amour adressé au roi Shu-Sin d'Ur. Souvent appelé « le plus vieux poème d'amour du monde ».",
    faits: ["Il a été écrit pour une fête liée au mariage sacré.", "La tablette fait la taille d'une main."],
    note: "Traduction signe par signe : à venir dans une mise à jour.", source: "Fiche du musée d'Istanbul" },
];
export const LIGNES = lignes as unknown as Record<string, { n: number; translit: string; fr: string; mots: { t: string; sens: string; signes: { l: string; n: string; c: string }[] }[] }[]>;

export const POURQUOI = {
  titre: "Pourquoi se sont-ils arrêtés pour vivre au même endroit ?",
  intro: "Les chercheurs ne sont pas d'accord sur une cause unique. Voici ce qui est prouvé, et ce qui reste une hypothèse.",
  points: [
    { titre: "La bière, plus ancienne qu'on le pensait", etat: "prouvé", texte: "Dans la grotte de Raqefet (Israël), des mortiers creusés dans la roche ont gardé des traces d'une boisson fermentée à base de céréales, il y a environ 13 000 ans, chez les Natoufiens." },
    { titre: "Le pain, avant l'agriculture", etat: "prouvé", texte: "À Shubayqa 1 (Jordanie), des miettes carbonisées montrent qu'on faisait une sorte de pain plat il y a environ 14 400 ans, avec des céréales sauvages." },
    { titre: "Les grands repas en commun", etat: "hypothèse", texte: "À Göbekli Tepe, de grands rassemblements avec repas ont peut-être poussé à récolter plus de céréales, puis à les cultiver." },
    { titre: "L'orge comme salaire", etat: "prouvé", texte: "À Sumer, les travailleurs étaient payés en orge et en bière. Une tablette d'Uruk, vers -3000, note des rations de bière. L'orge servait presque de monnaie." },
    { titre: "Bière ou pain d'abord ?", etat: "débat", texte: "Les deux idées existent chez les chercheurs. Ce qui est sûr : bière et pain existaient déjà avant les premiers champs cultivés. Le climat, les réserves de nourriture et la vie en groupe ont aussi compté." },
  ],
};

export const SOURCES = [
  "ETCSL — Electronic Text Corpus of Sumerian Literature (Université d'Oxford) : translittérations des textes.",
  "Oracc — liste des signes cunéiformes (OSL) : correspondance entre lectures et signes.",
  "CDLI — Cuneiform Digital Library Initiative : vérification de « Gilgamesh, Enkidu et le monde d'en bas ».",
  "UNESCO — Göbekli Tepe (patrimoine mondial 2018), Çatal Höyük (2012).",
  "Liu et al., 2018 — bière natoufienne de Raqefet (Journal of Archaeological Science: Reports).",
  "Arranz-Otaegui et al., 2018 — pain de Shubayqa 1 (PNAS).",
  "Wikimedia Commons — photos des sites et des tablettes, avec leur auteur et leur licence (liste ci-dessous).",
];

export type Question = { q: string; choix: string[]; bonne: number; carte: string };
export const QUESTIONS: Question[] = [
  { q: "Où a-t-on inventé l'écriture, vers -3300 ?", choix: ["Uruk", "Gizeh", "Jéricho", "Harappa"], bonne: 0, carte: "uruk" },
  { q: "Pourquoi a-t-on d'abord écrit ?", choix: ["Pour raconter des histoires", "Pour compter les céréales et la bière", "Pour écrire des lettres d'amour", "Pour les jeux"], bonne: 1, carte: "rations" },
  { q: "Göbekli Tepe a été construit par…", choix: ["des paysans", "des chasseurs-cueilleurs", "les Égyptiens", "Sargon"], bonne: 1, carte: "gobekli" },
  { q: "Comment entrait-on dans les maisons de Çatal Höyük ?", choix: ["Par le toit", "Par une porte", "Par une fenêtre", "Par un tunnel"], bonne: 0, carte: "catal" },
  { q: "Qui a fondé le premier empire connu ?", choix: ["Gilgamesh", "Hammurabi", "Sargon d'Akkad", "Khéops"], bonne: 2, carte: "akkad" },
  { q: "Quelle est la plus ancienne autrice connue par son nom ?", choix: ["Enheduanna", "Cléopâtre", "Inanna", "Ninkasi"], bonne: 0, carte: "enheduanna" },
  { q: "Quel roi a fait bâtir la grande ziggourat d'Ur ?", choix: ["Ur-Nammu", "Naram-Sin", "Cyrus", "Gudea"], bonne: 0, carte: "ur3" },
  { q: "Comment payait-on souvent les travailleurs à Sumer ?", choix: ["En pièces d'or", "En orge et en bière", "En coquillages", "Ils n'étaient pas payés"], bonne: 1, carte: "cites" },
  { q: "Pour les Sumériens, quelle était la première ville ?", choix: ["Babylone", "Eridu", "Ninive", "Mari"], bonne: 1, carte: "obeid" },
  { q: "En quelle année Cyrus prend-il Babylone ?", choix: ["-3100", "-2350", "-1750", "-539"], bonne: 3, carte: "babylone" },
  { q: "L'écriture de l'Indus est…", choix: ["déchiffrée", "pas encore déchiffrée", "la même que le cunéiforme", "des hiéroglyphes"], bonne: 1, carte: "indus" },
  { q: "Vers -2500, en Égypte, on construit…", choix: ["la ziggourat d'Ur", "les pyramides de Gizeh", "Stonehenge", "Caral"], bonne: 1, carte: "egypte" },
  { q: "Où a-t-on trouvé une bière d'environ 13 000 ans ?", choix: ["Raqefet (Israël)", "Uruk (Irak)", "Gizeh (Égypte)", "Caral (Pérou)"], bonne: 0, carte: "natoufiens" },
  { q: "Que veut dire le signe 𒌓 (ud) ?", choix: ["Eau", "Jour", "Roi", "Bière"], bonne: 1, carte: "gilgamesh" },
  { q: "Le mot sumérien « lugal » veut dire…", choix: ["roi", "temple", "orge", "ville"], bonne: 0, carte: "cites" },
  { q: "Qu'est-ce qu'une ziggourat ?", choix: ["Une tombe sous terre", "Un temple sur de hautes terrasses", "Un bateau", "Un instrument de musique"], bonne: 1, carte: "ur3" },
  { q: "Les tablettes cunéiformes sont faites en…", choix: ["papyrus", "argile", "bois", "cuir"], bonne: 1, carte: "djemdet" },
  { q: "Le code d'Ur-Nammu punit souvent par…", choix: ["une amende en argent", "la prison", "l'exil sur la Lune", "rien du tout"], bonne: 0, carte: "urnammu" },
  { q: "La pierre bleue des bijoux de Sumer venait…", choix: ["d'Afghanistan", "d'Égypte", "de Crète", "de Chine"], bonne: 0, carte: "babylone" },
  { q: "Où a été trouvée la tablette du Déluge de Gilgamesh ?", choix: ["Ninive", "Ur", "Mari", "Jéricho"], bonne: 0, carte: "gilgamesh" },
];

// Le guide : Épi, l'épi d'orge de Sumer (l'orge donnait le pain et la bière).
export const AIDE: Record<string, string> = {
  accueil: "Je suis Épi, un épi d'orge de Sumer. Ici, choisis où aller : la frise du temps, la carte, les tablettes, les jeux.",
  carte: "Fais tourner la Terre avec le doigt, zoome avec deux doigts. Touche un site pour y aller : sa fiche, l'époque, la vue du ciel et ce qu'on trouve sur Internet.",
  carte2d: "Fais glisser la barre du temps : les villes apparaissent à leur époque. Touche une ville pour lire sa fiche.",
  frise: "Toutes les époques, de la toute première à Babylone. Touche une époque pour l'ouvrir.",
  epoque: "La fiche d'une époque, avec une vraie photo, ce qu'il faut savoir et les lieux à voir sur la carte.",
  traducteur: "Écris du sumérien en lettres ou en signes : je donne chaque mot, sa grammaire et une phrase. Ou écris en français pour avoir le sumérien.",
  atelier: "Ici, tu habilles les conteurs. Touche une époque pour les habiller comme à cette époque, ou change le visage, la tenue, les objets et la voix. Touche le personnage pour l'entendre, puis garde-le.",
  religions: "Touche une religion pour la découvrir, puis un parallèle : le Déluge, la création, l'Éden, Babel, Moïse, les lois… Chaque fois : ce qui se ressemble, ce qui diffère, et l'avis des historiens.",
  bibliotheque: "Toutes les tablettes : cherche un roi, une ville ou un objet. Chaque tablette a ses signes et son mot à mot.",
  btab: "Choisis le mode de lecture : les signes, le mot à mot, puis l'analyse. Un mot abîmé ou inconnu est marqué « ? ».",
  tablettes: "Les tablettes, avec leur vraie photo et leur traduction signe par signe quand elle est prête.",
  tablette: "Touche « Lire signe par signe » pour voir chaque signe, sa lecture, son sens, puis la phrase en français.",
  lecture: "Ligne par ligne : le signe, sa lecture, le sens de chaque mot, puis la phrase en français. Touche le bouton voix pour écouter.",
  monde: "Choisis une époque : la carte montre ce que faisaient les autres peuples connus au même moment.",
  pourquoi: "Bière ou pain ? Voici ce qui est prouvé et ce qui reste une hypothèse.",
  jouer: "Réponds juste pour gagner des cartes à collectionner.",
  cartes: "Ta collection. Les cartes grises se gagnent en jouant. En haut, les cartes secrètes : active-en une, mets ses deux personnages sur l'écran, et ils te racontent leur secret.",
  arbre: "D'où vient chaque civilisation, et qui vient après qui.",
  aventure: "Suis la route du lapis-lazuli, des mines d'Afghanistan jusqu'à Ur.",
  reglages: "Choisis le fond, les couleurs, et ton conteur : Kubaba la cabaretière, Lu-Nanna le vieux scribe ou moi, Épi. Fais défiler les molettes pour entendre les voix, règle graves, aigus et vitesse, puis garde la voix. Tu y trouves aussi les mises à jour et tes signalements.",
  sources: "D'où viennent les textes, les dates et les photos, et leurs licences.",
  recherche: "Écris un nom : une ville, une époque, une tablette.",
};

export const AVENTURE = [
  { site: "badakh", titre: "Les mines du Badakhchan", texte: "Dans les montagnes d'Afghanistan, on extrait le lapis-lazuli, une pierre d'un bleu profond." },
  { site: "suse", titre: "Suse, en Élam", texte: "Les marchands traversent l'Iran. Suse est une étape et une ville rivale de Sumer." },
  { site: "ur", titre: "Ur, le grand port", texte: "Le lapis arrive à Ur. Les artisans en font des bijoux, des sceaux et des incrustations." },
  { site: "dilmun", titre: "Dilmun, l'escale", texte: "Par la mer, les bateaux de Sumer vont jusqu'à Dilmun (Bahreïn), puis vers l'Indus." },
  { site: "mohenjo", titre: "La vallée de l'Indus", texte: "Les Sumériens l'appelaient Meluhha. On y échangeait cornaline, bois et ivoire." },
];

// L'arbre : la suite des époques au Proche-Orient, et les voisins en contact (pas des « enfants »).
export const ARBRE = ["natoufiens", "gobekli", "catal", "obeid", "uruk", "djemdet", "cites", "akkad", "ur3", "babylone"];
export const VOISINS = [
  { id: "egypte", lien: "En contact avec Uruk vers -3300 : objets et motifs échangés. Écriture née à la même époque, chacune de son côté." },
  { id: "indus", lien: "Commerce par la mer avec Sumer vers -2500 à -1900 (les Sumériens l'appelaient Meluhha)." },
];

// Mode « Analyse » : explication, à part de la traduction. Ce n'est pas le texte : c'est ce qu'on en comprend aujourd'hui.
export const ANALYSES: Record<string, Record<number, string>> = {
  gilgamesh: {
    1: "Formule d'ouverture : le scribe nous ramène au temps des origines. Répéter « jours, nuits, années » veut dire : il y a très, très longtemps.",
    4: "Les « choses nécessaires » sont tout ce qu'il faut pour vivre : nourriture, outils, règles. Elles « deviennent visibles » : le monde se met en place.",
    6: "Le pain fait partie de la création du monde. Pour les Sumériens, manger du pain, c'est vivre en civilisé.",
    7: "Allumer les fours : la cuisson du pain et de l'argile, signe d'une vie organisée.",
    8: "Dans la pensée sumérienne, le ciel (An) et la terre (Ki) étaient d'abord collés. Leur séparation ouvre la place au monde.",
    10: "Le « nom » des humains, c'est leur place dans le monde, voulue par les dieux.",
  },
  enheduanna: {
    1: "Enheduanna s'adresse à Inanna, déesse de l'amour et de la guerre. Les « me » sont les pouvoirs qui font marcher la civilisation : la royauté, l'écriture, les métiers…",
    2: "An est le dieu du Ciel, Urash la déesse de la Terre : Inanna est aimée du monde entier.",
    5: "Le chiffre 7 veut dire la totalité : elle a tous les pouvoirs.",
    7: "Les pouvoirs sont décrits comme des objets qu'on porte : suspendus à la main, serrés contre la poitrine. Elle les possède vraiment.",
  },
  shuruppak: {
    1: "La même ouverture que le récit de Gilgamesh : une formule que tous les scribes connaissaient, comme « il était une fois ».",
  },
};
