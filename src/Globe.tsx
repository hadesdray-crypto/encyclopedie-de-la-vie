// Le globe : la Terre en 3D (repris de l'appli de Léonie), aux couleurs du désert, avec les sites archéologiques.
// Tout est dessiné sur l'appareil (sans Internet), à partir des contours des pays de l'application.
import { useEffect, useRef, useState } from "react";
import { geoArea, geoBounds, geoCentroid, geoCircle, geoContains, geoGraticule10, geoInterpolate, geoOrthographic, geoPath, type GeoPermissibleObjects } from "d3-geo";
import monde from "./data/monde.json";
import { CREDIT_RELIEF, relieSurEcran, reliefPossible } from "./lib/relief";

export type TraceGlobe = { i: number; couleur: string; points: [number, number][]; pointille?: boolean };
/** Une zone où l'animal séjourne (masse de couleur) : centre, rayon en degrés. */
export type ZoneGlobe = { lat: number; lon: number; rayon: number; couleur: string };

// Les contours de l'application sont écrits en (x = longitude + 180, y = 90 − latitude) : on les relit en vraies coordonnées.
export const PAYS: GeoPermissibleObjects = {
  type: "FeatureCollection",
  features: Object.entries((monde as { pays: Record<string, string> }).pays).map(([code, d]) => {
    const anneaux = d.split("Z").filter((x) => x.trim()).map((a) =>
      a.replace(/^M/, "").split("L").map((p) => {
        const [x, y] = p.trim().split(/\s+/).map(Number);
        return [x - 180, 90 - y] as [number, number];
      }),
    );
    // Chaque contour doit être fermé (le dernier point = le premier), et assez grand pour être dessiné.
    const fermes = anneaux
      .map((r) => (r.length && (r[0][0] !== r[r.length - 1][0] || r[0][1] !== r[r.length - 1][1]) ? [...r, r[0]] : r))
      .filter((r) => r.length >= 4);
    return { type: "Feature", properties: { code }, geometry: { type: "MultiPolygon", coordinates: fermes.map((r) => {
      // Le bon sens de rotation : un pays fait toujours moins d'une demi-Terre.
      const poly = { type: "Polygon" as const, coordinates: [r] };
      return geoArea(poly) > 2 * Math.PI ? [r.slice().reverse()] : [r];
    }) } };
  }),
} as unknown as GeoPermissibleObjects;
const GRILLE = geoGraticule10();
type Pays = { properties: { code: string } };
const LISTE_PAYS = (PAYS as unknown as { features: Pays[] }).features;
export const ZOOM_MAX = 3000; // assez pour voir un chat faire le tour de son jardin

type Etat = { lon: number; lat: number; zoom: number };

// Des étoiles fixes autour de la Terre (toujours les mêmes, pour qu'elles ne sautent pas).
const ETOILES = Array.from({ length: 140 }, (_, i) => {
  const a = Math.sin(i * 12.9898) * 43758.5453, b = Math.sin(i * 78.233) * 12543.123;
  return { x: a - Math.floor(a), y: b - Math.floor(b), r: 0.4 + ((i * 7) % 10) / 12, v: (i % 5) / 5 };
});

export type PointGlobe = { id: string; nom: string; lat: number; lon: number; actif: boolean };
export function Globe({ points, choisi, vers, onChoisir, onPays }: { points: PointGlobe[]; choisi: string | null; vers: { lon: number; lat: number; zoom: number; n: number } | null; onChoisir: (id: string) => void; onPays?: (code: string | null) => void }) {
  const traces: TraceGlobe[] = [], zones: ZoneGlobe[] = [], pays: string | null = null, surligne: string[] = [];
  const toile = useRef<HTMLCanvasElement>(null);
  const etat = useRef<Etat>({ lon: -10, lat: 25, zoom: 1 });
  const elan = useRef({ vlon: 0, vlat: 0 });
  const doigts = useRef(new Map<number, { x: number; y: number }>());
  const avant = useRef<{ e: Etat; d: number; x: number; y: number } | null>(null);
  const bouge = useRef(0); // combien le doigt a bougé (en pixels)
  const tenu = useRef({ t: 0, max: 0 });
  const donnees = useRef({ traces, zones, choisi, pays, surligne, points });
  donnees.current = { traces, zones, choisi, pays, surligne, points };
  const anim = useRef<{ de: Etat; a: Etat; t0: number } | null>(null);
  const calme = useRef(performance.now()); // le dernier moment où on a touché le globe
  // Le relief réel de la Terre : une couche d'ombres douces, ajoutée quand on zoome (seulement avec du réseau).
  const relief = useRef<{ cle: string; dep: number; pret: boolean; fondu: number; c: HTMLCanvasElement | null }>({ cle: "", dep: 0, pret: false, fondu: 0, c: null });
  const [reliefVu, setReliefVu] = useState(false);
  const reliefLu = useRef(false);

  // Aller vers un trajet (après une recherche ou un toucher) : le globe tourne doucement jusqu'à lui.
  useEffect(() => {
    if (!vers) return;
    anim.current = { de: { ...etat.current }, a: { lon: -vers.lon, lat: vers.lat, zoom: vers.zoom }, t0: performance.now() };
    elan.current = { vlon: 0, vlat: 0 };
    calme.current = performance.now();
  }, [vers?.n]);

  useEffect(() => {
    const c = toile.current!;
    const ctx = c.getContext("2d")!;
    let raf = 0;
    const debut = performance.now();
    const dessine = (t: number) => {
      try {
        dessiner(t);
      } catch {
        /* une image ratée : on continue avec la suivante */
      }
      raf = requestAnimationFrame(dessine);
    };
    const dessiner = (t: number) => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = c.clientWidth, h = c.clientHeight;
      if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const e = etat.current;
      if (anim.current) {
        const k = Math.min(1, (t - anim.current.t0) / 1100), s = 1 - Math.pow(1 - k, 3);
        const { de, a } = anim.current;
        let dl = a.lon - de.lon; dl = ((dl + 540) % 360) - 180;
        e.lon = de.lon + dl * s; e.lat = de.lat + (a.lat - de.lat) * s; e.zoom = de.zoom + (a.zoom - de.zoom) * s;
        if (k >= 1) anim.current = null;
      } else if (!doigts.current.size) {
        e.lon += elan.current.vlon; e.lat = Math.max(-80, Math.min(80, e.lat + elan.current.vlat));
        elan.current.vlon *= 0.95; elan.current.vlat *= 0.95;
        // Au repos, la Terre tourne toute seule, tout doucement (seulement vue de loin, quand rien n'est choisi).
        const d = donnees.current;
        if (t - calme.current > 3500 && e.zoom < 1.6 && d.choisi === null) {
          e.lon += Math.min(1, (t - calme.current - 3500) / 2000) * 0.06;
        }
      }
      const rayon = (Math.min(w, h) / 2 - 8) * e.zoom;
      const proj = geoOrthographic().scale(rayon).translate([w / 2, h / 2]).rotate([e.lon, -e.lat]).clipAngle(90);
      const chemin = geoPath(proj, ctx);
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2, cy = h / 2;
      // L'espace : un fond bleu nuit et des étoiles qui scintillent doucement.
      const fond = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.75);
      fond.addColorStop(0, "#101b44"); fond.addColorStop(1, "#05081a");
      ctx.fillStyle = fond; ctx.fillRect(0, 0, w, h);
      if (rayon < Math.hypot(w, h) / 2) for (const s of ETOILES) {
        ctx.globalAlpha = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(t / 900 + s.v * 6.28));
        ctx.fillStyle = "#e9eeff"; ctx.beginPath(); ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      // L'atmosphère : une lueur bleue tout autour de la Terre.
      const halo = ctx.createRadialGradient(cx, cy, rayon * 0.96, cx, cy, rayon * 1.16);
      halo.addColorStop(0, "rgba(110,170,255,.55)"); halo.addColorStop(0.35, "rgba(80,140,255,.22)"); halo.addColorStop(1, "rgba(80,140,255,0)");
      ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(cx, cy, rayon * 1.16, 0, Math.PI * 2); ctx.fill();
      // La mer, éclairée par le soleil en haut à gauche.
      const lx = cx - rayon * 0.42, ly = cy - rayon * 0.42;
      const mer = ctx.createRadialGradient(lx, ly, rayon * 0.05, cx, cy, rayon * 1.02);
      mer.addColorStop(0, "#2d6bc0"); mer.addColorStop(0.55, "#1b4a8f"); mer.addColorStop(1, "#0c2550");
      ctx.fillStyle = mer; ctx.beginPath(); chemin({ type: "Sphere" }); ctx.fill();
      ctx.strokeStyle = "rgba(170,200,255,.07)"; ctx.lineWidth = 0.6; ctx.beginPath(); chemin(GRILLE); ctx.stroke();
      // Les terres, elles aussi éclairées, avec des côtes fines et lumineuses.
      const terre = ctx.createRadialGradient(lx, ly, rayon * 0.05, cx, cy, rayon);
      terre.addColorStop(0, "#e2c48c"); terre.addColorStop(0.6, "#c49a5e"); terre.addColorStop(1, "#8c6a3c");
      ctx.fillStyle = terre; ctx.beginPath(); chemin(PAYS); ctx.fill();
      ctx.strokeStyle = "rgba(90,60,30,.45)"; ctx.lineWidth = 0.6; ctx.stroke();
      // Le relief réel : seulement quand on est assez près, quand le doigt ne bouge plus, et quand le réseau répond.
      {
        const R = relief.current;
        const veut = e.zoom >= 3 && reliefPossible();
        if (!veut) { R.fondu = 0; R.pret = false; R.cle = ""; }
        else {
          const cle = `${e.lon.toFixed(3)}|${e.lat.toFixed(3)}|${e.zoom.toFixed(3)}|${w}|${h}`;
          if (cle !== R.cle) { R.cle = cle; R.dep = t; R.pret = false; R.fondu = 0; }
          else if (!R.pret && t - R.dep > 160 && !doigts.current.size && !anim.current) {
            R.pret = true;
            if (!R.c) R.c = document.createElement("canvas");
            relieSurEcran(R.c.getContext("2d")!, w, h, 2, proj, rayon, () => { R.pret = false; R.dep = 0; });
          }
          if (R.pret && R.c) {
            R.fondu = Math.min(1, R.fondu + 0.12);
            ctx.save();
            ctx.beginPath(); chemin(PAYS); ctx.clip();
            ctx.globalAlpha = R.fondu; ctx.imageSmoothingEnabled = true;
            ctx.drawImage(R.c, 0, 0, w, h);
            ctx.restore();
          }
        }
        const vu = R.pret && R.fondu > 0.5;
        if (vu !== reliefLu.current) { reliefLu.current = vu; setReliefVu(vu); }
      }
      // Les pays où vit l'animal cherché, en or (comme sur la carte des fiches)
      if (donnees.current.surligne.length) {
        const set = new Set(donnees.current.surligne);
        ctx.save();
        ctx.shadowColor = "#ffd77a"; ctx.shadowBlur = 8;
        ctx.fillStyle = "#f3c35a"; ctx.strokeStyle = "rgba(255,243,207,.8)"; ctx.lineWidth = 0.7; ctx.beginPath();
        for (const f of LISTE_PAYS) if (set.has(f.properties.code)) chemin(f as unknown as GeoPermissibleObjects);
        ctx.fill(); ctx.stroke();
        ctx.restore();
      }
      // Le pays choisi, en or (comme sur la carte des fiches)
      const choix = donnees.current.pays ? LISTE_PAYS.find((f) => f.properties.code === donnees.current.pays) : undefined;
      if (choix) {
        ctx.save();
        ctx.shadowColor = "#ffd77a"; ctx.shadowBlur = 10 + 8 * (0.5 + 0.5 * Math.sin(t / 380));
        ctx.fillStyle = "#f3c35a"; ctx.strokeStyle = "#fff3cf"; ctx.lineWidth = 1.2;
        ctx.beginPath(); chemin(choix as unknown as GeoPermissibleObjects); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
      // Le relief de la sphère : le bord s'assombrit, et un reflet doux près du soleil.
      const ombre = ctx.createRadialGradient(lx, ly, rayon * 0.2, cx, cy, rayon * 1.01);
      ombre.addColorStop(0, "rgba(255,255,255,.10)"); ombre.addColorStop(0.45, "rgba(255,255,255,0)"); ombre.addColorStop(0.8, "rgba(3,6,25,.18)"); ombre.addColorStop(1, "rgba(3,6,25,.55)");
      ctx.fillStyle = ombre; ctx.beginPath(); chemin({ type: "Sphere" }); ctx.fill();
      ctx.strokeStyle = "rgba(150,195,255,.55)"; ctx.lineWidth = 1.2; ctx.beginPath(); chemin({ type: "Sphere" }); ctx.stroke();
      // Les sites archéologiques : un point lumineux sur la face visible ; le nom quand on s'approche.
      const rot = proj.rotate();
      const visible = (lo: number, la: number) => Math.sin((la * Math.PI) / 180) * Math.sin((-rot[1] * Math.PI) / 180) + Math.cos((la * Math.PI) / 180) * Math.cos((-rot[1] * Math.PI) / 180) * Math.cos(((lo + rot[0]) * Math.PI) / 180) > 0;
      const { points: pts, choisi: sel } = donnees.current;
      ctx.font = "800 12px Nunito, sans-serif"; ctx.textBaseline = "middle";
      for (const p of pts) {
        if (!visible(p.lon, p.lat)) continue;
        const xy = proj([p.lon, p.lat]); if (!xy) continue;
        const choisiIci = sel === p.id;
        const r = choisiIci ? 8 : p.actif ? 5.5 : 3.5;
        if (p.actif || choisiIci) {
          const g = ctx.createRadialGradient(xy[0], xy[1], 0, xy[0], xy[1], r * 3);
          g.addColorStop(0, choisiIci ? "rgba(255,240,180,.9)" : "rgba(255,200,90,.7)"); g.addColorStop(1, "rgba(255,180,60,0)");
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(xy[0], xy[1], r * 3 * (choisiIci ? 1 + 0.15 * Math.sin(t / 300) : 1), 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = choisiIci ? "#fff3cf" : p.actif ? "#e8572e" : "rgba(220,210,190,.55)";
        ctx.strokeStyle = "#2a1a0c"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(xy[0], xy[1], r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        if (choisiIci || (p.actif && e.zoom >= 2.2)) {
          ctx.lineWidth = 3.5; ctx.strokeStyle = "rgba(20,10,4,.8)"; ctx.strokeText(p.nom, xy[0] + r + 4, xy[1]);
          ctx.fillStyle = "#fff6e0"; ctx.fillText(p.nom, xy[0] + r + 4, xy[1]);
        }
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(dessine);
    return () => cancelAnimationFrame(raf);
  }, []);

  function point(e: React.PointerEvent) {
    const r = toile.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }
  function depart() {
    const p = [...doigts.current.values()];
    if (!p.length) return (avant.current = null);
    const x = p.reduce((s, a) => s + a.x, 0) / p.length, y = p.reduce((s, a) => s + a.y, 0) / p.length;
    avant.current = { e: { ...etat.current }, d: p.length > 1 ? Math.hypot(p[1].x - p[0].x, p[1].y - p[0].y) : 0, x, y };
  }
  const zoomer = (f: number) => {
    anim.current = { de: { ...etat.current }, a: { ...etat.current, zoom: Math.max(0.8, Math.min(ZOOM_MAX, etat.current.zoom * f)) }, t0: performance.now() };
    calme.current = performance.now();
  };
  const remettre = () => {
    anim.current = { de: { ...etat.current }, a: { lon: -10, lat: 25, zoom: 1 }, t0: performance.now() };
    onPays?.(null);
  };
  return (
    <div className="globe-boite">
    <div className="globe-boutons">
      <button type="button" aria-label="Zoomer" onClick={() => zoomer(2)} className="globe-btn">+</button>
      <button type="button" aria-label="Dézoomer" onClick={() => zoomer(0.5)} className="globe-btn">−</button>
      <button type="button" aria-label="Revoir toute la Terre" onClick={remettre} className="globe-btn">⟲</button>
    </div>
    {reliefVu ? <p className="globe-credit">{CREDIT_RELIEF}</p> : null}
    <canvas
      ref={toile}
      className="globe-toile"
      aria-label="Le globe : fais-le tourner avec le doigt, touche un site"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        anim.current = null;
        calme.current = performance.now();
        doigts.current.set(e.pointerId, point(e));
        bouge.current = 0;
        tenu.current = { t: performance.now(), max: doigts.current.size };
        elan.current = { vlon: 0, vlat: 0 };
        depart();
      }}
      onPointerMove={(e) => {
        if (!doigts.current.has(e.pointerId) || !avant.current) return;
        const avantDoigt = doigts.current.get(e.pointerId)!;
        doigts.current.set(e.pointerId, point(e));
        const p = [...doigts.current.values()];
        const b = avant.current, w = toile.current!.clientWidth, h = toile.current!.clientHeight;
        const x = p.reduce((s, a) => s + a.x, 0) / p.length, y = p.reduce((s, a) => s + a.y, 0) / p.length;
        bouge.current += Math.hypot(point(e).x - avantDoigt.x, point(e).y - avantDoigt.y);
        tenu.current.max = Math.max(tenu.current.max, doigts.current.size);
        calme.current = performance.now();
        const rayon = (Math.min(w, h) / 2 - 8) * b.e.zoom;
        const deg = 90 / rayon;
        const st = etat.current;
        if (p.length > 1 && b.d > 0) st.zoom = Math.max(0.8, Math.min(ZOOM_MAX, (b.e.zoom * Math.hypot(p[1].x - p[0].x, p[1].y - p[0].y)) / b.d));
        st.lon = b.e.lon + (x - b.x) * deg;
        st.lat = Math.max(-80, Math.min(80, b.e.lat + (y - b.y) * deg));
        const ici = point(e);
        if (p.length === 1) elan.current = { vlon: (ici.x - avantDoigt.x) * deg * 0.5, vlat: (ici.y - avantDoigt.y) * deg * 0.5 };
      }}
      onPointerUp={(e) => {
        // Un toucher, même si le doigt a un peu tremblé (comme sur un vrai téléphone).
        const tape = bouge.current < 14 && tenu.current.max === 1 && performance.now() - tenu.current.t < 700 && doigts.current.size === 1;
        doigts.current.delete(e.pointerId);
        depart();
        if (!tape) return;
        // Un toucher : le trajet le plus proche du doigt (s'il est assez près).
        const { x, y } = point(e);
        const w = toile.current!.clientWidth, h = toile.current!.clientHeight, et = etat.current;
        const proj = geoOrthographic().scale((Math.min(w, h) / 2 - 8) * et.zoom).translate([w / 2, h / 2]).rotate([et.lon, -et.lat]).clipAngle(90);
        let meilleur = "", dist = 30;
        const rot2 = proj.rotate();
        for (const p of donnees.current.points) {
          const vis = Math.sin((p.lat * Math.PI) / 180) * Math.sin((-rot2[1] * Math.PI) / 180) + Math.cos((p.lat * Math.PI) / 180) * Math.cos((-rot2[1] * Math.PI) / 180) * Math.cos(((p.lon + rot2[0]) * Math.PI) / 180);
          if (vis <= 0) continue;
          const q = proj([p.lon, p.lat]);
          if (!q) continue;
          const d = Math.hypot(q[0] - x, q[1] - y);
          if (d < dist) { dist = d; meilleur = p.id; }
        }
        if (meilleur) return onChoisir(meilleur);
        // Sinon : le pays sous le doigt.
        const lieu = proj.invert?.([x, y]);
        if (!lieu || !onPays) return;
        const f = LISTE_PAYS.find((c) => geoContains(c as unknown as GeoPermissibleObjects, lieu));
        onPays(f ? f.properties.code : null);
      }}
      onPointerCancel={(e) => { doigts.current.delete(e.pointerId); depart(); }}
      onWheel={(e) => { anim.current = null; etat.current.zoom = Math.max(0.8, Math.min(ZOOM_MAX, etat.current.zoom * (e.deltaY < 0 ? 1.25 : 1 / 1.25))); }}
    />
    </div>
  );
}

/** Le centre d'un trajet et le zoom pour bien le voir. */
export function cadrer(points: [number, number][]) {
  const la = points.map((p) => p[0]), lo = points.map((p) => p[1]);
  const lat = (Math.max(...la) + Math.min(...la)) / 2, lon = (Math.max(...lo) + Math.min(...lo)) / 2;
  const etendue = Math.max(Math.max(...la) - Math.min(...la), (Math.max(...lo) - Math.min(...lo)) * Math.cos((lat * Math.PI) / 180), 0.004);
  return { lat, lon, zoom: Math.max(1, Math.min(ZOOM_MAX, 60 / etendue)) };
}

/** Les latitudes extrêmes (sud, nord) de la plus grande partie d'un pays (sans les îles et territoires lointains). */
export function latitudesPays(code: string): [number, number] | null {
  const f = LISTE_PAYS.find((c) => c.properties.code === code) as unknown as { geometry: { coordinates: [number, number][][][] } } | undefined;
  if (!f) return null;
  const polys = f.geometry.coordinates.map((c) => ({ type: "Polygon" as const, coordinates: c }));
  if (!polys.length) return null;
  const grand = polys.reduce((a, b) => (geoArea(b) > geoArea(a) ? b : a));
  const [[, y0], [, y1]] = geoBounds(grand as unknown as GeoPermissibleObjects);
  return [y0, y1];
}

/** Le centre d'un pays et le zoom pour bien le voir. */
export function cadrerPays(code: string) {
  const f = LISTE_PAYS.find((c) => c.properties.code === code) as unknown as GeoPermissibleObjects | undefined;
  if (!f) return null;
  const [lon, lat] = geoCentroid(f);
  const [[x0, y0], [x1, y1]] = geoBounds(f);
  const etendue = Math.max(y1 - y0, ((x1 - x0 + 360) % 360 || 360) * Math.cos((lat * Math.PI) / 180), 1);
  return { lat, lon, zoom: Math.max(1, Math.min(ZOOM_MAX, 70 / etendue)) };
}

/** Le centre et le zoom pour voir tous les pays d'une liste. */
export function cadrerListe(codes: string[]) {
  const fs = LISTE_PAYS.filter((c) => codes.includes(c.properties.code));
  if (!fs.length) return null;
  const tout = { type: "FeatureCollection", features: fs } as unknown as GeoPermissibleObjects;
  const [lon, lat] = geoCentroid(tout);
  const [[x0, y0], [x1, y1]] = geoBounds(tout);
  const etendue = Math.max(y1 - y0, ((x1 - x0 + 360) % 360 || 360) * Math.cos((lat * Math.PI) / 180), 1);
  return { lat, lon, zoom: Math.max(1, Math.min(8, 70 / etendue)) };
}
