// Sites archéologiques du monde entier, des premiers villages aux grandes civilisations.
// Coordonnées : positions publiées des sites (arrondies). Dates : « vers », d'après les sites officiels et l'UNESCO.
// Population : estimations des archéologues, toujours en fourchette (ce sont des hypothèses, pas des recensements).

export type SiteMonde = {
  id: string; nom: string; pays: string; lat: number; lon: number; debut: number; fin: number;
  civ: string; texte: string; pop?: string; wiki: string; photo?: string; unesco?: boolean;
};

export const SITES_MONDE: SiteMonde[] = [
  // Proche-Orient : premiers villages
  { id: "mallaha", nom: "Aïn Mallaha", pays: "Israël", lat: 33.10, lon: 35.57, debut: -12500, fin: -9500, civ: "Natoufiens", texte: "Un des premiers villages : des maisons rondes en pierre, au bord d'un ancien lac.", pop: "environ 200 à 300 personnes (estimation)", wiki: "Aïn_Mallaha", photo: "natoufien" },
  { id: "jericho", nom: "Jéricho", pays: "Cisjordanie", lat: 31.87, lon: 35.44, debut: -9500, fin: -1500, civ: "Néolithique du Levant", texte: "Une source, puis un village entouré d'un mur et d'une tour de plus de 8 mètres vers -8000.", pop: "quelques centaines à 2 000 personnes vers -8000 (estimation)", wiki: "Jéricho", unesco: true },
  { id: "gobekli", nom: "Göbekli Tepe", pays: "Turquie", lat: 37.223, lon: 38.922, debut: -9600, fin: -8200, civ: "Néolithique précéramique", texte: "Des enclos de piliers sculptés de 5 mètres, bâtis par des chasseurs-cueilleurs.", wiki: "Göbekli_Tepe", photo: "gobekli", unesco: true },
  { id: "catal", nom: "Çatal Höyük", pays: "Turquie", lat: 37.667, lon: 32.828, debut: -7400, fin: -6200, civ: "Néolithique d'Anatolie", texte: "Une grande agglomération de paysans : maisons collées, entrées par le toit.", pop: "3 500 à 8 000 personnes (estimation)", wiki: "Çatal_Höyük", photo: "catal", unesco: true },
  // Mésopotamie
  { id: "eridu", nom: "Eridu", pays: "Irak", lat: 30.816, lon: 45.996, debut: -5400, fin: -2000, civ: "Obeid puis Sumer", texte: "La « première ville » pour les Sumériens, ville du dieu Enki. Un temple reconstruit plus de 15 fois.", wiki: "Eridu", photo: "eridu" },
  { id: "uruk", nom: "Uruk", pays: "Irak", lat: 31.324, lon: 45.637, debut: -5000, fin: 300, civ: "Sumer", texte: "La plus grande ville du monde vers -3200, berceau de l'écriture, ville de Gilgamesh.", pop: "25 000 à 50 000 personnes vers -3000 (estimation)", wiki: "Uruk", photo: "uruk", unesco: true },
  { id: "ur", nom: "Ur", pays: "Irak", lat: 30.962, lon: 46.103, debut: -5000, fin: -500, civ: "Sumer", texte: "Grand port de Sumer : tombes royales, ziggourat d'Ur-Nammu.", pop: "environ 30 000 à 65 000 personnes vers -2100 (estimation)", wiki: "Ur_(Mésopotamie)", photo: "ur", unesco: true },
  { id: "girsu", nom: "Girsu (Tello)", pays: "Irak", lat: 31.555, lon: 46.169, debut: -3000, fin: -1800, civ: "Sumer (Lagash)", texte: "Capitale religieuse de Lagash : les statues de Gudea y ont été trouvées.", wiki: "Girsu" },
  { id: "lagash", nom: "Lagash (al-Hiba)", pays: "Irak", lat: 31.414, lon: 46.405, debut: -3000, fin: -2000, civ: "Sumer", texte: "Cité-État rivale d'Umma, avec qui elle s'est battue pour des terres et des canaux.", wiki: "Lagash" },
  { id: "nippur", nom: "Nippur", pays: "Irak", lat: 32.127, lon: 45.233, debut: -5000, fin: 800, civ: "Sumer", texte: "Ville sainte du dieu Enlil, où des milliers de tablettes littéraires ont été trouvées.", wiki: "Nippur" },
  { id: "kish", nom: "Kish", pays: "Irak", lat: 32.541, lon: 44.604, debut: -3100, fin: -500, civ: "Sumer et Akkad", texte: "« La royauté descendit du ciel à Kish », dit la Liste royale sumérienne.", wiki: "Kish_(Mésopotamie)" },
  { id: "shuruppak", nom: "Shuruppak (Fara)", pays: "Irak", lat: 31.776, lon: 45.507, debut: -3000, fin: -2000, civ: "Sumer", texte: "Ville du sage Shuruppak et, dans les récits, du héros du Déluge.", wiki: "Shuruppak", photo: "t_shuruppak" },
  { id: "babylone", nom: "Babylone", pays: "Irak", lat: 32.536, lon: 44.421, debut: -2300, fin: -539, civ: "Babylone", texte: "Capitale de Hammurabi puis de Nabuchodonosor II, avec la porte d'Ishtar.", pop: "jusqu'à 200 000 personnes vers -600 (estimation discutée)", wiki: "Babylone", unesco: true },
  { id: "mari", nom: "Mari", pays: "Syrie", lat: 34.549, lon: 40.888, debut: -2900, fin: -1760, civ: "Amorrites", texte: "Grande ville sur l'Euphrate et son immense palais, détruite par Hammurabi.", wiki: "Mari_(Syrie)" },
  { id: "ebla", nom: "Ebla", pays: "Syrie", lat: 35.798, lon: 36.798, debut: -3000, fin: -1600, civ: "Ebla", texte: "Plus de 17 000 fragments de tablettes dans les archives du palais.", wiki: "Ebla" },
  { id: "assur", nom: "Assur", pays: "Irak", lat: 35.457, lon: 43.262, debut: -2600, fin: -614, civ: "Assyrie", texte: "Ville du dieu Assur, cœur de l'Assyrie.", wiki: "Assur_(ville)", unesco: true },
  { id: "ninive", nom: "Ninive", pays: "Irak", lat: 36.359, lon: 43.152, debut: -6000, fin: -612, civ: "Assyrie", texte: "Bibliothèque d'Assurbanipal : la tablette du Déluge de Gilgamesh y a été trouvée.", wiki: "Ninive", photo: "t_gilgamesh" },
  { id: "suse", nom: "Suse", pays: "Iran", lat: 32.190, lon: 48.258, debut: -4200, fin: 1200, civ: "Élam", texte: "Capitale de l'Élam, voisin et rival de Sumer.", wiki: "Suse", photo: "suse", unesco: true },
  { id: "tchogha", nom: "Tchoga Zanbil", pays: "Iran", lat: 32.008, lon: 48.521, debut: -1250, fin: -640, civ: "Élam", texte: "Une des ziggourats les mieux conservées au monde.", wiki: "Tchoga_Zanbil", unesco: true },
  { id: "sokhta", nom: "Shahr-i Sokhta", pays: "Iran", lat: 30.594, lon: 61.326, debut: -3200, fin: -1800, civ: "Âge du bronze d'Iran", texte: "« La ville brûlée » : on y a trouvé un œil artificiel et un jeu de dés anciens.", wiki: "Shahr-i_Sokhta", unesco: true },
  { id: "dilmun", nom: "Qal'at al-Bahreïn (Dilmun)", pays: "Bahreïn", lat: 26.234, lon: 50.522, debut: -2300, fin: 1600, civ: "Dilmun", texte: "Escale des bateaux entre Sumer et l'Indus.", wiki: "Qal'at_al-Bahreïn", unesco: true },
  // Égypte et Afrique
  { id: "nabta", nom: "Nabta Playa", pays: "Égypte", lat: 22.508, lon: 30.725, debut: -7500, fin: -3500, civ: "Néolithique du Sahara", texte: "Des pierres dressées dans le désert, parmi les plus anciennes du monde.", wiki: "Nabta_Playa" },
  { id: "hierakonpolis", nom: "Hiérakonpolis", pays: "Égypte", lat: 25.098, lon: 32.779, debut: -4000, fin: -2700, civ: "Égypte prédynastique", texte: "Une des premières grandes villes d'Égypte, avant les pharaons.", wiki: "Hiérakonpolis" },
  { id: "abydos", nom: "Abydos", pays: "Égypte", lat: 26.185, lon: 31.919, debut: -3300, fin: 300, civ: "Égypte", texte: "Tombes des premiers rois et plus anciens signes hiéroglyphiques connus.", wiki: "Abydos_(Égypte)" },
  { id: "saqqarah", nom: "Saqqarah", pays: "Égypte", lat: 29.871, lon: 31.216, debut: -3000, fin: -30, civ: "Égypte", texte: "La pyramide à degrés de Djéser, vers -2650 : la première grande construction en pierre taillée.", wiki: "Saqqarah", unesco: true },
  { id: "gizeh", nom: "Gizeh", pays: "Égypte", lat: 29.979, lon: 31.134, debut: -2600, fin: -2500, civ: "Égypte", texte: "Les pyramides de Khéops, Khéphren et Mykérinos, et le Sphinx.", wiki: "Nécropole_de_Gizeh", photo: "gizeh", unesco: true },
  // Indus
  { id: "mehrgarh", nom: "Mehrgarh", pays: "Pakistan", lat: 29.39, lon: 67.61, debut: -7000, fin: -2600, civ: "Néolithique d'Asie du Sud", texte: "Un des premiers villages de paysans d'Asie du Sud.", wiki: "Mehrgarh" },
  { id: "mohenjo", nom: "Mohenjo-daro", pays: "Pakistan", lat: 27.329, lon: 68.139, debut: -2600, fin: -1900, civ: "Indus", texte: "Une ville en briques cuites, rues droites, égouts et grand bassin.", pop: "environ 40 000 personnes (estimation)", wiki: "Mohenjo-daro", photo: "mohenjo", unesco: true },
  { id: "harappa", nom: "Harappa", pays: "Pakistan", lat: 30.631, lon: 72.866, debut: -3300, fin: -1300, civ: "Indus", texte: "La ville qui a donné son nom à la civilisation harappéenne.", pop: "23 000 à 40 000 personnes (estimation)", wiki: "Harappa" },
  { id: "dholavira", nom: "Dholavira", pays: "Inde", lat: 23.887, lon: 70.213, debut: -3000, fin: -1500, civ: "Indus", texte: "Une ville aux grands réservoirs d'eau et une enseigne de 10 signes.", wiki: "Dholavira", unesco: true },
  { id: "lothal", nom: "Lothal", pays: "Inde", lat: 22.522, lon: 72.249, debut: -2400, fin: -1900, civ: "Indus", texte: "Un port avec un grand bassin, peut-être un des premiers docks du monde (hypothèse).", wiki: "Lothal" },
  // Chine et Asie de l'Est
  { id: "jomon", nom: "Sannai-Maruyama", pays: "Japon", lat: 40.811, lon: 140.697, debut: -3900, fin: -2200, civ: "Jōmon", texte: "Un grand village Jōmon avec de très grands bâtiments sur poteaux.", wiki: "Sannai-Maruyama", unesco: true },
  { id: "jiahu", nom: "Jiahu", pays: "Chine", lat: 33.61, lon: 113.67, debut: -7000, fin: -5700, civ: "Néolithique de Chine", texte: "Culture du riz, et des flûtes en os parmi les plus anciennes jouables.", wiki: "Jiahu" },
  { id: "banpo", nom: "Banpo", pays: "Chine", lat: 34.272, lon: 109.059, debut: -4800, fin: -3600, civ: "Yangshao", texte: "Un village de paysans du millet entouré d'un fossé, avec des poteries peintes.", wiki: "Banpo" },
  { id: "liangzhu", nom: "Liangzhu", pays: "Chine", lat: 30.39, lon: 119.99, debut: -3300, fin: -2300, civ: "Liangzhu", texte: "Une ville entourée de digues, des jades et des rizières.", wiki: "Liangzhu_(site_archéologique)", unesco: true },
  { id: "erlitou", nom: "Erlitou", pays: "Chine", lat: 34.69, lon: 112.69, debut: -1900, fin: -1500, civ: "Erlitou", texte: "Une grande ville avec un palais et des objets en bronze.", wiki: "Culture_d'Erlitou" },
  // Europe
  { id: "lascaux", nom: "Lascaux", pays: "France", lat: 45.054, lon: 1.169, debut: -19000, fin: -17000, civ: "Paléolithique (Magdalénien)", texte: "Avant les villages : une grotte peinte par des chasseurs-cueilleurs.", wiki: "Grotte_de_Lascaux", unesco: true },
  { id: "carnac", nom: "Carnac", pays: "France", lat: 47.595, lon: -3.077, debut: -4500, fin: -3300, civ: "Néolithique d'Europe", texte: "Près de 3 000 menhirs en lignes.", wiki: "Alignements_de_Carnac" },
  { id: "newgrange", nom: "Newgrange", pays: "Irlande", lat: 53.694, lon: -6.475, debut: -3200, fin: -2900, civ: "Néolithique d'Europe", texte: "Un grand tombeau dont le couloir s'éclaire au lever du soleil du solstice d'hiver.", wiki: "Newgrange", unesco: true },
  { id: "skara", nom: "Skara Brae", pays: "Royaume-Uni", lat: 59.049, lon: -3.341, debut: -3180, fin: -2500, civ: "Néolithique d'Europe", texte: "Un village de maisons en pierre avec meubles en pierre.", wiki: "Skara_Brae", unesco: true },
  { id: "stonehenge", nom: "Stonehenge", pays: "Royaume-Uni", lat: 51.179, lon: -1.826, debut: -3000, fin: -1500, civ: "Néolithique et âge du bronze", texte: "Le cercle de grandes pierres, dressées vers -2500.", wiki: "Stonehenge", unesco: true },
  { id: "malte", nom: "Ħaġar Qim", pays: "Malte", lat: 35.828, lon: 14.442, debut: -3600, fin: -2500, civ: "Temples de Malte", texte: "Des temples de pierre parmi les plus anciens du monde.", wiki: "Ħaġar_Qim", unesco: true },
  { id: "varna", nom: "Nécropole de Varna", pays: "Bulgarie", lat: 43.215, lon: 27.881, debut: -4600, fin: -4200, civ: "Chalcolithique des Balkans", texte: "Les plus anciens objets en or travaillé connus.", wiki: "Nécropole_de_Varna" },
  { id: "knossos", nom: "Knossos", pays: "Grèce", lat: 35.298, lon: 25.163, debut: -1900, fin: -1350, civ: "Minoens", texte: "Le grand palais minoen et ses fresques.", wiki: "Cnossos" },
  { id: "troie", nom: "Troie", pays: "Turquie", lat: 39.957, lon: 26.239, debut: -3000, fin: 500, civ: "Anatolie", texte: "Neuf villes empilées sur la même colline.", wiki: "Troie", unesco: true },
  { id: "hattusa", nom: "Hattusa", pays: "Turquie", lat: 40.019, lon: 34.615, debut: -1650, fin: -1180, civ: "Hittites", texte: "Capitale des Hittites, avec des milliers de tablettes cunéiformes.", wiki: "Hattusa", unesco: true },
  // Amériques
  { id: "caral", nom: "Caral", pays: "Pérou", lat: -10.893, lon: -77.520, debut: -2600, fin: -2000, civ: "Norte Chico", texte: "La plus ancienne ville connue d'Amérique, avec ses pyramides.", pop: "environ 3 000 personnes (estimation)", wiki: "Caral", unesco: true },
  { id: "laventa", nom: "La Venta", pays: "Mexique", lat: 18.103, lon: -94.04, debut: -1200, fin: -400, civ: "Olmèques", texte: "Grand centre olmèque et ses têtes colossales en pierre.", wiki: "La_Venta" },
];

// L'époque : climat de la Terre, niveau des mers, population mondiale (estimations, fourchettes larges).
export type Epoque = { de: number; a: number; climat: string; mer: string; monde: string };
export const CLIMATS: Epoque[] = [
  { de: -20000, a: -12900, climat: "Fin de la dernière glaciation : il fait plus froid qu'aujourd'hui, la Terre se réchauffe peu à peu.", mer: "La mer est plus basse de 120 à 60 mètres : beaucoup de côtes actuelles étaient de la terre ferme.", monde: "Quelques millions d'humains, tous chasseurs-cueilleurs (estimation)." },
  { de: -12900, a: -11700, climat: "Le « Dryas récent » : un retour brutal du froid pendant environ 1 200 ans.", mer: "La mer est plus basse d'environ 60 mètres.", monde: "Environ 1 à 10 millions d'humains (estimation)." },
  { de: -11700, a: -7000, climat: "Début de l'Holocène : la Terre se réchauffe vite. Le Sahara devient vert, avec des lacs.", mer: "La mer remonte vite : de -60 mètres à quelques mètres sous le niveau actuel.", monde: "Environ 2 à 10 millions d'humains ; les premiers villages et champs (estimation)." },
  { de: -7000, a: -3000, climat: "L'optimum climatique : un peu plus chaud et plus humide qu'au début de notre ère dans beaucoup de régions.", mer: "La mer arrive presque au niveau actuel ; le golfe Persique monte dans le sud de l'Irak.", monde: "Environ 5 à 30 millions d'humains (estimation)." },
  { de: -3000, a: -2200, climat: "Le Sahara s'assèche ; les vallées des grands fleuves (Nil, Tigre, Euphrate, Indus) deviennent essentielles.", mer: "Niveau proche de l'actuel.", monde: "Environ 15 à 45 millions d'humains (estimation)." },
  { de: -2200, a: -1900, climat: "« L'événement de 4 200 ans » : une grande sécheresse touche le Proche-Orient et l'Indus (lien avec la chute d'Akkad : hypothèse discutée).", mer: "Niveau proche de l'actuel.", monde: "Environ 25 à 70 millions d'humains (estimation)." },
  { de: -1900, a: -500, climat: "Climat proche de celui de l'Antiquité classique, avec des épisodes secs (vers -1200).", mer: "Niveau proche de l'actuel.", monde: "Environ 50 à 100 millions d'humains (estimation)." },
];
export const climatDe = (annee: number) => CLIMATS.find((c) => annee >= c.de && annee < c.a) ?? CLIMATS[CLIMATS.length - 1];
