// L'entrée secrète : un mur de briques portant un vrai texte sumérien (début de « Gilgamesh, Enkidu et le monde d'en bas »).
// Le signe DU (lu ra₂) revient 3 fois : on appuie sur ces 3 briques, le mur monte en tremblant dans la poussière,
// le couloir s'éclaire, puis l'appli apparaît. Aucune indication n'est affichée.
import { useEffect, useRef, useState } from "react";
import { son } from "./lib/sons";

const TEXTE = [
  "\u{12313}", "\u{12291}", "\u{12000}", "\u{12313}", "\u{122E4}", "\u{1207A}", "\u{12291}", "\u{12000}",
  "\u{1222A}", "\u{12291}", "\u{12000}", "\u{1222A}", "\u{12041}", "\u{1207A}", "\u{12291}", "\u{12000}",
  "\u{1222C}", "\u{12291}", "\u{12000}", "\u{1222C}", "\u{122E4}", "\u{1207A}", "\u{12291}", "\u{12000}",
];
const DU = "\u{1207A}";
// Emplacement des briques sur la photo du mur (en points, dans un mur de 334 × 734).
const CASES = [[39.6, 234.8, 82.3, 27.3], [125.9, 234.8, 82.8, 27.3], [212.7, 234.8, 79.0, 27.3], [0, 268.7, 78.2, 27.3], [82.2, 268.7, 81.2, 27.3], [167.4, 268.7, 80.7, 27.3], [252.0, 268.7, 81.2, 27.3], [39.6, 302.6, 81.2, 26.2], [124.8, 302.6, 81.7, 26.2], [210.5, 302.6, 80.7, 26.2], [0, 335.3, 77.1, 26.8], [81.1, 335.3, 81.7, 26.8], [166.8, 335.3, 81.7, 26.8], [252.6, 335.3, 81.4, 26.8], [39.0, 368.6, 82.3, 27.3], [125.3, 368.6, 84.5, 27.3], [213.8, 368.6, 79.6, 27.3], [0, 402.5, 77.1, 26.8], [81.1, 402.5, 81.7, 26.8], [166.8, 402.5, 81.2, 26.8], [252.0, 402.5, 80.7, 26.8], [39.6, 435.8, 81.2, 27.3], [124.8, 435.8, 80.7, 27.3], [209.4, 435.8, 81.7, 27.3]];
const GRAINS = Array.from({ length: 26 }, (_, i) => ({ x: 32 + ((i * 53) % 326), t: 2 + (i % 4), d: 1.4 + (i % 5) * 0.25, r: (i % 7) * 0.32 }));
const NUAGES = [{ x: 70, y: 830, d: 2.4, r: 2.6 }, { x: 195, y: 840, d: 2.6, r: 2.8 }, { x: 320, y: 830, d: 2.4, r: 2.7 }, { x: 110, y: 118, d: 2, r: 0.1 }, { x: 280, y: 118, d: 2, r: 0.3 }, { x: 195, y: 116, d: 2.2, r: 1.2 }];
const TORCHES = [{ x: 126, y: 339, d: 150, v: 0.7 }, { x: 262, y: 339, d: 150, v: 0.9 }, { x: 195, y: 425, d: 110, v: 1.6 }];

type Phase = "mur" | "ouverture" | "couloir" | "fin";

export function Entree({ onFin }: { onFin: () => void }) {
  const [appuyees, setAppuyees] = useState<number[]>([]);
  const [phase, setPhase] = useState<Phase>("mur");
  const [echelle, setEchelle] = useState(1);
  const minuteurs = useRef<number[]>([]);
  useEffect(() => {
    const calc = () => setEchelle(Math.min(window.innerWidth / 390, window.innerHeight / 844));
    calc();
    window.addEventListener("resize", calc);
    return () => { window.removeEventListener("resize", calc); minuteurs.current.forEach(clearTimeout); };
  }, []);
  const calme = (() => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch { return false; } })();

  function appuyer(i: number) {
    if (phase !== "mur" || appuyees.includes(i)) return;
    const a = [...appuyees, i];
    son("clic");
    if (navigator.vibrate) navigator.vibrate(30);
    setAppuyees(a);
    if (a.length === 3) {
      const m = minuteurs.current;
      m.push(window.setTimeout(() => { son("mur"); setPhase("ouverture"); }, 400));
      m.push(window.setTimeout(() => setPhase("couloir"), calme ? 500 : 3700));
      m.push(window.setTimeout(() => setPhase("fin"), calme ? 900 : 6400));
      m.push(window.setTimeout(onFin, calme ? 1100 : 7600));
    }
  }
  const ouvert = phase !== "mur";
  const lumiere = phase === "couloir" || phase === "fin";
  const poussiere = phase === "ouverture" || phase === "couloir";

  return (
    <div className="entree" style={{ opacity: phase === "fin" ? 0 : 1 }}>
      <div className="scene" style={{ transform: `translate(-50%,-50%) scale(${echelle})` }}>
        <div className="couloir" aria-hidden="true">
          <img src="img/fonds/couloir-sombre.webp" alt="" />
          <img src="img/fonds/couloir-temple.webp" alt="" className="porte" style={{ opacity: lumiere ? 1 : 0 }} />
          {TORCHES.map((t, i) => (
            <div key={i} className="torche" style={{ left: t.x - t.d / 2, top: t.y - t.d / 2, width: t.d, height: t.d, opacity: lumiere ? 1 : 0, animationDuration: t.v + "s" }} />
          ))}
          <div className="noir" style={{ opacity: lumiere ? 0.08 : 0.88 }} />
        </div>
        <div className="mur-cadre">
          <div className="mur" style={{ transform: `translateY(${ouvert ? -102 : 0}%)`, transitionDuration: calme ? "0s" : "3.2s" }}>
            <div className="mur-tremble" style={{ animation: phase === "ouverture" ? "tremble .09s linear infinite" : "none" }}>
              <img src="img/fonds/mur-temple.webp" alt="Mur de briques d'un temple sumérien, couvert d'écriture cunéiforme" />
              {CASES.map((c, n) => {
                const signe = TEXTE[n];
                const secrete = signe === DU;
                const enfoncee = appuyees.includes(n);
                const style = { left: c[0], top: c[1], width: c[2], height: c[3] };
                return secrete ? (
                  <button key={n} className="brique" aria-label="Brique gravée" onClick={() => appuyer(n)}
                    style={{ ...style, background: enfoncee ? "rgba(40,25,10,.28)" : "transparent", boxShadow: enfoncee ? "inset 0 6px 10px rgba(25,15,5,.8)" : "none" }}>{signe}</button>
                ) : (
                  <div key={n} className="brique" style={style} aria-hidden="true">{signe}</div>
                );
              })}
            </div>
          </div>
        </div>
        {poussiere && (
          <div className="poussiere" aria-hidden="true">
            {GRAINS.map((g, i) => <span key={i} className="grain" style={{ left: g.x, width: g.t, height: g.t, animation: `tombe ${g.d}s ease-in ${g.r}s 2 both` }} />)}
            {NUAGES.map((n, i) => <span key={i} className="nuage" style={{ left: n.x, top: n.y, animation: `nuage ${n.d}s ease-out ${n.r}s 1 both` }} />)}
          </div>
        )}
        <div className="pilier gauche" aria-hidden="true" />
        <div className="pilier droit" aria-hidden="true" />
        <div className="linteau"><h1>CIVILISATIONS</h1></div>
      </div>
    </div>
  );
}
