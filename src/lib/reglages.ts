// Réglages et progression, gardés sur le téléphone.
import { useEffect, useState } from "react";
export type Reglages = { fond: string; theme: "desert" | "nuit" | "argile"; guide: boolean; vitesse: number; aigus: number; volume: number; entree: boolean; cartes: string[]; favoris: string[]; entreeVue: boolean; signesSus?: string[]; lecture?: string; parcours?: string[]; nomScribe?: string; recordMemoire?: number; recordChrono?: number; lectureBiblio?: string; conteur?: string; compagnon?: string; copains?: string[]; promenade?: boolean; compagnonCache?: boolean; secretes?: string[]; activees?: Record<string, number>; vues?: string[]; signalements?: { page: string; texte: string; date: string }[] };
const DEFAUT: Reglages = { fond: "fond-ur", theme: "desert", guide: true, vitesse: 1, aigus: 1, volume: 1, entree: true, cartes: [], favoris: [], entreeVue: false };
const CLE = "civ-reglages";
let r: Reglages = DEFAUT;
try { r = { ...DEFAUT, ...JSON.parse(localStorage.getItem(CLE) || "{}") }; } catch { /* rien */ }
const ab = new Set<(x: Reglages) => void>();
export function reglages() { return r; }
export function changer(p: Partial<Reglages>) {
  r = { ...r, ...p };
  try { localStorage.setItem(CLE, JSON.stringify(r)); } catch { /* rien */ }
  ab.forEach((f) => f(r));
}
export function useReglages() {
  const [x, setX] = useState(r);
  useEffect(() => { ab.add(setX); return () => { ab.delete(setX); }; }, []);
  return x;
}
