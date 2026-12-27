// La voix : moteur de lecture du téléphone (sans Internet ou avec Internet), sinon celui du navigateur.
// Chaque conteur a sa voix (deux molettes : sans connexion / avec connexion), sa hauteur et sa vitesse.
import { appeler, moduleDisponible } from "./natif";
import { reglages } from "./reglages";
import { conteurDe } from "./conteurs";
import { dire } from "./dire";
import { mouthOff, mouthOn, mouthPlan } from "../perso/bouche";
import { useEffect, useState } from "react";

// Qui parle en ce moment (pour animer la bouche du bon bonhomme).
let parleur: string | null = null;
const abP = new Set<(q: string | null) => void>();
function setParleur(q: string | null) { parleur = q; abP.forEach((f) => f(q)); }
export function useParleur() { const [p, setP] = useState(parleur); useEffect(() => { abP.add(setP); return () => { abP.delete(setP); }; }, []); return p; }

export type VoixTel = { cle: string; index: number; nom: string; reseau: boolean; genre: "femme" | "homme" | "?"; titre: string };
export type ChoixConteur = { local?: string; reseau?: string; hauteur?: number; vitesse?: number };
const CLE = "civ-voix";
function lire(): Record<string, ChoixConteur> { try { return JSON.parse(localStorage.getItem(CLE) || "{}"); } catch { return {}; } }
export function choixDe(id: string): ChoixConteur { return lire()[id] ?? {}; }
export function garderChoix(id: string, c: ChoixConteur) { try { localStorage.setItem(CLE, JSON.stringify({ ...lire(), [id]: { ...choixDe(id), ...c } })); } catch { /* rien */ } }

// Voix de Google sur Android : fra, frc, vlf = femmes ; frb, frd = hommes.
function genreDe(nom: string): VoixTel["genre"] {
  const m = /x-(fr[a-d]|vlf)/i.exec(nom);
  if (!m) return /homme|male(?!.*fe)|thomas|paul|henri|nicolas|daniel/i.test(nom) ? "homme" : /femme|female|amelie|audrey|marie|julie|denise|hortense/i.test(nom) ? "femme" : "?";
  return /frb|frd/i.test(m[1]) ? "homme" : "femme";
}
let cache: VoixTel[] | null = null;
export async function catalogue(): Promise<VoixTel[]> {
  if (cache) return cache;
  const out: VoixTel[] = [];
  if (moduleDisponible("TextToSpeech")) {
    try {
      const r = await appeler<{ voices: { name?: string; lang?: string; voiceURI?: string; localService?: boolean }[] }>("TextToSpeech", "getSupportedVoices");
      (r?.voices ?? []).forEach((v, index) => {
        const nom = `${v.name || ""} ${v.voiceURI || ""}`;
        if (!/^fr/i.test(v.lang || "") && !/fr[-_]/i.test(nom)) return;
        out.push({ cle: "n" + index, index, nom, reseau: /network/i.test(nom) || v.localService === false, genre: genreDe(nom), titre: "" });
      });
    } catch { /* rien */ }
  } else if (typeof speechSynthesis !== "undefined") {
    let vs = speechSynthesis.getVoices();
    if (!vs.length) { await new Promise((ok) => setTimeout(ok, 400)); vs = speechSynthesis.getVoices(); }
    vs.filter((v) => v.lang.toLowerCase().startsWith("fr")).forEach((v) => out.push({ cle: "p" + v.name, index: -1, nom: v.name, reseau: !v.localService, genre: genreDe(v.name), titre: "" }));
  }
  const n = { femme: 0, homme: 0, "?": 0 };
  out.forEach((v) => { n[v.genre]++; v.titre = (v.genre === "femme" ? "Voix de femme " : v.genre === "homme" ? "Voix d'homme " : "Voix ") + n[v.genre]; });
  if (out.length) cache = out;
  return out;
}
/** La voix à utiliser pour un conteur : choisie par le joueur, sinon la première du bon genre. */
async function voixPour(id: string, essai?: string): Promise<VoixTel | undefined> {
  const cat = await catalogue();
  if (essai) return cat.find((v) => v.cle === essai);
  const c = choixDe(id); const enLigne = navigator.onLine !== false;
  const pris = (enLigne && c.reseau && cat.find((v) => v.cle === c.reseau)) || (c.local && cat.find((v) => v.cle === c.local));
  if (pris) return pris;
  const g = conteurDe(id).genre === "femme" ? "femme" : "homme";
  return cat.find((v) => v.genre === g && !v.reseau) ?? cat.find((v) => v.genre === g) ?? cat.find((v) => !v.reseau) ?? cat[0];
}

let jeton = 0;
/** Fait parler un conteur (par défaut celui choisi dans les réglages). `essai` : une voix à écouter tout de suite. */
export function parler(brut: string, fin?: () => void, qui?: string, essai?: { cle?: string; hauteur?: number; vitesse?: number }) {
  const texte = dire(brut);
  const moi = ++jeton;
  const r = reglages();
  const id = qui ?? r.conteur ?? "kubaba";
  const c = conteurDe(id); const ch = choixDe(id);
  const hauteur = essai?.hauteur ?? ch.hauteur ?? c.hauteur;
  const vitesse = essai?.vitesse ?? ch.vitesse ?? c.vitesse;
  const done = () => { if (moi === jeton) { mouthOff(); setParleur(null); fin?.(); } };
  const debut = () => { if (moi === jeton && texte) { mouthPlan(id, texte, vitesse); setParleur(id); mouthOn(); } };
  voixPour(id, essai?.cle).then((v) => {
    if (moi !== jeton) return;
    if (moduleDisponible("TextToSpeech")) {
      appeler("TextToSpeech", "stop").catch(() => {}).finally(() => {
        if (moi !== jeton) return;
        const o: Record<string, unknown> = { text: texte, lang: "fr-FR", rate: vitesse, pitch: hauteur, volume: r.volume, category: "playback" };
        if (v && v.index >= 0) o.voice = v.index;
        debut();
        appeler("TextToSpeech", "speak", o).then(done, () => {
          // la voix choisie ne marche pas (pas d'Internet…) : on réessaie avec la voix du téléphone
          if (moi !== jeton) return;
          delete o.voice; appeler("TextToSpeech", "speak", o).then(done, done);
        });
      });
      return;
    }
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(texte);
      u.lang = "fr-FR"; u.rate = vitesse; u.pitch = hauteur; u.volume = r.volume;
      const pv = speechSynthesis.getVoices().find((x) => x.name === v?.nom) ?? speechSynthesis.getVoices().find((x) => x.lang.startsWith("fr"));
      if (pv) u.voice = pv;
      u.onend = done; u.onerror = done; (u as SpeechSynthesisUtterance).onstart = debut;
      speechSynthesis.speak(u);
    } catch { done(); }
  }, done);
}
export function taire() {
  jeton++;
  mouthOff(); setParleur(null);
  if (moduleDisponible("TextToSpeech")) appeler("TextToSpeech", "stop").catch(() => {});
  try { speechSynthesis.cancel(); } catch { /* rien */ }
}
