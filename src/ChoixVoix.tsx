// Le cadran de la voix d'un conteur : deux molettes (sans connexion / avec connexion) où la voix s'entend
// dès qu'on fait défiler, graves ↔ aigus et vitesse dans le même cadran, puis « Garder cette voix ».
import { useEffect, useRef, useState } from "react";

const virgule = (n: number) => n.toFixed(2).replace(/0$/, "").replace(".", ",");
/** Un réglage précis : valeur affichée, boutons − et +, curseur, et valeurs toutes prêtes. */
function Reglage({ titre, valeur, min, max, presets, changer }: { titre: string; valeur: number; min: number; max: number; presets: number[]; changer: (v: number) => void }) {
  const fixe = (v: number) => changer(Math.round(Math.min(max, Math.max(min, v)) * 100) / 100);
  return (
    <div className="reglage">
      <div className="reglage-tete"><b>{titre}</b><span className="reglage-valeur">{virgule(valeur)}</span></div>
      <div className="reglage-ligne">
        <button className="puce reglage-pm" aria-label={titre + " moins"} onClick={() => fixe(valeur - 0.05)}>−</button>
        <input type="range" min={min} max={max} step={0.05} value={valeur} onChange={(e) => fixe(Number(e.target.value))} />
        <button className="puce reglage-pm" aria-label={titre + " plus"} onClick={() => fixe(valeur + 0.05)}>+</button>
      </div>
      <div className="reglage-presets">{presets.map((p) => <button key={p} className={"puce" + (Math.abs(p - valeur) < 0.001 ? " actif" : "")} onClick={() => fixe(p)}>{virgule(p)}</button>)}</div>
    </div>
  );
}
import { conteurDe } from "./lib/conteurs";
import { catalogue, choixDe, garderChoix, parler, type VoixTel } from "./lib/voix";

function Molette({ titre, liste, valeur, choisir }: { titre: string; liste: VoixTel[]; valeur?: string; choisir: (cle: string) => void }) {
  const boite = useRef<HTMLDivElement>(null);
  const minuterie = useRef<number | undefined>(undefined);
  const calme = useRef(0); // défilement fait par l'appli (placement de départ) : on ne joue pas la voix
  useEffect(() => {
    const k = liste.findIndex((v) => v.cle === valeur);
    const el = boite.current?.children[Math.max(0, k)] as HTMLElement | undefined;
    if (el && boite.current) { calme.current = Date.now(); boite.current.scrollLeft = el.offsetLeft - (boite.current.clientWidth - el.clientWidth) / 2; }
  }, [liste.length]);
  const defile = () => {
    if (Date.now() - calme.current < 700) return;
    clearTimeout(minuterie.current);
    minuterie.current = window.setTimeout(() => {
      const b = boite.current; if (!b) return;
      const milieu = b.scrollLeft + b.clientWidth / 2;
      let best = 0, d = 1e9;
      [...b.children].forEach((e, k) => { const h = e as HTMLElement; const x = Math.abs(h.offsetLeft + h.clientWidth / 2 - milieu); if (x < d) { d = x; best = k; } });
      if (liste[best] && liste[best].cle !== valeur) choisir(liste[best].cle);
    }, 280);
  };
  return (
    <div className="molette-bloc">
      <div className="etage-titre">{titre}</div>
      {liste.length === 0 ? <p className="note">Aucune voix de ce type sur ce téléphone.</p> : (
        <div className="molette" ref={boite} onScroll={defile}>
          {liste.map((v) => (
            <button key={v.cle} className={"molette-voix pierre" + (v.cle === valeur ? " choisie" : "")} onClick={() => choisir(v.cle)}>
              <b>{v.titre}</b><small>{v.reseau ? "Avec Internet" : "Sans Internet"}</small>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function CadranVoix({ id }: { id: string }) {
  const c = conteurDe(id);
  const depart = choixDe(id);
  const [cat, setCat] = useState<VoixTel[]>([]);
  const [local, setLocal] = useState(depart.local);
  const [reseau, setReseau] = useState(depart.reseau);
  const [hauteur, setHauteur] = useState(depart.hauteur ?? c.hauteur);
  const [vitesse, setVitesse] = useState(depart.vitesse ?? c.vitesse);
  const [garde, setGarde] = useState(false);
  useEffect(() => { catalogue().then(setCat); }, []);
  useEffect(() => { const d = choixDe(id); setLocal(d.local); setReseau(d.reseau); setHauteur(d.hauteur ?? c.hauteur); setVitesse(d.vitesse ?? c.vitesse); setGarde(false); }, [id]);
  // Les voix du bon genre d'abord (femme pour Kubaba, homme pour Lu-Nanna et Épi).
  const g = c.genre === "femme" ? "femme" : "homme";
  const tri = (l: VoixTel[]) => [...l.filter((v) => v.genre === g), ...l.filter((v) => v.genre !== g)];
  const actuelle = () => (reseau && navigator.onLine ? reseau : local);
  const ecouter = (cle: string | undefined, h = hauteur, v = vitesse) => { setGarde(false); parler(c.essai, undefined, id, { cle: cle ?? actuelle(), hauteur: h, vitesse: v }); };
  const plusTard = useRef<number | undefined>(undefined);
  const ecouterPlusTard = (cle: string | undefined, h: number, v: number) => { clearTimeout(plusTard.current); plusTard.current = window.setTimeout(() => ecouter(cle, h, v), 450); };
  // Comparer : chaque voix du téléphone dit une phrase, l'une après l'autre ; on s'arrête sur celle qu'on préfère.
  const [tour, setTour] = useState("");
  const enTour = useRef(false);
  const arreterTour = () => { enTour.current = false; setTour(""); parler("", undefined, id); };
  const ecouterTout = () => {
    const toutes = [...sansCo, ...avecCo]; enTour.current = true;
    const suivant = (k: number) => {
      if (!enTour.current || k >= toutes.length) { enTour.current = false; setTour(""); return; }
      const v = toutes[k];
      if (v.reseau) setReseau(v.cle); else setLocal(v.cle);
      setTour(v.titre); setGarde(false);
      parler(`${v.titre}. ${c.essai.split(". ")[0]}.`, () => setTimeout(() => suivant(k + 1), 350), id, { cle: v.cle, hauteur, vitesse });
    };
    suivant(0);
  };
  const sansCo = tri(cat.filter((v) => !v.reseau));
  const avecCo = tri(cat.filter((v) => v.reseau));
  return (
    <div className="cadran pierre-fond">
      <Molette key={id + "-l"} titre="Voix sans connexion" liste={sansCo} valeur={local ?? sansCo[0]?.cle} choisir={(k) => { setLocal(k); ecouter(k); }} />
      <Molette key={id + "-r"} titre="Voix avec connexion (plus naturelles)" liste={avecCo} valeur={reseau} choisir={(k) => { setReseau(k); ecouter(k); }} />
      <Reglage titre="Vitesse" valeur={vitesse} min={0.3} max={3} presets={[0.8, 1, 1.1, 1.2, 1.25, 1.3, 1.5, 2]} changer={(v) => { setVitesse(v); ecouterPlusTard(undefined, hauteur, v); }} />
      <Reglage titre="Hauteur (graves ↔ aigus)" valeur={hauteur} min={0.3} max={2} presets={[0.6, 0.75, 0.9, 1, 1.1, 1.25, 1.5]} changer={(v) => { setHauteur(v); ecouterPlusTard(undefined, v, vitesse); }} />
      <div className="ligne-boutons">
        <button className="pierre" onClick={() => (tour ? arreterTour() : ecouterTout())}>{tour ? `Arrêter (${tour})` : "Écouter toutes les voix à la suite"}</button>
      </div>
      <div className="ligne-boutons">
        <button className="pierre bouton-garder" onClick={() => { garderChoix(id, { local, reseau, hauteur, vitesse }); setGarde(true); parler(c.essai, undefined, id); }}>{garde ? "Voix gardée" : "Garder cette voix"}</button>
        <button className="puce" onClick={() => { setLocal(undefined); setReseau(undefined); setHauteur(c.hauteur); setVitesse(c.vitesse); garderChoix(id, { local: undefined, reseau: undefined, hauteur: c.hauteur, vitesse: c.vitesse }); ecouter(undefined, c.hauteur, c.vitesse); }}>Voix d'origine</button>
      </div>
      <p className="note">Fais défiler une molette : la voix s'entend tout de suite. Avec Internet, la voix « avec connexion » sert ; sans Internet, celle « sans connexion ». Pense à toucher « Garder cette voix ».</p>
      <p className="note">Plus de voix : dans les Paramètres du téléphone, Gestion globale, puis Synthèse vocale. Touche la roue à côté du moteur Google, puis « Installer les données vocales » et Français. Les nouvelles voix apparaissent ici après avoir rouvert l'appli.</p>
    </div>
  );
}
