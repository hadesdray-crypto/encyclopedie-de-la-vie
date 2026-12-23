// Mises à jour dans l'application : elle regarde sur GitHub s'il y a une version « civilisations-N » plus récente,
// télécharge le nouveau contenu (web.zip) avec une barre, puis redémarre toute seule. Rien ne se fait sans qu'on le demande.
import { useEffect, useState } from "react";
import { appeler, ecouter, moduleDisponible } from "./natif";

declare const __APK__: boolean;
declare const __APK_VERSION__: number;
export const EST_APK = __APK__;
export const VERSION = __APK_VERSION__;
const PREFIXE = "civilisations-";
const DEPOT = "https://github.com/hadesdray-crypto/encyclopedie-de-la-vie";
const API = "https://api.github.com/repos/hadesdray-crypto/encyclopedie-de-la-vie/releases?per_page=40";
const CLE = "civ-maj-terminee";
const UPD = "CapacitorUpdater";

export type EtatMaj = { nouvelle: number | null; phase: "rien" | "propose" | "telechargement" | "pret" | "erreur" | "termine"; pourcent: number; verif: "" | "en-cours" | "a-jour" | "hors-ligne" | "erreur"; taille: number; detail: string };
let etat: EtatMaj = { nouvelle: null, phase: "rien", pourcent: 0, verif: "", taille: 0, detail: "" };
let empreinte = "";
let paquet: { id: string } | null = null;
const abonnes = new Set<(e: EtatMaj) => void>();
function pub(e: Partial<EtatMaj>) { etat = { ...etat, ...e }; abonnes.forEach((f) => f(etat)); }
export function useMaj() {
  const [e, setE] = useState(etat);
  useEffect(() => { abonnes.add(setE); setE(etat); return () => { abonnes.delete(setE); }; }, []);
  return e;
}

export async function verifier() {
  if (!EST_APK || etat.phase === "telechargement" || etat.phase === "pret") return;
  pub({ verif: "en-cours" });
  try {
    const arret = new AbortController();
    const m = window.setTimeout(() => arret.abort(), 15000);
    const r = await fetch(API, { cache: "no-store", signal: arret.signal });
    window.clearTimeout(m);
    if (!r.ok) throw new Error(String(r.status));
    const liste = (await r.json()) as { tag_name?: string; draft?: boolean; body?: string; assets?: { name: string; size: number; digest?: string }[] }[];
    const rel = liste.filter((x) => !x.draft && String(x.tag_name || "").startsWith(PREFIXE))
      .sort((a, b) => Number(String(b.tag_name).slice(PREFIXE.length)) - Number(String(a.tag_name).slice(PREFIXE.length)))[0];
    if (!rel) throw new Error("aucune version");
    const n = Number(String(rel.tag_name).slice(PREFIXE.length));
    const zip = (rel.assets ?? []).find((a) => a.name === "web.zip");
    empreinte = String(zip?.digest || "").replace(/^sha256:/, "") || (String(rel.body || "").match(/web\.zip sha256 : ([0-9a-f]{64})/)?.[1] ?? "");
    if (n > VERSION) pub({ nouvelle: n, taille: zip ? Math.round(zip.size / 1048576) : 0, phase: etat.phase === "termine" ? "termine" : "propose", verif: "" });
    else pub({ verif: "a-jour" });
  } catch {
    pub({ verif: navigator.onLine ? "erreur" : "hors-ligne" });
  }
}

export async function lancer() {
  const n = etat.nouvelle;
  if (!n) return;
  if (!moduleDisponible(UPD)) { window.location.href = `${DEPOT}/releases/download/${PREFIXE}${n}/civilisations.apk`; return; }
  if (!empreinte) await verifier();
  pub({ phase: "telechargement", pourcent: 0, detail: "" });
  const stop = await ecouter(UPD, "download", ((e: { percent: number }) => pub({ pourcent: Math.max(0, Math.min(100, Math.round(e.percent))) })) as (d: never) => void);
  try {
    paquet = await appeler<{ id: string }>(UPD, "download", { url: `${DEPOT}/releases/download/${PREFIXE}${n}/web.zip`, version: String(n), checksum: empreinte.toLowerCase() });
    pub({ phase: "pret", pourcent: 100 });
  } catch (e) {
    pub({ phase: "erreur", detail: e instanceof Error ? e.message : String(e) });
  } finally { stop(); }
}

export async function redemarrer() {
  if (!paquet) return;
  try { localStorage.setItem(CLE, String(etat.nouvelle)); } catch { /* rien */ }
  await appeler(UPD, "set", { id: paquet.id });
}
export function fermer() { pub({ phase: "rien" }); }

export function demarrerMaj() {
  if (!EST_APK) return;
  appeler(UPD, "notifyAppReady").catch(() => {});
  try {
    const t = Number(localStorage.getItem(CLE));
    if (t && t === VERSION) { localStorage.removeItem(CLE); pub({ phase: "termine" }); }
  } catch { /* rien */ }
  verifier();
  window.addEventListener("online", () => verifier());
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") verifier(); });
  window.setInterval(() => verifier(), 30 * 60 * 1000);
}
