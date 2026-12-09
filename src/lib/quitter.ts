// La fenêtre « Quitter l'application ? » : ouverte par la flèche retour du téléphone, à l'accueil.
import { useSyncExternalStore } from "react";
import { appeler } from "@/lib/natif";

let ouverte = false;
const abonnes = new Set<() => void>();

export function proposerDeQuitter(oui: boolean) {
  if (ouverte === oui) return;
  ouverte = oui;
  for (const f of abonnes) f();
}

export const quitterOuverte = () => ouverte;

export function useQuitterOuverte() {
  return useSyncExternalStore(
    (cb) => {
      abonnes.add(cb);
      return () => abonnes.delete(cb);
    },
    () => ouverte,
  );
}

export function quitterVraiment() {
  proposerDeQuitter(false);
  appeler("App", "exitApp").catch(() => {});
}
