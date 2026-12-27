// Les histoires secrètes des personnages (comme dans Footdex) : des cartes rares gagnées dans « Jouer ».
// Une carte doit être activée (30 minutes) ; pendant ce temps, si ses deux personnages sont sur l'écran,
// ils se retrouvent et la scène se joue. Ce sont des histoires inventées, pour le plaisir.
export type Histoire = { id: string; titre: string; a: string; b: string; lignes: [string, string][] };
export const HISTOIRES: Histoire[] = [
  { id: "biere-kubaba", titre: "Le secret de la bière de Kubaba", a: "kubaba", b: "balam", lignes: [
    ["balam", "Kubaba, comment une cabaretière devient-elle reine ?"],
    ["kubaba", "Chut… Approche. C'est grâce à ma bière."],
    ["kubaba", "Un soir, les chefs de Kish se disputaient. J'ai servi ma meilleure bière à tout le monde."],
    ["kubaba", "Ils ont tellement ri qu'ils ont oublié de se battre. Et ils m'ont choisie !"],
    ["balam", "Et c'est quoi, ta recette ?"],
    ["kubaba", "Ça, mon petit joueur, même la Liste royale ne le dit pas !"],
  ] },
  { id: "examen-lunanna", titre: "Le premier examen de Lu-Nanna", a: "lunanna", b: "se", lignes: [
    ["se", "Lu-Nanna, pourquoi tu me regardes toujours avec un petit sourire ?"],
    ["lunanna", "Ah… Tu me rappelles mon premier examen, à l'école des scribes."],
    ["lunanna", "Le maître m'a demandé d'écrire le signe de l'orge. Le tien, Épi."],
    ["lunanna", "J'avais si peur que j'ai dessiné un poisson à la place."],
    ["se", "Un poisson ? Ha ha ha !"],
    ["lunanna", "Toute la classe a ri. Depuis, je n'oublie plus jamais l'orge. Ni toi."],
  ] },
  { id: "peur-balam", titre: "La peur cachée de Balam", a: "balam", b: "asu", lignes: [
    ["asu", "Encore toi, Balam ? Ta hanche te fait mal ?"],
    ["balam", "Non… Enfin, si. Mais ce n'est pas ça. Je peux te dire un secret ?"],
    ["balam", "J'ai peur de la balle quand c'est un autre qui me l'envoie."],
    ["asu", "Toi, le meilleur joueur des Olmèques ?"],
    ["balam", "Oui. C'est pour ça que je la frappe toujours le premier !"],
    ["asu", "Alors garde ta ceinture bien serrée. Et ton secret aussi."],
  ] },
  { id: "patissier-nebou", titre: "Qui était vraiment Nebou ?", a: "momie", b: "lunanna", lignes: [
    ["lunanna", "Nebou, avant d'être une momie, qui étais-tu ?"],
    ["momie", "Mmmh… J'étais le pâtissier du pharaon. Les meilleurs gâteaux au miel d'Égypte."],
    ["momie", "Un jour, je me suis endormi dans la pyramide, au milieu des provisions."],
    ["momie", "Quand je me suis réveillé… j'étais tout emballé !"],
    ["lunanna", "Et tu fais encore des gâteaux ?"],
    ["momie", "Je voudrais bien… mais mes bandelettes collent au miel !"],
  ] },
  { id: "patiente-ninazu", titre: "La première patiente de Ninazu", a: "asu", b: "kubaba", lignes: [
    ["kubaba", "Ninazu, tu te souviens de ton tout premier soin ?"],
    ["asu", "Comment l'oublier ? C'était toi, Kubaba."],
    ["asu", "Tu étais montée sur une jarre de bière pour attraper une louche."],
    ["kubaba", "Et la jarre s'est renversée… avec moi dedans !"],
    ["asu", "Je t'ai mis un emplâtre sur le genou. Tu sentais la bière pendant trois jours !"],
    ["kubaba", "C'est notre secret. Personne à Kish ne doit le savoir."],
  ] },
  { id: "peur-epi", titre: "Pourquoi Épi fuit la momie", a: "se", b: "momie", lignes: [
    ["momie", "Mmmh… Petit épi… pourquoi tu cours toujours quand j'arrive ?"],
    ["se", "Parce qu'en Égypte, on mettait des grains d'orge dans les tombes !"],
    ["se", "J'ai peur que tu m'emmènes dans ta pyramide !"],
    ["momie", "Mais non… Moi aussi, j'ai peur du noir de la pyramide."],
    ["se", "Toi ? Une momie qui a peur du noir ?"],
    ["momie", "Chut… Ne le dis à personne. On reste copains ?"],
  ] },
];
export const DUREE_ACTIVATION = 30 * 60 * 1000;
