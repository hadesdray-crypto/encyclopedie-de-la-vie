// Tablette réaliste fabriquée sur le téléphone : les vrais signes du texte, imprimés en creux dans l'argile,
// éclairés par une lumière rasante (haut-gauche). Même argile pour toutes les tablettes, seul le texte change.
import { useEffect, useRef, useState } from "react";

type Props = { lignes: string[][]; graine?: number; titre?: string };

function hasard(graine: number) {
  let s = graine || 1;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}

// Grain d'argile : bruit à plusieurs échelles, calculé une fois et gardé.
let grainCache: HTMLCanvasElement | null = null;
function grainArgile(): HTMLCanvasElement {
  if (grainCache) return grainCache;
  const T = 512, c = document.createElement("canvas");
  c.width = c.height = T;
  const x = c.getContext("2d")!;
  const img = x.createImageData(T, T);
  const r = hasard(7);
  const g1 = new Float32Array(32 * 32).map(() => r()), g2 = new Float32Array(128 * 128).map(() => r());
  const lisse = (g: Float32Array, n: number, u: number, v: number) => {
    const fx = u * n, fy = v * n, x0 = Math.floor(fx) % n, y0 = Math.floor(fy) % n, x1 = (x0 + 1) % n, y1 = (y0 + 1) % n;
    const tx = fx - Math.floor(fx), ty = fy - Math.floor(fy);
    const a = g[y0 * n + x0] * (1 - tx) + g[y0 * n + x1] * tx, b = g[y1 * n + x0] * (1 - tx) + g[y1 * n + x1] * tx;
    return a * (1 - ty) + b * ty;
  };
  for (let j = 0; j < T; j++) for (let i = 0; i < T; i++) {
    const u = i / T, v = j / T;
    const n = lisse(g1, 32, u, v) * 0.5 + lisse(g2, 128, u, v) * 0.3 + r() * 0.2;
    const k = (j * T + i) * 4, val = (n - 0.5) * 70;
    img.data[k] = img.data[k + 1] = img.data[k + 2] = 128 + val;
    img.data[k + 3] = 255;
  }
  x.putImageData(img, 0, 0);
  grainCache = c;
  return c;
}

export function dessinerTablette(cv: HTMLCanvasElement, lignes: string[][], graine = 1) {
  const TS = 62;                      // taille d'un signe en pixels
  const ecart = TS * 0.14, largeurMax = TS * 13;
  const mesure = document.createElement("canvas").getContext("2d")!;
  mesure.font = `${TS}px Cuneiform, 'Noto Sans Cuneiform', serif`;
  const larg = (s: string) => mesure.measureText(s).width || TS;
  const rangs: string[][] = [];
  for (const l of lignes) {
    let rang: string[] = [], w = 0;
    for (const s of l) {
      const ls = larg(s);
      if (rang.length && w + ls > largeurMax) { rangs.push(rang); rang = []; w = 0; }
      rang.push(s); w += ls + ecart;
    }
    if (rang.length) rangs.push(rang);
  }
  const largeurRang = (r: string[]) => r.reduce((a, s) => a + larg(s) + ecart, 0);
  const marge = 70, H = TS * 1.45;
  const W = Math.round(Math.max(TS * 8, ...rangs.map(largeurRang)) + marge * 2), HT = Math.round(rangs.length * H + marge * 2);
  cv.width = W; cv.height = HT;
  const x = cv.getContext("2d")!;
  const r = hasard(graine * 97 + 13);

  // 1. Forme de la tablette (coins arrondis, bords légèrement irréguliers)
  x.clearRect(0, 0, W, HT);
  const forme = new Path2D();
  const R = Math.min(W, HT) * 0.09, pas = 24;
  const bord = (px: number, py: number) => [px + (r() - 0.5) * 5, py + (r() - 0.5) * 5];
  const pts: number[][] = [];
  for (let px = R; px < W - R; px += pas) pts.push(bord(px, 8));
  for (let a = -Math.PI / 2; a < 0; a += 0.3) pts.push(bord(W - R + Math.cos(a) * (R - 8), R + Math.sin(a) * (R - 8)));
  for (let py = R; py < HT - R; py += pas) pts.push(bord(W - 8, py));
  for (let a = 0; a < Math.PI / 2; a += 0.3) pts.push(bord(W - R + Math.cos(a) * (R - 8), HT - R + Math.sin(a) * (R - 8)));
  for (let px = W - R; px > R; px -= pas) pts.push(bord(px, HT - 8));
  for (let a = Math.PI / 2; a < Math.PI; a += 0.3) pts.push(bord(R + Math.cos(a) * (R - 8), HT - R + Math.sin(a) * (R - 8)));
  for (let py = HT - R; py > R; py -= pas) pts.push(bord(8, py));
  for (let a = Math.PI; a < 1.5 * Math.PI; a += 0.3) pts.push(bord(R + Math.cos(a) * (R - 8), R + Math.sin(a) * (R - 8)));
  forme.moveTo(pts[0][0], pts[0][1]);
  for (const p of pts) forme.lineTo(p[0], p[1]);
  forme.closePath();

  x.save();
  x.shadowColor = "rgba(0,0,0,.55)"; x.shadowBlur = 22; x.shadowOffsetX = 8; x.shadowOffsetY = 12;
  x.fillStyle = "#B08A5E"; x.fill(forme);
  x.restore();
  x.save();
  x.clip(forme);
  // Couleur d'argile qui varie (cuisson inégale)
  const fond = x.createLinearGradient(0, 0, W, HT);
  fond.addColorStop(0, "#C9A57A"); fond.addColorStop(0.5, "#B8915F"); fond.addColorStop(1, "#9C7548");
  x.fillStyle = fond; x.fillRect(0, 0, W, HT);
  for (let i = 0; i < 9; i++) {
    const g = x.createRadialGradient(r() * W, r() * HT, 0, r() * W, r() * HT, 120 + r() * 260);
    const sombre = r() > 0.5;
    g.addColorStop(0, sombre ? "rgba(70,45,20,.22)" : "rgba(240,215,170,.2)"); g.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = g; x.fillRect(0, 0, W, HT);
  }
  x.globalCompositeOperation = "overlay"; x.globalAlpha = 0.55;
  x.fillStyle = x.createPattern(grainArgile(), "repeat")!; x.fillRect(0, 0, W, HT);
  x.globalCompositeOperation = "source-over"; x.globalAlpha = 1;

  // Petites fissures
  x.strokeStyle = "rgba(60,38,18,.45)"; x.lineWidth = 1.2;
  for (let i = 0; i < 5; i++) {
    let px = r() * W, py = r() < 0.5 ? 10 : HT - 10;
    x.beginPath(); x.moveTo(px, py);
    for (let k = 0; k < 8; k++) { px += (r() - 0.5) * 30; py += (py < HT / 2 ? 1 : -1) * (6 + r() * 12); x.lineTo(px, py); }
    x.stroke();
  }

  // 2. Lignes réglées tracées par le scribe (une seule empreinte, réutilisée)
  const trait = document.createElement("canvas");
  trait.width = Math.ceil(W - marge * 1.2 + 12); trait.height = 16;
  creuser(trait.getContext("2d")!, (c) => { c.fillRect(6, 6, W - marge * 1.2, 2.2); }, [0, 0, trait.width, 16], 1.2);
  for (let i = 1; i < rangs.length; i++) {
    const y = marge + i * H - H * 0.08;
    x.drawImage(trait, marge * 0.6 - 6, y - 6);
  }
  // 3. Les signes, imprimés en creux
  x.font = `${TS}px Cuneiform, 'Noto Sans Cuneiform', serif`;
  rangs.forEach((rang, i) => {
    let px = marge;
    const py = marge + i * H + TS * 0.95;
    for (const s of rang) {
      const l = larg(s);
      const dx = (r() - 0.5) * 2, dy = (r() - 0.5) * 3, rot = (r() - 0.5) * 0.03;
      const sp = sprite(s, l, TS);
      x.save(); x.translate(px + dx, py + dy); x.rotate(rot); x.drawImage(sp, -10, -TS * 1.15); x.restore();
      px += l + ecart;
    }
  });
  // 4. Relief des bords (tablette bombée)
  const bombe = x.createRadialGradient(W * 0.35, HT * 0.3, Math.min(W, HT) * 0.2, W / 2, HT / 2, Math.max(W, HT) * 0.75);
  bombe.addColorStop(0, "rgba(255,240,210,.12)"); bombe.addColorStop(0.7, "rgba(0,0,0,0)"); bombe.addColorStop(1, "rgba(40,20,5,.45)");
  x.fillStyle = bombe; x.fillRect(0, 0, W, HT);
  x.restore();
  x.save(); x.lineWidth = 3; x.strokeStyle = "rgba(255,235,200,.25)"; x.stroke(forme); x.restore();
}

// Impression en creux : fond sombre, paroi haut-gauche dans l'ombre, paroi bas-droite éclairée, bourrelet autour.
// Travaille sur une petite zone autour du signe (rapide même pour de longues tablettes).
const tmp = typeof document !== "undefined" ? document.createElement("canvas") : null;
function creuser(x: CanvasRenderingContext2D, forme: (c: CanvasRenderingContext2D) => void, zone: [number, number, number, number], d: number) {
  if (!tmp) return;
  const [bx, by, bw, bh] = zone.map(Math.round) as [number, number, number, number];
  if (tmp.width < bw || tmp.height < bh) { tmp.width = Math.max(tmp.width, bw); tmp.height = Math.max(tmp.height, bh); }
  const t = tmp.getContext("2d")!;
  const dessiner = (dx: number, dy: number) => { t.save(); t.translate(dx - bx, dy - by); forme(t); t.restore(); };
  const couche = (couleur: string, dxIn: number, dyIn: number, dxOut: number, dyOut: number, flou: number) => {
    t.globalCompositeOperation = "source-over"; t.clearRect(0, 0, bw, bh);
    t.fillStyle = couleur; dessiner(dxIn, dyIn);
    t.globalCompositeOperation = "destination-out"; dessiner(dxOut, dyOut);
    x.save(); x.filter = flou ? `blur(${flou}px)` : "none"; x.drawImage(tmp, 0, 0, bw, bh, bx, by, bw, bh); x.restore();
  };
  couche("rgba(255,236,200,.35)", -d * 1.2, -d * 1.2, 0, 0, 1.2);
  couche("rgba(50,30,12,.30)", d * 1.2, d * 1.2, 0, 0, 1.2);
  t.globalCompositeOperation = "source-over"; t.clearRect(0, 0, bw, bh);
  t.fillStyle = "rgba(72,45,20,.7)"; dessiner(0, 0);
  x.drawImage(tmp, 0, 0, bw, bh, bx, by, bw, bh);
  couche("rgba(30,16,5,.75)", 0, 0, d, d, 0.6);
  couche("rgba(240,210,160,.55)", 0, 0, -d * 0.9, -d * 0.9, 0.6);
}

// Chaque signe est imprimé une seule fois dans une petite image, puis réutilisé (rapide pour les longues tablettes).
const sprites = new Map<string, HTMLCanvasElement>();
function sprite(s: string, l: number, TS: number) {
  const cle = s + TS;
  let c = sprites.get(cle);
  if (c) return c;
  c = document.createElement("canvas");
  c.width = Math.ceil(l + 20); c.height = Math.ceil(TS * 1.5);
  const x = c.getContext("2d")!;
  x.font = `${TS}px Cuneiform, 'Noto Sans Cuneiform', serif`;
  creuser(x, (k) => { k.font = x.font; k.fillText(s, 10, TS * 1.15); }, [0, 0, c.width, c.height], 2.4);
  sprites.set(cle, c);
  return c;
}

export function TabletteArgile({ lignes, graine = 1, titre }: Props) {
  const cv = useRef<HTMLCanvasElement>(null);
  const [zoom, setZoom] = useState(1);
  const [pret, setPret] = useState(false);
  useEffect(() => {
    let fini = false;
    const go = () => {
      if (fini || !cv.current) return;
      try { dessinerTablette(cv.current, lignes, graine); } catch (e) { console.error("tablette", e); }
      setPret(true);
    };
    (document as unknown as { fonts?: { load: (f: string) => Promise<unknown> } }).fonts?.load("62px Cuneiform").then(go, go) ?? go();
    return () => { fini = true; };
  }, [lignes, graine]);
  return (
    <div className="argile">
      <div className="argile-zone" style={{ overflow: zoom > 1 ? "auto" : "hidden" }}>
        <canvas ref={cv} style={{ width: `${zoom * 100}%`, opacity: pret ? 1 : 0 }} aria-label={titre ? `Reconstitution de la tablette : ${titre}` : "Reconstitution de la tablette"} />
      </div>
      <div className="argile-zoom">
        <button onClick={() => setZoom(Math.max(1, zoom - 0.5))} aria-label="Dézoomer">−</button>
        <span>{zoom === 1 ? "Zoom" : `× ${zoom}`}</span>
        <button onClick={() => setZoom(Math.min(4, zoom + 0.5))} aria-label="Zoomer">+</button>
      </div>
    </div>
  );
}
