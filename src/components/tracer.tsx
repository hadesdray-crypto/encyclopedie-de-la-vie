// Écrire au doigt : le modèle en écriture attachée, en gris, sur des lignes de cahier. Léonie repasse dessus.
// Pour vérifier : on regarde si son tracé couvre bien le modèle (couverture) et s'il ne déborde pas trop (précision).
import { useEffect, useRef, useState, type PointerEvent as EvPointeur } from "react";

type Point = { x: number; y: number };

const POLICE = "Ecriture";

/** La taille du modèle : il tient en largeur et en hauteur (les grandes lettres attachées montent haut). */
function mesures(ctx: CanvasRenderingContext2D, texte: string, largeur: number, hauteur: number) {
  ctx.font = `100px ${POLICE}`;
  const m = ctx.measureText(texte);
  const x = ctx.measureText("x").actualBoundingBoxAscent || 30;
  const haut = Math.max(m.actualBoundingBoxAscent || 70, x * 2.4);
  const bas = Math.max(m.actualBoundingBoxDescent || 0, x * 0.4);
  const k = Math.min((hauteur * 0.84) / (haut + bas), (largeur * 0.86) / (m.width || 1), 2.2);
  const fs = 100 * k;
  const base = hauteur * 0.08 + haut * k;
  return { fs, base, xh: x * k };
}

export function Tracer({ modele, onFini, desactive }: { modele: string; onFini: (juste: boolean, score: number) => void; desactive?: boolean }) {
  const boite = useRef<HTMLDivElement>(null);
  const toile = useRef<HTMLCanvasElement>(null);
  const traits = useRef<Point[][]>([]);
  const [taille, setTaille] = useState({ w: 320, h: 200 });
  const [pret, setPret] = useState(false);
  const [vide, setVide] = useState(true);

  // La police doit être chargée avant de dessiner le modèle.
  useEffect(() => {
    let vivant = true;
    const fin = () => vivant && setPret(true);
    if ("fonts" in document) document.fonts.load(`80px ${POLICE}`, modele).then(fin, fin);
    else fin();
    const t = window.setTimeout(fin, 2500);
    return () => {
      vivant = false;
      window.clearTimeout(t);
    };
  }, [modele]);

  useEffect(() => {
    const b = boite.current;
    if (!b) return;
    const mesurer = () => {
      const w = Math.round(b.clientWidth);
      setTaille({ w, h: Math.round(Math.min(260, Math.max(170, w * 0.5))) });
    };
    mesurer();
    const ro = new ResizeObserver(mesurer);
    ro.observe(b);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    traits.current = [];
    setVide(true);
    dessiner();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modele, taille, pret]);

  function geometrie(ctx: CanvasRenderingContext2D) {
    return mesures(ctx, modele, taille.w, taille.h);
  }

  function dessiner() {
    const c = toile.current;
    if (!c) return;
    const dpr = window.devicePixelRatio || 1;
    c.width = taille.w * dpr;
    c.height = taille.h * dpr;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "#fffdf6";
    ctx.fillRect(0, 0, taille.w, taille.h);
    const { fs, base, xh } = geometrie(ctx);
    // Les lignes du cahier : la ligne d'écriture (plus foncée), la hauteur des petites lettres, celle des grandes.
    const x = xh;
    const lignes = [base - x * 3, base - x * 2, base - x, base, base + x, base + x * 2];
    lignes.forEach((y, i) => {
      ctx.strokeStyle = i === 3 ? "#7aa2d8" : "#c9d8ef";
      ctx.lineWidth = i === 3 ? 2 : 1;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(taille.w, y);
      ctx.stroke();
    });
    ctx.strokeStyle = "#e9a0a0";
    ctx.beginPath();
    ctx.moveTo(18, 0);
    ctx.lineTo(18, taille.h);
    ctx.stroke();
    if (pret) {
      ctx.font = `${fs}px ${POLICE}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "alphabetic";
      ctx.fillStyle = "#d8d2c6";
      ctx.fillText(modele, taille.w / 2, base);
    }
    ctx.strokeStyle = "#3a2a8a";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = Math.max(5, fs * 0.075);
    for (const t of traits.current) {
      ctx.beginPath();
      t.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
      if (t.length === 1) ctx.lineTo(t[0].x + 0.1, t[0].y);
      ctx.stroke();
    }
  }

  function point(e: EvPointeur): Point {
    const r = toile.current!.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * taille.w, y: ((e.clientY - r.top) / r.height) * taille.h };
  }
  const enCours = useRef(false);
  function debut(e: EvPointeur) {
    if (desactive) return;
    e.preventDefault();
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    enCours.current = true;
    traits.current.push([point(e)]);
    setVide(false);
    dessiner();
  }
  function bouge(e: EvPointeur) {
    if (!enCours.current) return;
    e.preventDefault();
    traits.current[traits.current.length - 1].push(point(e));
    dessiner();
  }
  function fin() {
    enCours.current = false;
  }

  function verifier() {
    const w = Math.round(taille.w / 2);
    const h = Math.round(taille.h / 2);
    const faire = () => {
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      return c.getContext("2d", { willReadFrequently: true })!;
    };
    const ctxM = faire();
    ctxM.scale(0.5, 0.5);
    const { fs, base } = geometrie(ctxM);
    const texte = (ctx: CanvasRenderingContext2D, epais: number) => {
      ctx.font = `${fs}px ${POLICE}`;
      ctx.textAlign = "center";
      ctx.fillStyle = "#000";
      ctx.strokeStyle = "#000";
      ctx.fillText(modele, taille.w / 2, base);
      if (epais) {
        ctx.lineWidth = epais;
        ctx.lineJoin = "round";
        ctx.strokeText(modele, taille.w / 2, base);
      }
    };
    const traitsSur = (ctx: CanvasRenderingContext2D, epais: number) => {
      ctx.strokeStyle = "#000";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = epais;
      for (const t of traits.current) {
        ctx.beginPath();
        t.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
        if (t.length === 1) ctx.lineTo(t[0].x + 0.1, t[0].y);
        ctx.stroke();
      }
    };
    texte(ctxM, 0);
    const ctxML = faire();
    ctxML.scale(0.5, 0.5);
    texte(ctxML, fs * 0.2);
    const ctxEF = faire();
    ctxEF.scale(0.5, 0.5);
    traitsSur(ctxEF, Math.max(5, fs * 0.075));
    const ctxEL = faire();
    ctxEL.scale(0.5, 0.5);
    traitsSur(ctxEL, fs * 0.24);
    const m = ctxM.getImageData(0, 0, w, h).data;
    const ml = ctxML.getImageData(0, 0, w, h).data;
    const ef = ctxEF.getImageData(0, 0, w, h).data;
    const el = ctxEL.getImageData(0, 0, w, h).data;
    let modelePix = 0;
    let couverts = 0;
    let enfantPix = 0;
    let dedans = 0;
    for (let i = 3; i < m.length; i += 4) {
      if (m[i] > 100) {
        modelePix++;
        if (el[i] > 60) couverts++;
      }
      if (ef[i] > 100) {
        enfantPix++;
        if (ml[i] > 60) dedans++;
      }
    }
    const couverture = modelePix ? couverts / modelePix : 0;
    const precision = enfantPix ? dedans / enfantPix : 0;
    const score = Math.round(Math.min(couverture / 0.8, 1) * Math.min(precision / 0.85, 1) * 100);
    onFini(couverture >= 0.55 && precision >= 0.72, score);
  }

  return (
    <div className="mt-3">
      <div ref={boite} className="overflow-hidden rounded-2xl shadow-[0_8px_18px_rgba(0,0,0,.35)] ring-2 ring-[#e8c98a]">
        <canvas
          ref={toile}
          style={{ width: taille.w, height: taille.h, touchAction: "none" }}
          className="block"
          onPointerDown={debut}
          onPointerMove={bouge}
          onPointerUp={fin}
          onPointerCancel={fin}
          onPointerLeave={fin}
          aria-label={`Zone pour écrire « ${modele} »`}
        />
      </div>
      {!desactive ? (
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button type="button" onClick={() => { traits.current = []; setVide(true); dessiner(); }} className="min-h-12 rounded-full bg-card font-extrabold text-[#2a1c14]">Effacer</button>
          <button type="button" disabled={vide} onClick={verifier} className="bouton-jeu min-h-12 rounded-full font-display text-xl disabled:opacity-40">J'ai fini</button>
        </div>
      ) : null}
    </div>
  );
}
