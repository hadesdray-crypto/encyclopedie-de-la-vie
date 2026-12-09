// Ce que Plume dit pendant les exercices. Choix faits d'après les études sur l'apprentissage des enfants :
// - on félicite le travail, la méthode et les progrès, jamais « tu es intelligente » (Mueller et Dweck 1998 :
//   les enfants félicités pour leur intelligence évitent ensuite les défis et se découragent plus vite après un échec) ;
// - pas de superlatifs exagérés (Brummelman et al. 2014 : ils découragent les enfants qui doutent d'eux) ;
// - une erreur est présentée comme le moment où le cerveau apprend (Blackwell et al. 2007) ;
// - on compare Léonie à elle-même, jamais aux autres ; des petits buts proches (Bandura et Schunk 1981).
import { voixPossible } from "@/components/voix";
import { dire } from "@/lib/parole";
import { plumeDit } from "@/lib/plume";

const unDe = <T,>(l: readonly T[]) => l[Math.floor(Math.random() * l.length)];

export const APRES_ERREUR = [
  "Ce n'est pas grave : c'est en se trompant que le cerveau apprend. On le retient ensemble ?",
  "Une erreur, c'est ton cerveau qui s'entraîne. Regarde bien la bonne réponse, elle va revenir.",
  "Pas encore ! Tu ne le sais pas encore, mais tu vas le savoir.",
  "Les vrais scientifiques se trompent souvent : c'est comme ça qu'ils trouvent. On continue !",
];
export const REUSSI_APRES_ERREUR = [
  "Tu t'étais trompée tout à l'heure, et maintenant tu le sais : ton cerveau vient d'apprendre quelque chose !",
  "Tu vois ? Tout à l'heure c'était difficile, et maintenant tu le sais. C'est ça, s'entraîner.",
];
export const SERIE = [
  "Cinq de suite ! Ton entraînement paie.",
  "Bravo pour ta concentration, tu enchaînes !",
  "Tu as trouvé la bonne méthode, continue comme ça.",
  "Tu travailles bien : ça se voit dans tes réponses.",
];
export const RAPIDE = ["Celui-là, tu l'as trouvé sans hésiter : il est rangé dans ta mémoire !", "Hop, du premier coup ! Il est par cœur."];

/** Plume dit une phrase (bulle, et voix si elle est permise). */
export function encourager(liste: readonly string[], parler = true) {
  const t = unDe(liste);
  plumeDit(t, 4500);
  if (parler && voixPossible()) dire(t);
  return t;
}

/** Le progrès par rapport à soi-même (« il y a 7 jours… »). */
export function phraseProgres(avant: number, maintenant: number, jours: number) {
  if (maintenant <= 0) return "Chaque calcul appris compte. On commence !";
  if (maintenant > avant) return `Il y a ${jours} jours, tu savais ${avant} calcul${avant > 1 ? "s" : ""} par cœur. Aujourd'hui, ${maintenant} ! C'est ton travail qui a fait ça.`;
  return `Tu sais ${maintenant} calcul${maintenant > 1 ? "s" : ""} par cœur. Encore un peu d'entraînement et ce nombre va grandir.`;
}
