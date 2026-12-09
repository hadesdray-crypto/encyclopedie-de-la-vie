// La flèche « retour » du téléphone (en bas de l'écran, sur Android).
// Elle fait comme le bouton Retour de l'application : elle revient pas à pas sur le chemin suivi.
// À l'accueil, elle ne ferme pas tout d'un coup : une fenêtre demande « Quitter l'application ? ».
import { ecouter, moduleDisponible } from "@/lib/natif";
import { ouvrirPlume, plumeOuverte } from "@/lib/plume";
import { proposerDeQuitter, quitterOuverte } from "@/lib/quitter";
import { revenir } from "@/lib/routeur";
import { taire } from "@/lib/parole";

export function demarrerFleche() {
  if (!moduleDisponible("App")) return;
  ecouter("App", "backButton", () => {
    // La fenêtre « Quitter ? » est ouverte : la flèche la referme (on reste).
    if (quitterOuverte()) {
      proposerDeQuitter(false);
      return;
    }
    taire();
    // D'abord, on referme Plume si ses ailes sont ouvertes.
    if (plumeOuverte()) {
      ouvrirPlume(false);
      return;
    }
    if (revenir()) return;
    proposerDeQuitter(true);
  });
}
