// Le cadran de la voix d'un conteur : deux molettes (sans connexion / avec connexion) où la voix s'entend
// dès qu'on fait défiler, graves ↔ aigus et vitesse dans le même cadran, puis « Garder cette voix ».
import { useEffect, useRef, useState } from "react";
import { conteurDe } from "./lib/conteurs";
import { catalogue, choixDe, garderChoix, parler, type VoixTel } from "./lib/voix";

function Molette({ titre, liste, valeur, choisir }: { titre: string; liste: VoixTel[]; valeur?: string; choisir: (cle: string) => void }) {
  const boite = useRef<HTMLDivElement>(null);
  const minuterie = useRef<number | undefined>(undefined);
  useEffect(() => {
    const k = liste.findIndex((v) => v.cle === valeur);
    const el = boite.current?.children[Math.max(0, k)] as HTMLElement | undefined;
    if (el && boite.current) boite.current.scrollLeft = el.offsetLeft - (boite.current.clientWidth - el.clientWidth) / 2;
  }, [liste.length]);
  const defile = () => {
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
  // Les voix du bon genre d'abord (femme pour Kubaba, homme pour Lu-Nanna et Še).
  const g = c.genre === "femme" ? "femme" : "homme";
  const tri = (l: VoixTel[]) => [...l.filter((v) => v.genre === g), ...l.filter((v) => v.genre !== g)];
  const ecouter = (cle: string | undefined, h = hauteur, v = vitesse) => { setGarde(false); parler(c.essai, undefined, id, { cle, hauteur: h, vitesse: v }); };
  const sansCo = tri(cat.filter((v) => !v.reseau));
  const avecCo = tri(cat.filter((v) => v.reseau));
  return (
    <div className="cadran pierre-fond">
      <Molette titre="Voix sans connexion" liste={sansCo} valeur={local} choisir={(k) => { setLocal(k); ecouter(k); }} />
      <Molette titre="Voix avec connexion (plus naturelles)" liste={avecCo} valeur={reseau} choisir={(k) => { setReseau(k); ecouter(k); }} />
      <label className="curseur">Graves ↔ Aigus<input type="range" min={0.5} max={1.8} step={0.05} value={hauteur} onChange={(e) => setHauteur(Number(e.target.value))} onPointerUp={() => ecouter(reseau && navigator.onLine ? reseau : local)} /></label>
      <label className="curseur">Lent ↔ Rapide<input type="range" min={0.5} max={1.6} step={0.05} value={vitesse} onChange={(e) => setVitesse(Number(e.target.value))} onPointerUp={() => ecouter(reseau && navigator.onLine ? reseau : local)} /></label>
      <div className="ligne-boutons">
        <button className="pierre bouton-garder" onClick={() => { garderChoix(id, { local, reseau, hauteur, vitesse }); setGarde(true); parler(c.essai, undefined, id); }}>{garde ? "Voix gardée" : "Garder cette voix"}</button>
        <button className="puce" onClick={() => { setLocal(undefined); setReseau(undefined); setHauteur(c.hauteur); setVitesse(c.vitesse); garderChoix(id, { local: undefined, reseau: undefined, hauteur: c.hauteur, vitesse: c.vitesse }); ecouter(undefined, c.hauteur, c.vitesse); }}>Voix d'origine</button>
      </div>
      <p className="note">Fais défiler une molette : la voix s'entend tout de suite. Avec Internet, la voix « avec connexion » est utilisée ; sans Internet, celle « sans connexion ».</p>
    </div>
  );
}
