// L'apparence de chaque conteur, choisie dans l'atelier et gardée sur le téléphone.
import type { Look } from "./figure";
export const LOOKS_DEPART: Record<string, Look> = {
  kubaba: { corps: 1, peau: 2, coiffure: 2, cheveux: 1, tenue: 8, acc: ["collier", "bracelets", "biere", "sandales"] },
  balam: { corps: 3, peau: 4, coiffure: 4, cheveux: 0, tenue: 21, acc: ["ceinture-balle", "casque", "genouillere", "collier"] },
  asu: { corps: 1, peau: 2, coiffure: 0, cheveux: 4, tenue: 9, acc: ["barbe", "sacoche", "sandales"] },
  momie: { corps: 5, peau: 1, coiffure: 0, cheveux: 0, tenue: 20, acc: ["bandelettes-tete"] },
  lunanna: { corps: 5, peau: 3, coiffure: 0, cheveux: 4, tenue: 10, acc: ["barbe", "tablette", "calame"] },
};
const CLE = "civ-looks";
const ab = new Set<() => void>();
function tout(): Record<string, Look> { try { return JSON.parse(localStorage.getItem(CLE) || "{}"); } catch { return {}; } }
export function lookDe(qui: string): Look { return tout()[qui] ?? LOOKS_DEPART[qui] ?? LOOKS_DEPART.kubaba; }
export function garderLook(qui: string, l: Look) { try { localStorage.setItem(CLE, JSON.stringify({ ...tout(), [qui]: l })); } catch { /* rien */ } ab.forEach((f) => f()); }
export function surLooks(f: () => void) { ab.add(f); return () => { ab.delete(f); }; }
