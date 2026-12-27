// Les personnages qui vivent sur l'écran, comme dans Footdex : ils se promènent, on les touche, on les déplace
// (rester appuyé), on les lance d'un coup de doigt (ils volent, tombent, râlent). Toucher le compagnon ouvre son menu.
import { useEffect, useRef, useState } from "react";
import { auHasard, conteurDe, FAITS_BALAM, PEUR_MOMIE, SOINS } from "../lib/conteurs";
import { changer, reglages } from "../lib/reglages";
import { HISTOIRES, type Histoire } from "./histoires";
import { ANECDOTES, ECART_PAROLE, PHRASES_CARACTERE, interDe, useInter } from "./inter";
import { useReglages } from "../lib/reglages";
import { parler, useParleur } from "../lib/voix";
import { Bonhomme } from "./Bonhomme";

const L = 64, HT = 72; // taille du personnage à l'écran
type Etat = "repos" | "marche" | "tenu" | "vol" | "sonne" | "frappe" | "fuite" | "scene" | "defaite";
type Corps = { x: number; y: number; vx: number; vy: number; etat: Etat; but?: { x: number; y: number }; jusqu: number; dir: 1 | -1; rot: number; force?: number; peur?: number; sol: number };
const corps = new Map<string, Corps>(); // partagé : un personnage lancé peut en bousculer un autre

// La balle de caoutchouc de Balam : elle rebondit partout, renverse les copains et secoue les boutons.
const balle = { x: 120, y: 300, vx: 0, vy: 0, actif: false, dernierCoup: 0 };
const REACTIONS = ["Oh ! Ça va ?", "Ha ha, bien fait !", "Attention !", "Ouh là, quelle chute !", "Tu ne t'es pas fait mal ?"];
/** Ce qu'un personnage dit, en tenant compte de son réglage « Il parle » (muet = rien). */
function dit(qui: string, texte: string) { if (interDe(qui).parole > 0) parler(texte, undefined, qui); }
function lignes(qui: string, sorte: "aie" | "coucou"): string[] {
  const ca = interDe(qui).caractere;
  if (ca !== "naturel") return PHRASES_CARACTERE[ca][sorte];
  return conteurDe(qui)[sorte] ?? (sorte === "aie" ? ["Aïe !"] : ["Coucou !"]);
}
let dernierSpontane = 0;
function reagir(sauf: string) {
  // un copain réagit (une fois sur deux), pas tout le monde à la fois
  const autres = [...corps.keys()].filter((k) => k !== sauf && corps.get(k)!.etat !== "vol");
  if (!autres.length || Math.random() < 0.5) return;
  const k = auHasard(autres);
  window.setTimeout(() => dit(k, auHasard(REACTIONS)), 900);
}
function secouer(x: number, y: number) {
  const e = document.elementFromPoint(x, y)?.closest(".pierre, .item, .epoque, .large-bouton, .tuile, .medaillon, button") as HTMLElement | null;
  if (!e || e.closest(".marcheur, .balle")) return;
  e.classList.remove("touche-balle"); void e.offsetWidth; e.classList.add("touche-balle");
}

// Le sol de chaque personnage : là où on l'a posé (gardé sur le téléphone, en fraction de l'écran).
const CLE_SOLS = "civ-sols";
function lireSols(): Record<string, { x: number; y: number }> { try { return JSON.parse(localStorage.getItem(CLE_SOLS) || "{}"); } catch { return {}; } }
function garderSol(qui: string, x: number, y: number) { try { localStorage.setItem(CLE_SOLS, JSON.stringify({ ...lireSols(), [qui]: { x: x / window.innerWidth, y: y / window.innerHeight } })); } catch { /* rien */ } }
function zone() {
  const h = window.innerHeight, w = window.innerWidth;
  return { g: 6, d: w - L - 6, h: Math.max(130, h * 0.45), b: h - 86 - HT };
}

export { Scene, lignes };
export function Compagnons({ ouvrirMenu, cache }: { ouvrirMenu: (qui: string) => void; cache: boolean }) {
  const r = useReglages();
  const principal = r.compagnon ?? "se";
  const liste = [principal, ...(r.copains ?? []).filter((c) => c !== principal)];
  const [scene, setScene] = useState<Histoire | null>(null);
  // Une carte secrète activée + ses deux personnages sur l'écran : ils se retrouvent et la scène se joue.
  useEffect(() => {
    const id = window.setInterval(() => {
      if (scene) return;
      const rg = reglages(), maintenant = Date.now();
      const h = HISTOIRES.find((x) => (rg.activees?.[x.id] ?? 0) > maintenant && corps.has(x.a) && corps.has(x.b) && !(rg.vues ?? []).includes(x.id + "@" + rg.activees?.[x.id]));
      if (!h || Math.random() < 0.5) return;
      const a = corps.get(h.a)!, b = corps.get(h.b)!, z = zone(), mx = (z.g + z.d) / 2;
      [a, b].forEach((c, i) => { c.etat = "scene"; c.but = { x: mx + (i ? 38 : -38), y: a.sol }; c.dir = i ? -1 : 1; });
      window.dispatchEvent(new CustomEvent("civ-etat"));
      window.setTimeout(() => setScene(h), 2600);
    }, 3000);
    return () => window.clearInterval(id);
  }, [scene, liste.join()]);
  if (cache || r.compagnonCache) return scene ? <Scene h={scene} fin={() => setScene(null)} /> : null;
  return <>{liste.map((q, i) => <Marcheur key={q} qui={q} principal={i === 0} rang={i} promenade={r.promenade !== false} ouvrirMenu={ouvrirMenu} />)}{liste.includes("balam") && <Balle />}{!liste.includes("asu") && <Medecin />}{scene && <Scene h={scene} fin={() => {
    const rg = reglages(); changer({ vues: [...(rg.vues ?? []), scene.id + "@" + rg.activees?.[scene.id], scene.id] });
    [scene.a, scene.b].forEach((k) => { const c = corps.get(k); if (c) { c.etat = "repos"; c.jusqu = performance.now() + 4000; } });
    window.dispatchEvent(new CustomEvent("civ-etat")); setScene(null);
  }} />}</>;
}

function Marcheur({ qui, principal, rang, promenade: promenadeGlobale, ouvrirMenu }: { qui: string; principal: boolean; rang: number; promenade: boolean; ouvrirMenu: (qui: string) => void }) {
  const inter = useInter(qui);
  const promenade = promenadeGlobale && inter.promene;
  // il parle tout seul, selon ses réglages : ce qui est à l'écran, ses anecdotes, ou rien
  useEffect(() => {
    if (!inter.parole || inter.raconte === "demande") return;
    const ecart = ECART_PAROLE[inter.parole];
    const id = window.setInterval(() => {
      const t = Date.now();
      if (t - dernierSpontane < 9000 || document.querySelector(".scene-secrete, .voile, .raconte")) return;
      if (Math.random() > 0.8) return;
      dernierSpontane = t;
      const ca = inter.caractere, avant = ca !== "naturel" ? auHasard(PHRASES_CARACTERE[ca].avant) + " " : "";
      if (inter.raconte === "page") {
        const p = [...document.querySelectorAll<HTMLElement>(".zone p, .zone .gros, .zone span, .zone small")].filter((e) => !e.closest(".marcheur, button.rond")).map((e) => e.innerText.trim()).filter((x) => x.length > 40 && /[a-zé]{3}/.test(x));
        const l = qui === "balam" ? FAITS_BALAM : ANECDOTES[qui] ?? Object.values(ANECDOTES).flat();
        parler(p.length ? avant + (avant ? "" : "Tu sais quoi ? ") + auHasard(p).split(/(?<=[.!?])\s/)[0] : avant + auHasard(l), undefined, qui);
      } else {
        const l = qui === "balam" ? FAITS_BALAM : ANECDOTES[qui] ?? Object.values(ANECDOTES).flat();
        parler(avant + auHasard(l), undefined, qui);
      }
    }, ecart / 2);
    return () => window.clearInterval(id);
  }, [qui, inter.parole, inter.raconte, inter.caractere]);
  const el = useRef<HTMLDivElement>(null);
  const parleur = useParleur();
  const [vue, setVue] = useState<{ etat: Etat; dir: 1 | -1 }>({ etat: "repos", dir: 1 });
  const [blesse, setBlesse] = useState<"" | "bosse" | "pansement">("");
  const [lambeaux, setLambeaux] = useState(0);
  useEffect(() => {
    const soigne = (e: Event) => { if ((e as CustomEvent).detail === qui) { setBlesse("pansement"); window.setTimeout(() => setBlesse(""), 20000); } };
    window.addEventListener("civ-soigne", soigne); return () => window.removeEventListener("civ-soigne", soigne);
  }, [qui]);
  const geste = useRef<{ bas: boolean; mode: "attente" | "tenu" | "glisse"; sx: number; sy: number; ox: number; oy: number; t0: number; trace: { t: number; x: number; y: number }[]; minuteur?: number }>({ bas: false, mode: "attente", sx: 0, sy: 0, ox: 0, oy: 0, t0: 0, trace: [] });

  useEffect(() => {
    const z = zone();
    const pose = lireSols()[qui];
    const sol0 = pose ? Math.min(z.b, Math.max(80, pose.y * window.innerHeight)) : z.b;
    const c: Corps = { x: pose ? Math.min(z.d, Math.max(z.g, pose.x * window.innerWidth)) : Math.max(z.g, z.d - rang * 70), y: sol0, sol: sol0, vx: 0, vy: 0, etat: "repos", jusqu: performance.now() + 3000 + rang * 1500, dir: -1, rot: 0 };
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
        c.force = Math.max(c.force ?? 0, Math.hypot(c.vx, c.vy));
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
        if (c.y >= c.sol && c.vy > 0) {
          c.y = c.sol;
          if (c.vy > 700) { c.vy = -c.vy * 0.35; c.vx *= 0.6; }
          else { c.vy = 0; c.vx = 0; c.rot = 0; changer("sonne"); c.jusqu = t + 1700; dit(qui, auHasard(lignes(qui, "aie"))); reagir(qui);
            // grosse chute : une bosse, et le médecin arrive
            if ((c.force ?? 0) > 1300 && qui === "momie") { changer("defaite"); c.jusqu = t + 3800; setLambeaux(Date.now()); window.setTimeout(() => parler("Voilà… tout est remis en place. Mmmh.", undefined, "momie"), 3000); }
            else if ((c.force ?? 0) > 1300 && qui !== "asu") { setBlesse("bosse"); window.dispatchEvent(new CustomEvent("civ-blesse", { detail: qui })); }
            c.force = 0; }
        }
      } else if (c.etat === "defaite") {
        if (t > c.jusqu) { changer("repos"); c.jusqu = t + 2000; }
      } else if (c.etat === "scene") {
        if (c.but) { const dx = c.but.x - c.x, dy = c.but.y - c.y, d = Math.hypot(dx, dy); if (d > 3) { const v = 90 * dt; c.x += (dx / d) * Math.min(v, d); c.y += (dy / d) * Math.min(v, d); } }
      } else if (c.etat === "fuite" && c.but) {
        const dx = c.but.x - c.x, dy = c.but.y - c.y, d = Math.hypot(dx, dy);
        if (d < 4) { changer("repos"); c.jusqu = t + 3000; }
        else { const v = 165 * dt; c.x += (dx / d) * Math.min(v, d); c.y += (dy / d) * Math.min(v, d); }
      } else if (qui === "momie" && promenade && (c.etat === "repos" || c.etat === "marche") && t > c.jusqu) {
        // la momie avance, les bras tendus, vers le copain le plus proche
        let cible: [string, Corps] | null = null, best = 1e9;
        corps.forEach((o, k) => { if (k === qui || o.etat === "vol" || o.etat === "tenu" || o.etat === "scene") return; const d = Math.hypot(o.x - c.x, o.y - c.y); if (d < best) { best = d; cible = [k, o]; } });
        if (cible) {
          const [k, o] = cible as [string, Corps], dx = o.x - c.x, dy = o.y - c.y;
          c.dir = dx < 0 ? -1 : 1; if (c.etat !== "marche") changer("marche");
          if (Math.abs(dx) < 30 && Math.abs(dy) < 60) { o.etat = "vol"; o.vx = c.dir * 260; o.vy = -520; window.dispatchEvent(new CustomEvent("civ-bouscule", { detail: k })); dit(k, auHasard(PEUR_MOMIE)); changer("repos"); c.jusqu = t + 3500; }
          else { const v = 36 * dt; c.x += Math.sign(dx) * Math.min(Math.abs(dx), v); }
        } else if (c.etat === "marche") changer("repos");
      } else if ((c.etat === "repos" || c.etat === "marche") && qui !== "momie" && corps.has("momie") && ["repos", "marche"].includes(corps.get("momie")!.etat) && Math.hypot(corps.get("momie")!.x - c.x, corps.get("momie")!.y - c.y) < 115) {
        // tout le monde fuit la momie
        const m = corps.get("momie")!;
        c.but = { x: m.x < c.x ? z.d - Math.random() * 40 : z.g + Math.random() * 40, y: c.sol };
        c.dir = c.but.x < c.x ? -1 : 1; changer("fuite");
        if (t - (c.peur ?? 0) > 9000 && Math.random() < 0.6) { c.peur = t; dit(qui, auHasard(PEUR_MOMIE)); }
      } else if (c.etat === "sonne") {
        if (t > c.jusqu) { changer("repos"); c.jusqu = t + 2500; }
      } else if (c.etat === "marche" && c.but) {
        const dx = c.but.x - c.x, dy = c.but.y - c.y, d = Math.hypot(dx, dy);
        if (d < 3) { changer("repos"); c.jusqu = t + 4000 + Math.random() * 9000; }
        else { const v = 55 * dt; c.x += (dx / d) * Math.min(v, d); c.y += (dy / d) * Math.min(v, d); }
      } else if (qui === "balam" && balle.actif && (c.etat === "repos" || c.etat === "marche") && t > c.jusqu) {
        const sol = c.sol + HT - 12, bx = balle.x - L / 2, dx = bx - c.x, pres = Math.abs(dx) < 26 && balle.y > sol - 70;
        if (pres && t - balle.dernierCoup > 700) {
          // coup de hanche !
          balle.dernierCoup = t; balle.vx = (Math.random() < 0.5 ? -1 : 1) * (450 + Math.random() * 650); balle.vy = -(900 + Math.random() * 700);
          c.dir = balle.vx < 0 ? -1 : 1; changer("frappe"); c.jusqu = t + 380;
          if (Math.random() < 0.12) { c.jusqu = t + 6000; window.setTimeout(() => dit("balam", auHasard(FAITS_BALAM)), 400); }
        } else {
          c.dir = dx < 0 ? -1 : 1; if (c.etat !== "marche") changer("marche");
          c.x += Math.sign(dx) * Math.min(Math.abs(dx), 150 * dt); c.y += (c.sol - c.y) * Math.min(1, dt * 3);
        }
      } else if (c.etat === "frappe" as Etat) {
        if (t > c.jusqu) changer("repos");
      } else if (c.etat === "repos" && promenade && t > c.jusqu) {
        c.but = { x: z.g + Math.random() * (z.d - z.g), y: c.sol };
        c.dir = c.but.x < c.x ? -1 : 1; changer("marche");
      }
      if (c.y > c.sol && c.etat !== "tenu" && c.etat !== "vol") c.y = c.sol;
      montrer();
      raf = requestAnimationFrame(tic);
    };
    const bouscule = (e: Event) => { if ((e as CustomEvent).detail === qui) { c.etat = "vol"; setVue({ etat: "vol", dir: c.dir }); } };
    window.addEventListener("civ-bouscule", bouscule);
    const maj = () => setVue({ etat: c.etat, dir: c.dir });
    window.addEventListener("civ-etat", maj);
    montrer(); raf = requestAnimationFrame(tic);
    return () => { cancelAnimationFrame(raf); corps.delete(qui); window.removeEventListener("civ-bouscule", bouscule); window.removeEventListener("civ-etat", maj); };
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
    if (g.mode === "tenu") { const k = c(), z = zone(); k.x = Math.min(z.d, Math.max(z.g, g.ox + dx)); k.y = Math.min(z.b, Math.max(80, g.oy + dy)); }
  };
  const haut = () => {
    const g = geste.current; if (!g.bas) return; g.bas = false; clearTimeout(g.minuteur);
    const k = c(), tr = g.trace, a = tr[0], b = tr[tr.length - 1];
    const span = a && b ? Math.max(16, b.t - a.t) : 1000;
    const vx = a && b && performance.now() - b.t < 90 ? ((b.x - a.x) / span) * 1000 : 0;
    const vy = a && b && performance.now() - b.t < 90 ? ((b.y - a.y) / span) * 1000 : 0;
    if ((g.mode === "glisse" || g.mode === "tenu") && Math.hypot(vx, vy) > 450 && !interDe(qui).lancable) {
      k.sol = g.mode === "tenu" ? k.y : k.sol; k.etat = "repos"; setVue({ etat: "repos", dir: k.dir }); dit(qui, "Non non, on ne me lance pas !");
    } else if ((g.mode === "glisse" || g.mode === "tenu") && Math.hypot(vx, vy) > 450) {
      // lancé : il vole pour de vrai
      k.vx = Math.max(-1800, Math.min(1800, vx)); k.vy = Math.max(-1900, Math.min(900, vy)); k.etat = "vol"; k.dir = vx < 0 ? -1 : 1;
      setVue({ etat: "vol", dir: k.dir });
    } else if (g.mode === "tenu") {
      // posé du doigt : il reste là, et cette hauteur devient la ligne de sol où il se promène
      k.sol = k.y; k.etat = "repos"; k.jusqu = performance.now() + 8000; garderSol(qui, k.x, k.y);
      setVue({ etat: k.etat, dir: k.dir });
    } else if (g.mode === "attente") {
      // un toucher : le compagnon ouvre son menu ; un copain dit coucou
      k.etat = "repos"; k.jusqu = performance.now() + 5000; setVue({ etat: "repos", dir: k.dir }); ouvrirMenu(qui);
    }
    g.mode = "attente";
  };
  return (
    <div ref={el} className={`marcheur e-${vue.etat}`} role="button" aria-label={`${conteurDe(qui).nom}${principal ? " (compagnon)" : ""} : touche pour son menu, reste appuyé pour le déplacer, lance-le d'un coup de doigt`}
      onPointerDown={bas} onPointerMove={bouge} onPointerUp={haut} onPointerCancel={haut}>
      <div className="marcheur-sens" style={{ transform: `scaleX(${vue.dir})` }}>
        <Bonhomme qui={qui} taille={qui === "se" ? 52 : L} parle={parleur === qui} joie={vue.etat === "vol" || vue.etat === "tenu" || vue.etat === "fuite"} className={qui === "momie" ? "bras-tendus" : ""} />
      </div>
      {vue.etat === "sonne" && <div className="etoiles"><i /><i /><i /></div>}
      {blesse && <div className={"blessure " + blesse} />}
      {vue.etat === "defaite" && <div className="lambeaux" key={lambeaux}>{Array.from({ length: 7 }, (_, i) => <i key={i} style={{ ["--a" as string]: `${i * 52 - 150}deg` }} />)}</div>}
      {vue.etat === "scene" && <div className="point-scene">?</div>}
    </div>
  );
}

function Balle() {
  const el = useRef<HTMLDivElement>(null);
  const g = useRef<{ bas: boolean; trace: { t: number; x: number; y: number }[] }>({ bas: false, trace: [] });
  useEffect(() => {
    const z = zone(); balle.x = z.d / 2; balle.y = z.h; balle.vx = 200; balle.vy = 0; balle.actif = true;
    let raf = 0, avant = performance.now(), dernierSecoue = 0;
    const tic = (t: number) => {
      const dt = Math.min(0.05, (t - avant) / 1000); avant = t;
      const z = zone(), sol = (corps.get("balam")?.sol ?? z.b) + HT - 12, R = 11;
      if (!g.current.bas) {
        balle.vy += 2200 * dt; balle.x += balle.vx * dt; balle.y += balle.vy * dt;
        if (balle.x < R) { balle.x = R; balle.vx = Math.abs(balle.vx) * 0.8; }
        if (balle.x > window.innerWidth - R) { balle.x = window.innerWidth - R; balle.vx = -Math.abs(balle.vx) * 0.8; }
        if (balle.y < 70) { balle.y = 70; balle.vy = Math.abs(balle.vy) * 0.6; }
        if (balle.y > sol) { balle.y = sol; balle.vy = Math.abs(balle.vy) > 160 ? -Math.abs(balle.vy) * 0.72 : 0; balle.vx *= 0.92; }
        if (balle.y >= sol && Math.abs(balle.vx) < 20) balle.vx = 0;
        const v = Math.hypot(balle.vx, balle.vy);
        // la balle renverse les copains (pas Balam)
        corps.forEach((o, k) => {
          if (k === "balam" || o.etat === "vol" || o.etat === "tenu" || v < 380) return;
          if (Math.hypot(o.x + L / 2 - balle.x, o.y + HT / 2 - balle.y) < 36) {
            o.etat = "vol"; o.vx = balle.vx * 0.7; o.vy = -650; balle.vx *= -0.5; balle.vy *= 0.5;
            window.dispatchEvent(new CustomEvent("civ-bouscule", { detail: k }));
          }
        });
        if (v > 520 && t - dernierSecoue > 160) { dernierSecoue = t; secouer(balle.x, balle.y); }
      }
      if (el.current) { el.current.style.transform = `translate(${balle.x - R}px, ${balle.y - R}px) rotate(${balle.x * 3}deg)`; }
      raf = requestAnimationFrame(tic);
    };
    raf = requestAnimationFrame(tic);
    return () => { cancelAnimationFrame(raf); balle.actif = false; };
  }, []);
  // on peut aussi lancer la balle d'un coup de doigt
  const bas = (e: React.PointerEvent) => { try { (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); } catch { /* rien */ } g.current = { bas: true, trace: [{ t: performance.now(), x: e.clientX, y: e.clientY }] }; };
  const bouge = (e: React.PointerEvent) => { if (!g.current.bas) return; const now = performance.now(); g.current.trace.push({ t: now, x: e.clientX, y: e.clientY }); g.current.trace = g.current.trace.filter((p) => now - p.t < 110); balle.x = e.clientX; balle.y = e.clientY; balle.vx = 0; balle.vy = 0; };
  const haut = () => { const tr = g.current.trace, a = tr[0], b = tr[tr.length - 1]; g.current.bas = false; if (a && b && b.t > a.t) { balle.vx = ((b.x - a.x) / (b.t - a.t)) * 1000; balle.vy = ((b.y - a.y) / (b.t - a.t)) * 1000; } };
  return <div ref={el} className="balle" role="button" aria-label="La balle de Balam : lance-la d'un coup de doigt" onPointerDown={bas} onPointerMove={bouge} onPointerUp={haut} onPointerCancel={haut} />;
}

/** Le médecin de l'époque : il arrive en courant quand un copain tombe trop fort, le soigne, puis repart. */
function Medecin() {
  const el = useRef<HTMLDivElement>(null);
  const parleur = useParleur();
  const [visible, setVisible] = useState(false);
  const [soin, setSoin] = useState(false);
  const [dir, setDir] = useState<1 | -1>(1);
  useEffect(() => {
    let occupe = false;
    const blesse = (e: Event) => {
      if (occupe) return; occupe = true;
      const k = (e as CustomEvent).detail as string, z = zone();
      const p = { x: z.d + 70, y: corps.get(k)?.sol ?? z.b };
      setVisible(true); setSoin(false);
      const montrer = () => { if (el.current) { el.current.style.transform = `translate(${p.x}px, ${p.y}px)`; el.current.style.zIndex = "40"; } };
      let avant = performance.now(), phase: "va" | "soigne" | "part" = "va", fin = 0;
      const depart = performance.now() + 1300; let crie = false;
      const tic = (t: number) => {
        const dt = Math.min(0.05, (t - avant) / 1000); avant = t;
        const cible = corps.get(k);
        if (phase === "va" && t < depart) { montrer(); requestAnimationFrame(tic); return; }
        if (phase === "va" && !crie) { crie = true; parler("J'arrive ! Ne bouge pas !", undefined, "asu"); }
        if (phase === "va") {
          if (!cible) { phase = "part"; }
          else {
            const tx = cible.x + (cible.x > window.innerWidth / 2 ? -44 : 44), dx = tx - p.x, dy = cible.y - p.y, d = Math.hypot(dx, dy);
            setDir(dx < 0 ? -1 : 1);
            if (d < 6) { phase = "soigne"; fin = t + 3200; setSoin(true); cible.etat = "sonne"; cible.jusqu = t + 3400; window.setTimeout(() => parler(auHasard(SOINS), undefined, "asu"), 900); }
            else { const v = 230 * dt; p.x += (dx / d) * Math.min(v, d); p.y += (dy / d) * Math.min(v, d); }
          }
        } else if (phase === "soigne") {
          if (t > fin) { phase = "part"; setSoin(false); window.dispatchEvent(new CustomEvent("civ-soigne", { detail: k })); setDir(1); }
        } else {
          p.x += 200 * dt;
          if (p.x > window.innerWidth + 80) { setVisible(false); occupe = false; montrer(); return; }
        }
        montrer(); requestAnimationFrame(tic);
      };
      requestAnimationFrame(tic);
    };
    window.addEventListener("civ-blesse", blesse);
    return () => window.removeEventListener("civ-blesse", blesse);
  }, []);
  return (
    <div ref={el} className={"marcheur medecin" + (soin ? " e-soin" : " e-marche")} style={{ display: visible ? "block" : "none", pointerEvents: "none" }} aria-hidden="true">
      <div className="marcheur-sens" style={{ transform: `scaleX(${dir})` }}><Bonhomme qui="asu" taille={L} parle={parleur === "asu"} /></div>
    </div>
  );
}

/** La scène secrète : les deux personnages en grand, ils se parlent (bouche synchronisée), sans texte. */
function Scene({ h, fin }: { h: Histoire; fin: () => void }) {
  const parleur = useParleur();
  const [i, setI] = useState(-1);
  useEffect(() => { const t = window.setTimeout(() => setI(0), 700); return () => window.clearTimeout(t); }, []);
  useEffect(() => {
    if (i < 0) return;
    if (i >= h.lignes.length) { const t = window.setTimeout(fin, 1200); return () => window.clearTimeout(t); }
    const [qui, texte] = h.lignes[i];
    parler(texte, () => window.setTimeout(() => setI((k) => k + 1), 350), qui);
  }, [i]);
  return (
    <div className="scene-secrete" onClick={(e) => e.stopPropagation()}>
      <div className="scene-titre">Histoire secrète<b>{h.titre}</b></div>
      <div className="scene-duo">
        {[h.a, h.b].map((k, n) => <div key={k} className={"scene-perso" + (parleur === k ? " parle" : "")} style={{ transform: `scaleX(${n ? -1 : 1})` }}><Bonhomme qui={k} taille={k === "se" ? 110 : 150} parle={parleur === k} /></div>)}
      </div>
      <button className="puce scene-passer" onClick={() => { fin(); }}>Passer</button>
    </div>
  );
}
