// Sons fabriqués sur place (pas de fichier) : déclic d'une brique, grondement du mur de pierre qui monte.
let ctx: AudioContext | null = null;
export function son(type: "clic" | "mur" | "bon" | "faux") {
  try {
    const C = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!C) return;
    ctx = ctx || new C();
    const t = ctx.currentTime;
    if (type === "bon" || type === "faux") {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "triangle";
      o.frequency.setValueAtTime(type === "bon" ? 520 : 220, t);
      o.frequency.linearRampToValueAtTime(type === "bon" ? 780 : 160, t + 0.2);
      g.gain.setValueAtTime(0.25, t); g.gain.exponentialRampToValueAtTime(0.01, t + 0.35);
      o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.36);
      return;
    }
    const duree = type === "mur" ? 3.4 : 0.18;
    const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * duree), ctx.sampleRate);
    const d = buf.getChannelData(0); let last = 0;
    for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; }
    const src = ctx.createBufferSource(); src.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = type === "mur" ? 380 : 900;
    const g = ctx.createGain();
    if (type === "mur") {
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.9, t + 0.4); g.gain.setValueAtTime(0.9, t + 2.8); g.gain.linearRampToValueAtTime(0, t + duree);
      const o = ctx.createOscillator(); o.type = "sawtooth"; o.frequency.value = 38;
      const og = ctx.createGain(); og.gain.setValueAtTime(0, t); og.gain.linearRampToValueAtTime(0.12, t + 0.5); og.gain.linearRampToValueAtTime(0, t + duree);
      const of = ctx.createBiquadFilter(); of.type = "lowpass"; of.frequency.value = 120;
      o.connect(of); of.connect(og); og.connect(ctx.destination); o.start(t); o.stop(t + duree);
      if (navigator.vibrate) navigator.vibrate([120, 60, 120, 60, 200, 80, 300]);
    } else {
      g.gain.setValueAtTime(0.8, t); g.gain.exponentialRampToValueAtTime(0.01, t + duree);
    }
    src.connect(f); f.connect(g); g.connect(ctx.destination); src.start(t);
  } catch { /* pas de son */ }
}
