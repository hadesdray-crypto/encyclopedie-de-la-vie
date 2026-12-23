// La voix : moteur de lecture du téléphone (TextToSpeech, sans Internet), sinon celui du navigateur.
import { appeler, moduleDisponible } from "./natif";
import { reglages } from "./reglages";
let jeton = 0;
export function parler(texte: string, fin?: () => void) {
  const moi = ++jeton;
  const r = reglages();
  const done = () => { if (moi === jeton) fin?.(); };
  if (moduleDisponible("TextToSpeech")) {
    appeler("TextToSpeech", "stop").catch(() => {}).finally(() =>
      appeler("TextToSpeech", "speak", { text: texte, lang: "fr-FR", rate: r.vitesse, pitch: r.aigus, volume: r.volume, category: "playback" }).then(done, done));
    return;
  }
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(texte);
    u.lang = "fr-FR"; u.rate = r.vitesse; u.pitch = r.aigus; u.volume = r.volume;
    const v = speechSynthesis.getVoices().find((x) => x.lang.startsWith("fr"));
    if (v) u.voice = v;
    u.onend = done; u.onerror = done;
    speechSynthesis.speak(u);
  } catch { done(); }
}
export function taire() {
  jeton++;
  if (moduleDisponible("TextToSpeech")) appeler("TextToSpeech", "stop").catch(() => {});
  try { speechSynthesis.cancel(); } catch { /* rien */ }
}
