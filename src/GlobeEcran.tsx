// Le globe des civilisations : la Terre en 3D, les sites archéologiques du monde, la barre du temps,
// et pour chaque site : sa fiche, l'époque (climat, mer, population), la vue du ciel et tout ce qui est libre sur Internet.
import { useEffect, useMemo, useState } from "react";
import { Globe, type PointGlobe } from "./Globe";
import { SITES_MONDE, climatDe, type SiteMonde } from "./data/sites-monde";
import { MONDE } from "./data/contenu";
import credits from "./credits-photos.json";
import { parler, taire } from "./lib/voix";

const CREDITS = credits as Record<string, { auteur: string; licence: string; legende: string }>;
const an = (a: number) => (a < 0 ? `${Math.abs(a).toLocaleString("fr-FR")} av. J.-C.` : `${a} apr. J.-C.`);
const REPERES = [-17000, -12000, -9500, -7000, -5000, -3200, -2500, -2100, -1800, -1200, -539];

export function GlobeEcran() {
  const [annee, setAnnee] = useState(-2500);
  const [tous, setTous] = useState(false);
  const [choisi, setChoisi] = useState<string | null>(null);
  const [vers, setVers] = useState<{ lon: number; lat: number; zoom: number; n: number } | null>(null);
  const [onglet, setOnglet] = useState<"site" | "epoque" | "ciel" | "web">("site");
  const actifs = (s: SiteMonde) => s.debut <= annee && s.fin >= annee;
  const points: PointGlobe[] = useMemo(() => SITES_MONDE.filter((s) => tous || actifs(s) || s.id === choisi).map((s) => ({ id: s.id, nom: s.nom, lat: s.lat, lon: s.lon, actif: actifs(s) })), [annee, tous, choisi]);
  const s = SITES_MONDE.find((x) => x.id === choisi) ?? null;
  const aller = (id: string) => {
    const x = SITES_MONDE.find((y) => y.id === id)!;
    setChoisi(id); setOnglet("site");
    setVers({ lon: x.lon, lat: x.lat, zoom: 6, n: Date.now() });
    document.querySelector(".zone")?.scrollTo({ top: 0, behavior: "smooth" });
  };
  useEffect(() => () => taire(), []);
  const c = climatDe(annee);
  const nbActifs = SITES_MONDE.filter(actifs).length;
  return (
    <div className="page globe-page">
      <Globe points={points} choisi={choisi} vers={vers} onChoisir={aller} />
      <div className="temps">
        <b>{an(annee)}</b> <span className="sous">· {nbActifs} site{nbActifs > 1 ? "s" : ""} actif{nbActifs > 1 ? "s" : ""}</span>
        <input type="range" min={-20000} max={-500} step={100} value={annee} onChange={(e) => setAnnee(Number(e.target.value))} aria-label="Année" />
        <div className="ligne-boutons petits">{REPERES.map((a) => <button key={a} className={"puce" + (Math.abs(annee - a) < 150 ? " actif" : "")} onClick={() => setAnnee(a)}>{a.toLocaleString("fr-FR")}</button>)}</div>
        <label className="coche"><input type="checkbox" checked={tous} onChange={(e) => setTous(e.target.checked)} /> Montrer aussi les sites d'autres époques (en gris)</label>
      </div>
      <div className="encart epoque-encart">
        <div className="etage-titre">La Terre vers {an(annee)}</div>
        <p>Climat : {c.climat}</p><p>Mer : {c.mer}</p><p>Monde : {c.monde}</p>
      </div>
      {!s && (
        <>
          <h3>Les sites de cette époque</h3>
          <div className="liste">{SITES_MONDE.filter(actifs).map((x) => <button key={x.id} className="item pierre" onClick={() => aller(x.id)}><b>{x.nom}</b><span>{x.pays} · {x.civ}</span></button>)}</div>
          {nbActifs === 0 && <p className="note">Aucun site de la liste à cette date : fais glisser la barre.</p>}
        </>
      )}
      {s && (
        <div className="fiche-globe pierre-fond">
          <div className="ligne-titre"><h2>{s.nom}</h2><button className="puce" onClick={() => { setChoisi(null); setVers({ lon: 30, lat: 25, zoom: 1, n: Date.now() }); }}>Fermer</button></div>
          <p className="sous">{s.pays} · {s.civ} · {an(s.debut)} → {an(s.fin)}{s.unesco ? " · patrimoine mondial UNESCO" : ""}</p>
          <div className="onglets onglets4">
            {([["site", "Le site"], ["epoque", "À l'époque"], ["ciel", "Vu du ciel"], ["web", "Sur Internet"]] as const).map(([o, l]) => <button key={o} className={"onglet" + (onglet === o ? " actif" : "")} onClick={() => setOnglet(o)}>{l}</button>)}
          </div>
          {onglet === "site" && <>
            {s.photo && CREDITS[s.photo] && <figure className="photo"><img src={`img/photos/${s.photo}.webp`} alt={CREDITS[s.photo].legende} /><figcaption>{CREDITS[s.photo].legende}<br /><small>Photo : {CREDITS[s.photo].auteur} — {CREDITS[s.photo].licence}</small></figcaption></figure>}
            <p className="gros">{s.texte}</p>
            {s.pop && <p>Habitants : {s.pop}</p>}
            <p className="note">Position : {s.lat.toFixed(3)}°, {s.lon.toFixed(3)}°</p>
            <button className="voix pierre" onClick={() => parler(`${s.nom}, ${s.pays}. ${s.texte} ${s.pop ? "Habitants : " + s.pop : ""}`)}><img className="ic" src="img/boutons/bouton-voix.webp" alt="" />Écouter</button>
          </>}
          {onglet === "epoque" && <Epoque s={s} />}
          {onglet === "ciel" && <Ciel s={s} />}
          {onglet === "web" && <Internet s={s} />}
        </div>
      )}
      <p className="source">Globe : contours des pays de l'appli, relief « Terrain Tiles » (avec Internet). Sites : coordonnées et dates publiées (UNESCO, fouilles). Populations et climats : estimations des chercheurs, en fourchettes.</p>
    </div>
  );
}

function Epoque({ s }: { s: SiteMonde }) {
  const milieu = Math.round((Math.max(s.debut, -20000) + s.fin) / 2);
  const c1 = climatDe(s.debut), c2 = climatDe(milieu);
  const ailleurs = MONDE.filter((m) => m.annee >= s.debut && m.annee <= s.fin);
  const voisins = SITES_MONDE.filter((x) => x.id !== s.id && x.debut <= s.fin && x.fin >= s.debut);
  return (
    <>
      <div className="etage-titre">Au début ({an(s.debut)})</div>
      <p>Climat : {c1.climat}</p><p>Mer : {c1.mer}</p><p>Monde : {c1.monde}</p>
      {c2 !== c1 && <><div className="etage-titre">Vers {an(milieu)}</div><p>Climat : {c2.climat}</p><p>Monde : {c2.monde}</p></>}
      {s.pop && <p>Habitants Ici : {s.pop}</p>}
      {ailleurs.length > 0 && <><div className="etage-titre">Pendant ce temps dans le monde</div><ul>{ailleurs.map((a) => <li key={a.lieu + a.annee}><b>{a.lieu}</b> ({an(a.annee)}) : {a.quoi}</li>)}</ul></>}
      {voisins.length > 0 && <><div className="etage-titre">Autres sites vivants à la même époque</div><p>{voisins.map((v) => v.nom).join(", ")}</p></>}
    </>
  );
}

// Vue du ciel : image satellite autour du site (Esri World Imagery), avec Internet. Trois niveaux de zoom.
const R = 6378137;
const mx = (lo: number) => (lo * Math.PI * R) / 180;
const my = (la: number) => R * Math.log(Math.tan(Math.PI / 4 + (la * Math.PI) / 360));
function Ciel({ s }: { s: SiteMonde }) {
  const [taille, setTaille] = useState(2500);
  const [rate, setRate] = useState(false);
  const cx = mx(s.lon), cy = my(s.lat), w = taille, h = taille * 0.75;
  const url = `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?bbox=${cx - w / 2},${cy - h / 2},${cx + w / 2},${cy + h / 2}&bboxSR=3857&imageSR=3857&size=800,600&format=jpg&f=image`;
  useEffect(() => setRate(false), [taille, s.id]);
  return (
    <>
      <div className="ligne-boutons">{[[800, "Très près"], [2500, "Le site"], [12000, "Les environs"], [60000, "La région"]].map(([t, l]) => <button key={t} className={"puce grande-puce" + (taille === t ? " actif" : "")} onClick={() => setTaille(t as number)}>{l}</button>)}</div>
      {!rate ? <div className="ciel"><img src={url} alt={`${s.nom} vu par satellite`} onError={() => setRate(true)} /><span className="mire" /></div>
        : <p className="note">Pas d'image : il faut Internet pour la vue satellite.</p>}
      <p className="source">Images satellite : Esri, Maxar, Earthstar Geographics (World Imagery), chargées avec Internet. Largeur de l'image : {taille >= 1000 ? `${(taille / 1000).toLocaleString("fr-FR")} km` : `${taille} m`}.</p>
    </>
  );
}

// Sur Internet : le résumé Wikipédia en français (texte libre, CC BY-SA) avec son image, et des liens vers tout ce qui est libre.
function Internet({ s }: { s: SiteMonde }) {
  const [res, setRes] = useState<{ extract?: string; thumbnail?: { source: string }; content_urls?: { mobile?: { page?: string } } } | null | "erreur">(null);
  useEffect(() => {
    setRes(null);
    fetch(`https://fr.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(s.wiki)}`).then((r) => (r.ok ? r.json() : Promise.reject())).then(setRes, () => setRes("erreur"));
  }, [s.id]);
  const ouvrir = (u: string) => window.open(u, "_blank");
  const nomCommons = encodeURIComponent(s.nom.replace(/\s*\(.*\)/, ""));
  return (
    <>
      {res === null && <p className="note">Chargement du résumé…</p>}
      {res === "erreur" && <p className="note">Résumé indisponible (il faut Internet).</p>}
      {res && res !== "erreur" && (
        <div className="wiki">
          {res.thumbnail && <img src={res.thumbnail.source} alt="" />}
          <p>{res.extract}</p>
          <p className="source">Texte : Wikipédia en français, licence CC BY-SA.</p>
        </div>
      )}
      <div className="liste">
        <button className="item pierre" onClick={() => ouvrir(`https://fr.m.wikipedia.org/wiki/${encodeURIComponent(s.wiki)}`)}><b>Article Wikipédia complet ↗</b></button>
        <button className="item pierre" onClick={() => ouvrir(`https://commons.wikimedia.org/w/index.php?search=${nomCommons}&title=Special:MediaSearch&type=image`)}><b>Toutes les photos libres (Wikimedia Commons) ↗</b></button>
        <button className="item pierre" onClick={() => ouvrir(`https://sketchfab.com/search?q=${nomCommons}&type=models`)}><b>Modèles 3D du site (Sketchfab) ↗</b></button>
        <button className="item pierre" onClick={() => ouvrir(`https://www.google.com/maps/@${s.lat},${s.lon},800m/data=!3m1!1e3`)}><b>Carte satellite interactive ↗</b></button>
        {s.unesco && <button className="item pierre" onClick={() => ouvrir(`https://whc.unesco.org/fr/list/?search=${nomCommons}`)}><b>Fiche UNESCO ↗</b></button>}
      </div>
    </>
  );
}
