// L'atelier des conteurs (repris du vestiaire de Footdex) : on choisit le conteur, on l'habille à la mode
// d'une époque, on change son visage, sa tenue, ses objets, son nom et sa voix. Le miroir le montre en direct.
import { useEffect, useState } from "react";
import { conteurDe, creerPerso, crees, modifierPerso, supprimerPerso, tousConteurs } from "../lib/conteurs";
import { changer, useReglages } from "../lib/reglages";
import { parler, taire, useParleur } from "../lib/voix";
import { CadranVoix } from "../ChoixVoix";
import { Bonhomme } from "./Bonhomme";
import { ACCESSOIRES, COIFFURES, CORPS, COULEURS_CHEVEUX, MODES, PEAUX, TENUES, type Look } from "./figure";
import { garderLook, lookDe, LOOKS_DEPART } from "./looks";

type Onglet = "epoque" | "visage" | "tenue" | "objets" | "voix";
const ONGLETS: { id: Onglet; nom: string }[] = [{ id: "epoque", nom: "Époque" }, { id: "visage", nom: "Visage" }, { id: "tenue", nom: "Tenue" }, { id: "objets", nom: "Objets" }, { id: "voix", nom: "Voix" }];
const NOMS_EPOQUES: Record<string, string> = { natoufiens: "Natoufiens", gobekli: "Göbekli Tepe", catal: "Çatal Höyük", obeid: "Obeid", uruk: "Uruk", djemdet: "Djemdet Nasr", cites: "Sumer", akkad: "Akkad", ur3: "Ur", babylone: "Babylone", egypte: "Égypte", indus: "Indus", olmeques: "Olmèques" };

export function AtelierConteurs() {
  const r = useReglages();
  const [qui, setQui] = useState<string>(r.conteur && r.conteur !== "se" ? r.conteur : "kubaba");
  const [look, setLook] = useState<Look>(lookDe(qui));
  const [onglet, setOnglet] = useState<Onglet>("epoque");
  const [garde, setGarde] = useState(true);
  const [, setVersion] = useState(0);
  const rafraichir = () => setVersion((v) => v + 1);
  const cree = crees().find((x) => x.id === qui);
  const [nom, setNom] = useState(cree?.nom ?? "");
  useEffect(() => { setNom(crees().find((x) => x.id === qui)?.nom ?? ""); }, [qui]);
  const nouveau = () => { const id = creerPerso("Nouveau conteur", "homme"); garderLook(id, MODES[6].homme); setQui(id); setOnglet("epoque"); rafraichir(); };
  const parleur = useParleur();
  const c = conteurDe(qui);
  useEffect(() => { setLook(lookDe(qui)); setGarde(true); }, [qui]);
  useEffect(() => () => taire(), []);
  const modif = (p: Partial<Look>) => { setLook((l) => ({ ...l, ...p })); setGarde(false); };
  const basculer = (id: string) => modif({ acc: look.acc.includes(id) ? look.acc.filter((x) => x !== id) : [...look.acc, id] });
  const genre = c.genre === "femme" ? "femme" : "homme";
  const essayer = () => parler(c.essai, undefined, qui);
  const choix = <T,>(liste: T[], val: number, cle: keyof Look, nomDe: (x: T, i: number) => string, couleur?: (x: T) => string) => (
    <div className="atelier-choix">{liste.map((x, i) => (
      <button key={i} className={"puce" + (val === i ? " actif" : "")} onClick={() => modif({ [cle]: i } as Partial<Look>)}>
        {couleur && <span className="pastille" style={{ background: couleur(x) }} />}{nomDe(x, i)}
      </button>))}</div>
  );
  return (
    <div className="page atelier">
      <p className="note">Choisis un conteur, habille-le à la mode d'une époque, puis garde-le. Il apparaît quand tu touches « Raconte-moi ».</p>
      <div className="atelier-qui">
        {tousConteurs().filter((x) => x.id !== "se").map((x) => (
          <button key={x.id} className={"conteur-carte pierre" + (qui === x.id ? " choisi" : "")} style={{ borderColor: x.couleur }} onClick={() => { setQui(x.id); }}>
            <span className="raconte-portrait" style={{ borderColor: x.couleur }}><Bonhomme qui={x.id} taille={56} buste /></span><b>{x.nom}</b>
          </button>
        ))}
        <button className="conteur-carte pierre nouveau-perso" onClick={nouveau}><span className="raconte-portrait">+</span><b>Nouveau personnage</b></button>
      </div>
      <div className="atelier-miroir pierre-fond">
        <button className="atelier-perso" onClick={essayer} aria-label={`Faire parler ${c.nom}`}><Bonhomme qui={qui} look={look} taille={150} parle={parleur === qui} /></button>
        <div className="atelier-infos">
          <b>{c.nom}</b><small>{c.titre}</small>
          {cree && <>
            <input className="champ-saisie" value={nom} maxLength={24} placeholder="Son nom" onChange={(e) => { setNom(e.target.value); modifierPerso(qui, { nom: e.target.value }); rafraichir(); }} aria-label="Nom du personnage" />
            <div className="atelier-choix">{(["homme", "femme"] as const).map((g) => <button key={g} className={"puce" + (cree.genre === g ? " actif" : "")} onClick={() => { modifierPerso(qui, { genre: g }); rafraichir(); }}>{g === "homme" ? "Un homme" : "Une femme"}</button>)}</div>
          </>}
          <button className="puce" onClick={essayer}>Le faire parler</button>
        </div>
      </div>
      <div className="onglets-atelier">{ONGLETS.map((o) => <button key={o.id} className={"puce" + (onglet === o.id ? " actif" : "")} onClick={() => setOnglet(o.id)}>{o.nom}</button>)}</div>
      {onglet === "epoque" && <>
        <p className="note">Un toucher et ton conteur est habillé comme à cette époque (d'après les statues, les bas-reliefs et les peintures).</p>
        <div className="atelier-modes">{MODES.map((m) => (
          <button key={m.nom} className="mode-carte pierre" onClick={() => { modif(m[genre]); }}>
            <Bonhomme qui={qui + "-apercu"} look={m[genre]} taille={64} buste /><span>{m.nom}</span>
          </button>))}</div>
      </>}
      {onglet === "visage" && <>
        <div className="etage-titre">Silhouette</div>{choix(CORPS, look.corps, "corps", (x) => x.nom)}
        <div className="etage-titre">Peau</div>{choix(PEAUX, look.peau, "peau", (_, i) => `Teinte ${i + 1}`, (x) => x)}
        <div className="etage-titre">Coiffure</div>{choix(COIFFURES, look.coiffure, "coiffure", (x) => x.nom)}
        <div className="etage-titre">Couleur des cheveux</div>{choix(COULEURS_CHEVEUX, look.cheveux, "cheveux", (_, i) => ["Noir", "Brun foncé", "Brun", "Roux", "Gris"][i], (x) => x)}
      </>}
      {onglet === "tenue" && Object.keys(NOMS_EPOQUES).map((ep) => (
        <div key={ep}><div className="etage-titre">{NOMS_EPOQUES[ep]}</div>
          <div className="atelier-choix">{TENUES.map((t, i) => t.epoque === ep && (
            <button key={i} className={"puce" + (look.tenue === i ? " actif" : "")} onClick={() => modif({ tenue: i })}><span className="pastille" style={{ background: t.c1, borderColor: t.c2 }} />{t.nom}</button>))}</div>
        </div>))}
      {onglet === "objets" && <div className="atelier-choix">{ACCESSOIRES.map((x) => <button key={x.id} className={"puce" + (look.acc.includes(x.id) ? " actif" : "")} onClick={() => basculer(x.id)}>{x.nom}</button>)}</div>}
      {onglet === "voix" && <CadranVoix id={qui} />}
      <div className="atelier-pied">
        {cree ? <button className="pierre" onClick={() => { if (confirm(`Supprimer ${cree.nom} ?`)) { supprimerPerso(qui); if (r.conteur === qui) changer({ conteur: "kubaba" }); setQui("kubaba"); rafraichir(); } }}>Supprimer</button>
          : <button className="pierre" onClick={() => { setLook(LOOKS_DEPART[qui]); setGarde(false); }}>Tenue d'origine</button>}
        <button className="pierre bouton-garder" style={{ background: "#1F4E9C", color: "#F4EAD5" }} onClick={() => { garderLook(qui, look); changer({ conteur: qui }); setGarde(true); parler(`Merci ! Me voilà prêt${c.genre === "femme" ? "e" : ""} à raconter.`, undefined, qui); }}>{garde ? "Gardé" : `Garder ${c.nom}`}</button>
      </div>
    </div>
  );
}
