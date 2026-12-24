# Consigne pour rédiger un niveau du parcours « Apprendre le sumérien » (appli Android, public : adultes et ados francophones, débutants)

Objectif du parcours complet (8 niveaux, 4 leçons chacun) : à la fin, savoir lire, écrire en cunéiforme et dire des phrases simples en sumérien.
Plan général (pour rester cohérent avec les autres rédacteurs) :
1 Les bases : prononciation (š=ch, ŋ=ng, ḫ=kh, u=ou), signes-images, chiffres (base 60, diš 1, u 10), noms simples, absence de genre (personne / chose).
2 Le groupe du nom : ordre nom + adjectif, possessifs (-ŋu10 mon, -zu ton, -a-ni son pers., -bi son chose, -me notre, -zu-ne-ne votre, -a-ne-ne leur), pluriel (-ene pers., redoublement), cas : absolutif ∅, ergatif -e, génitif -ak (« chaîne génitive »), datif -ra, locatif -a, comitatif -da, ablatif -ta, terminatif -še3, équatif -gin7.
3 La copule : -me-en (je suis / tu es), -am3 (il est, c'est), -me-en-de3-en (nous sommes), -me-eš (ils sont) ; phrases nominales.
4 Le verbe I : racines, aspect parfait (hamtu) / imparfait (marû) dans les grandes lignes, préfixes mu-, i3-, ba-, suffixes de personne (-en, -en, ∅, -en-de3-en, -en-ze2-en, -eš), ergativité (agent marqué -e).
5 Le verbe II : préfixes datifs (-na- à lui/elle, -ne- à eux), comitatif -da-, terminatif -ši-, locatif -ni- ; formules réelles « e2-a-ni mu-na-du3 ».
6 Impératif (verbe + suffixe, ex. du3-a), négation nu-, modal ḫe2- (souhait, « qu'il… »), interrogatifs a-ba (qui), a-na (quoi), me-a (où), en-na-me-še3 (jusqu'à quand) ; petits dialogues.
7 Écrire : logogrammes, syllabogrammes, compléments phonétiques, déterminatifs ({d} dieu, {ki} lieu, {ŋiš} bois, {lu2} homme…), écrire son nom approximatif en syllabes, sens de lecture, mise en page des tablettes.
8 Lire de vrais textes : formules d'inscriptions royales (Ur-Nammu, Gudea), noms d'années, proverbes sumériens connus, lignes 1-3 de « Gilgamesh, Enkidu et le monde d'en bas » (ud re-a ud su3-ra2 re-a / ĝi6 re-a ĝi6 ba9-ra2 re-a / mu re-a mu su3-ra2 re-a), examen final.

## Règles absolues
- Exactitude d'abord. N'invente aucun mot sumérien. Utilise le vocabulaire courant et sûr (ePSD2). Si tu n'es pas sûr d'un mot ou d'une forme, ne l'utilise pas.
- Chaque exemple porte "source" : "attesté" (formule réellement écrite par les scribes, ex. inscriptions royales, proverbes connus, textes célèbres) ou "composé" (phrase construite pour l'exercice selon la grammaire). Ne dis jamais "attesté" si tu n'en es pas certain.
- Translittération au format Oracc : chiffres pour les homophones (e2, du3, su3, ra2, šu2, ŋu10), ŋ (pas ĝ), š, ḫ, tiret entre les signes d'un même mot, espace entre les mots, déterminatifs entre accolades : {d}en-lil2, uri5{ki}, {ŋiš}tukul. N'écris JAMAIS de caractères cunéiformes Unicode : le programme les ajoute à partir de la translittération.
- « dit » = prononciation pour une voix française : š→ch, ŋ→ng, ḫ→kh, u→ou, e→é, sans chiffres ni tirets. Ex. lugal → « lougal », e2-dub-ba-a → « édoubbaa », šu → « chou ».
- Français simple, phrases courtes, pas de jargon (ou expliqué tout de suite). Pas de mots anglais.
- 4 leçons par niveau. Chaque leçon : 3 à 6 paragraphes d'explication (courts), 5 à 8 signes nouveaux (lecture en translittération simple, un seul signe par entrée, ex. "lugal", "e2", "mu"), 6 à 12 mots de vocabulaire, 3 à 6 exemples, et 8 à 12 exercices mélangés des 4 types.
- Exercice "ordre" : "morceaux" = les mots sumériens dans le BON ordre (le programme les mélange). Exercice "ecrire" : "su" = un mot ou une très courte phrase (1 à 4 mots) que l'élève compose avec un clavier de signes : n'utilise que des signes déjà vus dans le parcours jusqu'ici. Exercice "choix" : 3 ou 4 choix, "bonne" = index de la bonne réponse. Exercice "ecouter" : l'élève écoute "dit", lit "su", et doit répéter.
- Progression : ne pas utiliser une notion avant qu'elle soit expliquée (sauf mots isolés).

## Format de sortie : un seul fichier JSON valide, exactement cette forme
{
 "niveau": 1,
 "titre": "Les bases",
 "lecons": [
  {
   "id": "1-1",
   "titre": "…",
   "explication": ["paragraphe 1", "paragraphe 2"],
   "signes": [{"lu": "lugal", "sens": "roi"}],
   "vocabulaire": [{"su": "lugal", "fr": "roi", "dit": "lougal"}],
   "exemples": [{"su": "lugal-e e2 mu-du3", "mot": ["le roi (qui agit)", "la maison", "il a construit"], "fr": "Le roi a construit la maison.", "dit": "lougalé é moudou", "source": "composé"}],
   "exercices": [
    {"type": "choix", "q": "Que veut dire lugal ?", "choix": ["roi", "maison", "eau"], "bonne": 0},
    {"type": "ordre", "fr": "Le roi a construit la maison.", "morceaux": ["lugal-e", "e2", "mu-du3"]},
    {"type": "ecrire", "fr": "le roi", "su": "lugal"},
    {"type": "ecouter", "su": "lugal kalam-ma", "dit": "lougal kalama", "fr": "le roi du Pays"}
   ]
  }
 ]
}
"mot" a autant d'éléments que de mots (séparés par des espaces) dans "su".
