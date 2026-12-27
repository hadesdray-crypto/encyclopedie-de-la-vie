// Les personnages qui vivent sur l'écran, comme dans Footdex : ils se promènent, on les touche, on les déplace
// (rester appuyé), on les lance d'un coup de doigt (ils volent, tombent, râlent). Toucher le compagnon ouvre son menu.
import { useEffect, useRef, useState } from "react";
import { auHasard, conteurDe } from "../lib/conteurs";
import { useReglages } from "../lib/reglages";
import { parler, useParleur } from "../lib/voix";
import { Bonhomme } from "./Bonhomme";

const L = 64, HT = 72; // taille du personnage à l'écran
type Etat = "repos" | "marche" | "tenu" | "vol" | "sonne";
type Corps = { x: number; y: number; vx: number; vy: number; etat: Etat; but?: { x: number; y: number }; jusqu: number; dir: 1 | -1; rot: number };
const corps = new Map<string, Corps>(); // partagé : un personnage lancé peut en bousculer un autre

function zone() {
  const h = window.innerHeight, w = window.innerWidth;
  return { g: 6, d: w - L - 6, h: Math.max(130, h * 0.45), b: h - 86 - HT };
}

export function Compagnons({ ouvrirMenu, cache }: { ouvrirMenu: () => void; cache: boolean }) {
  const r = useReglages();
  if (cache || r.compagnonCache) return null;
  const principal = r.compagnon ?? "se";
  const liste = [principal, ...(r.copains ?? []).filter((c) => c !== principal)].slice(0, 4);
  return <>{liste.map((q, i) => <Marcheur key={q} qui={q} principal={i === 0} rang={i} promenade={r.promenade !== false} ouvrirMenu={ouvrirMenu} />)}</>;
}

function Marcheur({ qui, principal, rang, promenade, ouvrirMenu }: { qui: string; principal: boolean; rang: number; promenade: boolean; ouvrirMenu: () => void }) {
  const el = useRef<HTMLDivElement>(null);
  const parleur = useParleur();
  const [vue, setVue] = useState<{ etat: Etat; dir: 1 | -1 }>({ etat: "repos", dir: 1 });
  const geste = useRef<{ bas: boolean; mode: "attente" | "tenu" | "glisse"; sx: number; sy: number; ox: number; oy: number; t0: number; trace: { t: number; x: number; y: number }[]; minuteur?: number }>({ bas: false, mode: "attente", sx: 0, sy: 0, ox: 0, oy: 0, t0: 0, trace: [] });

  useEffect(() => {
    const z = zone();
    const c: Corps = { x: z.d - rang * 70, y: z.b, vx: 0, vy: 0, etat: "repos", jusqu: performance.now() + 3000 + rang * 1500, dir: -1, rot: 0 };
    corps.set(qui, c);
    let raf = 0, avant = performance.now();
    const montrer = () => {
      if (!el.current) return;
      el.current.style.transform = `translate(${c.x}px, ${c.y}px) rotate(${c.rot}deg)`;
      el.current.style.zIndex = String(9 + Math.round(c.y / 60));
    };
    const changer = (e: Etat) => { c.etat = e; setVue({ etat: e, dir: c.dir }); };
    const tic = (t: number) => {
      const dt = Math.min(0.05, (t - avant) / 1000); avant = t;
      const z = zone();
      if (c.etat === "vol") {
        c.vy += 2600 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.rot += c.vx * dt * 0.9;
        if (c.x < z.g) { c.x = z.g; c.vx = -c.vx * 0.55; }
        if (c.x > z.d) { c.x = z.d; c.vx = -c.vx * 0.55; }
        if (c.y < 60) { c.y = 60; c.vy = Math.abs(c.vy) * 0.4; }
        // il bouscule un copain au passage
        corps.forEach((o, k) => {
          if (k === qui || o.etat === "vol" || o.etat === "tenu") return;
          if (Math.hypot(o.x - c.x, o.y - c.y) < 46 && Math.abs(c.vx) + Math.abs(c.vy) > 500) {
            o.etat = "vol"; o.vx = c.vx * 0.6; o.vy = -500; c.vx *= 0.4;
            window.dispatchEvent(new CustomEvent("civ-bouscule", { detail: k }));
          }
        });
        if (c.y >= z.b && c.vy > 0) {
          c.y = z.b;
          if (c.vy > 700) { c.vy = -c.vy * 0.35; c.vx *= 0.6; }
          else { c.vy = 0; c.vx = 0; c.rot = 0; changer("sonne"); c.jusqu = t + 1700; parler(auHasard(conteurDe(qui).aie ?? ["Aïe !"]), undefined, qui); }
        }
      } else if (c.etat === "sonne") {
        if (t > c.jusqu) { changer("repos"); c.jusqu = t + 2500; }
      } else if (c.etat === "marche" && c.but) {
        const dx = c.but.x - c.x, dy = c.but.y - c.y, d = Math.hypot(dx, dy);
        if (d < 3) { changer("repos"); c.jusqu = t + 4000 + Math.random() * 9000; }
        else { const v = 55 * dt; c.x += (dx / d) * Math.min(v, d); c.y += (dy / d) * Math.min(v, d); }
      } else if (c.etat === "repos" && promenade && t > c.jusqu) {
        c.but = { x: z.g + Math.random() * (z.d - z.g), y: z.h + Math.random() * (z.b - z.h) };
        c.dir = c.but.x < c.x ? -1 : 1; changer("marche");
      }
      if (c.y > z.b && c.etat !== "tenu") c.y = z.b;
      montrer();
      raf = requestAnimationFrame(tic);
    };
    const bouscule = (e: Event) => { if ((e as CustomEvent).detail === qui) { c.etat = "vol"; setVue({ etat: "vol", dir: c.dir }); } };
    window.addEventListener("civ-bouscule", bouscule);
    montrer(); raf = requestAnimationFrame(tic);
    return () => { cancelAnimationFrame(raf); corps.delete(qui); window.removeEventListener("civ-bouscule", bouscule); };
  }, [qui, promenade]);

  const c = () => corps.get(qui)!;
  const bas = (e: React.PointerEvent) => {
    const g = geste.current, k = c(); if (!k || k.etat === "vol") return;
    try { (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); } catch { /* rien */ }
    Object.assign(g, { bas: true, mode: "attente", sx: e.clientX, sy: e.clientY, ox: k.x, oy: k.y, t0: performance.now(), trace: [{ t: performance.now(), x: e.clientX, y: e.clientY }] });
    clearTimeout(g.minuteur);
    g.minuteur = window.setTimeout(() => { if (g.bas && g.mode === "attente") { g.mode = "tenu"; k.etat = "tenu"; setVue({ etat: "tenu", dir: k.dir }); navigator.vibrate?.(15); } }, 380);
  };
  const bouge = (e: React.PointerEvent) => {
    const g = geste.current; if (!g.bas) return;
    const dx = e.clientX - g.sx, dy = e.clientY - g.sy, now = performance.now();
    g.trace.push({ t: now, x: e.clientX, y: e.clientY }); g.trace = g.trace.filter((p) => now - p.t < 110);
    if (g.mode === "attente" && Math.hypot(dx, dy) > 12) { g.mode = "glisse"; clearTimeout(g.minuteur); }
    if (g.mode === "tenu") { const k = c(), z = zone(); k.x = Math.min(z.d, Math.max(z.g, g.ox + dx)); k.y = Math.min(z.b + 10, Math.max(60, g.oy + dy)); }
  };
  const haut = () => {
    const g = geste.current; if (!g.bas) return; g.bas = false; clearTimeout(g.minuteur);
    const k = c(), tr = g.trace, a = tr[0], b = tr[tr.length - 1];
    const span = a && b ? Math.max(16, b.t - a.t) : 1000;
    const vx = a && b && performance.now() - b.t < 90 ? ((b.x - a.x) / span) * 1000 : 0;
    const vy = a && b && performance.now() - b.t < 90 ? ((b.y - a.y) / span) * 1000 : 0;
    if ((g.mode === "glisse" || g.mode === "tenu") && Math.hypot(vx, vy) > 450) {
      // lancé : il vole pour de vrai
      k.vx = Math.max(-1800, Math.min(1800, vx)); k.vy = Math.max(-1900, Math.min(900, vy)); k.etat = "vol"; k.dir = vx < 0 ? -1 : 1;
      setVue({ etat: "vol", dir: k.dir });
    } else if (g.mode === "tenu") {
      k.etat = "repos"; k.jusqu = performance.now() + 8000; if (k.y < zone().b) { k.etat = "vol"; k.vx = 0; k.vy = 0; }
      setVue({ etat: k.etat, dir: k.dir });
    } else if (g.mode === "attente") {
      // un toucher : le compagnon ouvre son menu ; un copain dit coucou
      if (principal) ouvrirMenu();
      else { k.etat = "repos"; k.jusqu = performance.now() + 5000; setVue({ etat: "repos", dir: k.dir }); parler(auHasard(conteurDe(qui).coucou ?? ["Coucou !"]), undefined, qui); }
    }
    g.mode = "attente";
  };
  return (
    <div ref={el} className={`marcheur e-${vue.etat}`} role="button" aria-label={principal ? `${conteurDe(qui).nom} : touche pour son menu, reste appuyé pour le déplacer, lance-le d'un coup de doigt` : conteurDe(qui).nom}
      onPointerDown={bas} onPointerMove={bouge} onPointerUp={haut} onPointerCancel={haut}>
      <div className="marcheur-sens" style={{ transform: `scaleX(${vue.dir})` }}>
        <Bonhomme qui={qui} taille={qui === "se" ? 52 : L} parle={parleur === qui} joie={vue.etat === "vol" || vue.etat === "tenu"} />
      </div>
      {vue.etat === "sonne" && <div className="etoiles"><i /><i /><i /></div>}
    </div>
  );
}
