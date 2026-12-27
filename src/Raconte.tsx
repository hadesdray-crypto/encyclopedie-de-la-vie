// Le mode « Raconte-moi » : le conteur choisi lit toute la page, morceau par morceau, en surlignant ce qu'il lit.
// Le mode reste allumé quand on change de page : il reprend la lecture sur la nouvelle page.
import { useEffect, useRef, useState, type RefObject } from "react";
import { auHasard, conteurDe } from "./lib/conteurs";
import { useReglages } from "./lib/reglages";
import { parler, taire, useParleur } from "./lib/voix";
import { Bonhomme } from "./perso/Bonhomme";
import { dire } from "./lib/dire";

type Morceau = { t: string; el?: HTMLElement; qui?: string };
const CUNEIFORME = /[\u{12000}-\u{1254F}]/gu;

function morceaux(zone: HTMLElement, titre: string, id: string, presenter: boolean): Morceau[] {
  const c = conteurDe(id);
  // [data-recit] : un bloc fermé (carte repliée…) qui donne lui-même le texte à raconter.
  const sel = ".page h2, .page h3, .page p, .page li, .page .analyse, .page .etage-titre, .page .fr-ph, .page [data-recit]";
  let els = [...zone.querySelectorAll<HTMLElement>(sel)].filter((e) => (e.dataset.recit || !e.closest("button, [data-recit]")) && !e.closest(".raconte, .bulle, .voile, nav, input, textarea") && e.offsetParent !== null);
  els = els.filter((e) => !els.some((o) => o !== e && o.contains(e)));
  const out: Morceau[] = [];
  // Épi présente le conteur qui arrive (la première fois qu'on lance le mode).
  if (presenter && id !== "se") out.push({ qui: "se", t: `Je te présente ${c.nom}, ${c.titre} ! Touche ${c.genre === "femme" ? "la" : "le"} quand tu veux lui parler. À toi, ${c.nom} !` });
  out.push({ t: `${auHasard(c.intros)} ${c.annonce.replace("{t}", titre.charAt(0).toLowerCase() + titre.slice(1))}` });
  let premierTitre = true;
  for (const el of els) {
    const t = (el.dataset.recit || el.innerText).replace(CUNEIFORME, "").replace(/[›‹↗▼▲·]/g, " ").replace(/\s+/g, " ").trim();
    if (!/[a-zà-ÿ]{2}/i.test(t)) continue;
    if (/^H[23]$/.test(el.tagName)) { if (!premierTitre && Math.random() < 0.6) out.push({ t: auHasard(c.relances) }); premierTitre = false; }
    out.push({ t, el });
  }
  out.push({ t: auHasard(c.fins) });
  return out;
}

export function Raconte({ zone, titre, arreter, reglerVoix, menuOuvert, presenter }: { zone: RefObject<HTMLElement | null>; titre: string; arreter: () => void; reglerVoix: () => void; menuOuvert: boolean; presenter: boolean }) {
  const r = useReglages();
  const id = r.conteur ?? "kubaba";
  const c = conteurDe(id);
  const [liste, setListe] = useState<Morceau[]>([]);
  const [i, setI] = useState(0);
  const [pause, setPause] = useState(false);
  const actuel = useRef<HTMLElement | null>(null);

  // On attend que la page soit affichée, puis on prépare la lecture.
  useEffect(() => {
    const t = setTimeout(() => { if (zone.current) { setListe(morceaux(zone.current, titre, id, presenter)); setI(0); setPause(false); } }, 450);
    return () => { clearTimeout(t); taire(); actuel.current?.classList.remove("lu-actuel"); };
  }, [titre]);
  // Pendant le menu « Voix », la lecture attend ; en revenant, elle reprend avec la nouvelle voix.
  const enPausePourMenu = useRef(false);
  useEffect(() => {
    if (menuOuvert) { if (!pause) { taire(); setPause(true); enPausePourMenu.current = true; } }
    else if (enPausePourMenu.current) { enPausePourMenu.current = false; setPause(false); }
  }, [menuOuvert]);

  useEffect(() => {
    if (!liste.length || pause) return;
    const m = liste[i];
    actuel.current?.classList.remove("lu-actuel");
    actuel.current = m?.el ?? null;
    if (m?.el) { m.el.classList.add("lu-actuel"); m.el.scrollIntoView({ block: "center", behavior: "smooth" }); }
    if (!m) { actuel.current = null; return; }
    parler(m.t, () => setI((k) => k + 1), m.qui ?? id);
  }, [liste, i, pause]);

  const fini = liste.length > 0 && i >= liste.length;
  const parleur = useParleur();
  const qui = liste[Math.min(i, liste.length - 1)]?.qui ?? id;
  const nomQui = qui === id ? c.nom : conteurDe(qui).nom;
  // Toucher le bonhomme : il s'arrête et t'écoute ; encore une fois, il reprend.
  const [reponse, setReponse] = useState(false);
  const toucher = () => {
    if (!pause && !fini) { taire(); setPause(true); setReponse(true); parler(auHasard(["Oui ? Je t'écoute.", "Une question ? Je m'arrête un instant.", "Ah, tu m'appelles ? Touche-moi encore et je continue."]), () => setReponse(false), id); }
    else if (fini) { setI(0); }
    else { setReponse(false); setPause(false); }
  };
  const aller = (k: number) => { taire(); setPause(false); setI(Math.max(0, Math.min(liste.length - 1, k))); };
  return (
    <div className="raconte pierre-fond" role="region" aria-label="Le conteur raconte">
      <div className="raconte-tete">
        <button className={"raconte-scene" + (qui === "se" ? " epi" : "")} key={qui} onClick={toucher} aria-label={`Toucher ${nomQui}`}>
          <Bonhomme qui={qui} taille={qui === "se" ? 70 : 92} parle={parleur === qui} joie={fini || reponse} />
        </button>
        <div className="raconte-texte"><b>{qui === "se" ? "Épi présente" : `${c.nom} raconte`}</b><span>{fini ? "C'est fini pour cette page." : (liste[i] ? dire(liste[i].t) : "…")}</span></div>
        <button className="raconte-voix pierre" aria-label="Régler la voix" onClick={reglerVoix}><img src="img/boutons/bouton-reglages.webp" alt="" /><span>Voix</span></button>
      </div>
      <div className="raconte-boutons">
        <button className="puce" onClick={() => aller(i - 1)} disabled={i <= 0}>‹ Avant</button>
        {fini ? <button className="puce actif" onClick={() => aller(0)}>Relire</button>
          : <button className="puce actif" onClick={() => { if (pause) setPause(false); else { taire(); setPause(true); } }}>{pause ? "Reprendre" : "Pause"}</button>}
        <button className="puce" onClick={() => aller(i + 1)} disabled={fini || i >= liste.length - 1}>Après ›</button>
        <button className="puce" onClick={() => { taire(); arreter(); }}>Arrêter</button>
      </div>
    </div>
  );
}
