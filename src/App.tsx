import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Entree } from "./Entree";
import { TabletteArgile } from "./Argile";
import { Apprendre } from "./Apprendre";
import { Bibliotheque, TabletteBiblio } from "./Bibliotheque";
import { Traducteur } from "./Traducteur";
import { GlobeEcran } from "./GlobeEcran";
import { Religions } from "./Religions";
import { Raconte } from "./Raconte";
import { CadranVoix } from "./ChoixVoix";
import { CONTEURS, conteurDe, tousConteurs } from "./lib/conteurs";
import { Bonhomme } from "./perso/Bonhomme";
import { AtelierConteurs } from "./perso/Atelier";
import { Compagnons, Scene, lignes } from "./perso/Compagnons";
import { changerInter, useInter, type Caractere } from "./perso/inter";
import { DUREE_ACTIVATION, HISTOIRES } from "./perso/histoires";
import { AIDE, ANALYSES, ARBRE, AVENTURE, EPOQUES, LIGNES, MONDE, PERIODES_MONDE, POURQUOI, QUESTIONS, SITES, SOURCES, TABLETTES, VOISINS, type Question } from "./data/contenu";
import credits from "./credits-photos.json";
import { changer, reglages, useReglages } from "./lib/reglages";
import { parler, taire } from "./lib/voix";
import { son } from "./lib/sons";
import { EST_APK, VERSION, fermer, lancer, redemarrer, useMaj, verifier } from "./lib/maj";
import { appeler, ecouter, moduleDisponible } from "./lib/natif";

type Ecran = { e: string; p?: string };
const CREDITS = credits as Record<string, { auteur: string; licence: string; legende: string; page: string; fichier: string }>;
const B = (n: string) => `img/boutons/${n}.webp`;
const an = (a: number) => (a < 0 ? `${Math.abs(a).toLocaleString("fr-FR")} av. J.-C.` : `${a} apr. J.-C.`);
const FONDS = [
  { id: "fond-ur", nom: "Ziggourat d'Ur" }, { id: "fond-euphrate", nom: "L'Euphrate" }, { id: "fond-uruk", nom: "Uruk" },
  { id: "fond-babel", nom: "Babel" }, { id: "fond-gizeh", nom: "Gizeh" }, { id: "fond-pierre", nom: "Pierre gravée" },
];
const TITRES: Record<string, string> = {
  carte: "Le globe", religions: "Les religions", atelier: "L'atelier des conteurs", carte2d: "La carte du Proche-Orient", frise: "La frise du temps", tablettes: "Les tablettes", monde: "Pendant ce temps dans le monde", pourquoi: "Bière ou pain ?",
  jouer: "Jouer", bibliotheque: "La bibliothèque", traducteur: "Le traducteur", btab: "Tablette", apprendre: "Apprendre le sumérien", cartes: "Mes cartes", arbre: "L'arbre des civilisations", aventure: "Aventure", reglages: "Réglages", sources: "Sources et licences", recherche: "Chercher",
};

// --- petits morceaux réutilisés ---
function Photo({ id, grande }: { id: string; grande?: boolean }) {
  const c = CREDITS[id];
  if (!c) return null;
  return (
    <figure className={grande ? "photo grande" : "photo"}>
      <img src={`img/photos/${id}.webp`} alt={c.legende} loading="lazy" />
      <figcaption>{c.legende}<br /><small>Photo : {c.auteur} — {c.licence}</small></figcaption>
    </figure>
  );
}
function Pierre({ children, onClick, couleur, className = "" }: { children: ReactNode; onClick?: () => void; couleur?: string; className?: string }) {
  return <button className={"pierre " + className} style={couleur ? { background: couleur } : undefined} onClick={onClick}>{children}</button>;
}

// --- Épi, l'épi d'orge guide ---
function Se({ taille = 58 }: { taille?: number }) {
  // Épi d'orge : l'orge donnait à la fois le pain et la bière à Sumer.
  return (
    <svg viewBox="0 0 60 60" width={taille} height={taille} aria-hidden="true">
      <g stroke="#B88A3A" strokeWidth="1.3" strokeLinecap="round" fill="none">
        <path d="M22 12 L12 0" /><path d="M27 9 L24 0" /><path d="M33 9 L36 0" /><path d="M38 12 L48 0" /><path d="M21 20 L7 9" /><path d="M39 20 L53 9" />
      </g>
      <path d="M30 50 C 30 54, 29 57, 28 60" stroke="#8C9A3A" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <path d="M29.5 54 C 36 52, 40 55, 42 59 C 37 58, 33 57, 29.5 54 Z" fill="#9DAA45" />
      <ellipse cx="24" cy="14" rx="6.5" ry="4.6" transform="rotate(-38 24 14)" fill="#E8BC62" stroke="#9A6B25" strokeWidth="1.4" /><ellipse cx="36" cy="14" rx="6.5" ry="4.6" transform="rotate(38 36 14)" fill="#E8BC62" stroke="#9A6B25" strokeWidth="1.4" /><ellipse cx="24" cy="22" rx="6.5" ry="4.6" transform="rotate(-38 24 22)" fill="#E8BC62" stroke="#9A6B25" strokeWidth="1.4" /><ellipse cx="36" cy="22" rx="6.5" ry="4.6" transform="rotate(38 36 22)" fill="#E8BC62" stroke="#9A6B25" strokeWidth="1.4" /><ellipse cx="24" cy="30" rx="6.5" ry="4.6" transform="rotate(-38 24 30)" fill="#E8BC62" stroke="#9A6B25" strokeWidth="1.4" /><ellipse cx="36" cy="30" rx="6.5" ry="4.6" transform="rotate(38 36 30)" fill="#E8BC62" stroke="#9A6B25" strokeWidth="1.4" /><ellipse cx="24" cy="38" rx="6.5" ry="4.6" transform="rotate(-38 24 38)" fill="#E8BC62" stroke="#9A6B25" strokeWidth="1.4" /><ellipse cx="36" cy="38" rx="6.5" ry="4.6" transform="rotate(38 36 38)" fill="#E8BC62" stroke="#9A6B25" strokeWidth="1.4" /><ellipse cx="24" cy="46" rx="6.5" ry="4.6" transform="rotate(-38 24 46)" fill="#E8BC62" stroke="#9A6B25" strokeWidth="1.4" /><ellipse cx="36" cy="46" rx="6.5" ry="4.6" transform="rotate(38 36 46)" fill="#E8BC62" stroke="#9A6B25" strokeWidth="1.4" />
      <ellipse cx="30" cy="30" rx="9.5" ry="15" fill="#F0CB78" stroke="#9A6B25" strokeWidth="1.4" />
      <circle cx="26.3" cy="27.5" r="2.4" fill="#3B2616" /><circle cx="33.7" cy="27.5" r="2.4" fill="#3B2616" />
      <circle cx="27" cy="26.8" r=".8" fill="#fff" /><circle cx="34.4" cy="26.8" r=".8" fill="#fff" />
      <path d="M26 33.5 Q30 37.5 34 33.5" stroke="#3B2616" strokeWidth="1.9" fill="none" strokeLinecap="round" />
      <circle cx="23.5" cy="32" r="1.9" fill="#E58C6A" opacity=".6" /><circle cx="36.5" cy="32" r="1.9" fill="#E58C6A" opacity=".6" />
    </svg>
  );
}

export function App() {
  const r = useReglages();
  const [entree, setEntree] = useState(r.entree || !r.entreeVue);
  const [pile, setPile] = useState<Ecran[]>([{ e: "accueil" }]);
  const [bulle, setBulle] = useState(false);
  const [quitter, setQuitter] = useState(false);
  const [raconte, setRaconte] = useState(false);
  const presente = useRef(false);
  const [signaler, setSignaler] = useState(false);
  const [menuVoix, setMenuVoix] = useState(false);
  const [menuPerso, setMenuPerso] = useState<string | null>(null);
  const ecran = pile[pile.length - 1];
  const zone = useRef<HTMLDivElement>(null);

  const aller = (e: string, p?: string) => { taire(); setBulle(false); setPile((s) => [...s, { e, p }]); };
  const racine = (e: string) => { taire(); setBulle(false); setPile(e === "accueil" ? [{ e: "accueil" }] : [{ e: "accueil" }, { e }]); };
  const retour = () => { taire(); setBulle(false); setPile((s) => (s.length > 1 ? s.slice(0, -1) : s)); };
  useEffect(() => { zone.current?.scrollTo(0, 0); }, [pile.length, ecran.e, ecran.p]);

  // Flèche « retour » du téléphone : revient pas à pas ; à l'accueil, demande avant de quitter.
  const etatRef = useRef({ pile, bulle, quitter, entree });
  etatRef.current = { pile, bulle, quitter, entree };
  useEffect(() => {
    if (!moduleDisponible("App")) return;
    let stop = () => {};
    ecouter("App", "backButton", () => {
      const s = etatRef.current;
      taire();
      if (s.entree) { appeler("App", "exitApp").catch(() => {}); return; }
      if (s.quitter) { setQuitter(false); return; }
      if (s.bulle) { setBulle(false); return; }
      if (s.pile.length > 1) { setPile((p) => p.slice(0, -1)); return; }
      setQuitter(true);
    }).then((f) => { stop = f; });
    return () => stop();
  }, []);

  const aide = AIDE[ecran.e] ?? AIDE.accueil;
  const titre = ecran.e === "epoque" ? EPOQUES.find((x) => x.id === ecran.p)?.nom
    : ecran.e === "site" ? SITES.find((x) => x.id === ecran.p)?.nom
    : ecran.e === "tablette" || ecran.e === "lecture" ? (ecran.e === "lecture" ? "Signe par signe" : "Tablette")
    : TITRES[ecran.e];

  return (
    <div className={`appli theme-${r.theme}`}>
      {ecran.e !== "accueil" && (
        <header className="entete">
          <button className="rond" aria-label="Retour" onClick={retour}><img src={B("bouton-retour")} alt="" /></button>
          <h1>{titre}</h1>
          <button className={"rond conteur-btn" + (raconte ? " allume" : "")} aria-label="Raconte-moi : le conteur lit la page" onClick={() => { if (raconte) taire(); setRaconte(!raconte); }}><img src={B("bouton-lecture")} alt="" /></button>
          <button className="rond voix-btn" aria-label="Régler la voix du conteur" onClick={() => setMenuVoix(true)}><img src={B("bouton-voix")} alt="" /><span>Voix</span></button>
          <button className="rond aide" aria-label="Aide et signaler une erreur" onClick={() => { setBulle(true); parler(aide, undefined, r.compagnon ?? "se"); }}>?</button>
        </header>
      )}
      <main ref={zone} className={ecran.e === "accueil" ? "zone accueil-zone" : "zone"}>
        {ecran.e === "accueil" && <Accueil aller={aller} onAide={() => { setBulle(true); parler(aide, undefined, r.compagnon ?? "se"); }} />}
        {ecran.e === "carte" && <GlobeEcran />}
        {ecran.e === "religions" && <Religions aller={aller} />}
        {ecran.e === "atelier" && <AtelierConteurs id={ecran.p} />}
        {ecran.e === "carte2d" && <Carte aller={aller} />}
        {ecran.e === "frise" && <Frise aller={aller} />}
        {ecran.e === "epoque" && <FicheEpoque id={ecran.p!} aller={aller} />}
        {ecran.e === "site" && <FicheSite id={ecran.p!} aller={aller} />}
        {ecran.e === "tablettes" && <Tablettes aller={aller} />}
        {ecran.e === "tablette" && <FicheTablette id={ecran.p!} aller={aller} />}
        {ecran.e === "lecture" && <Lecture id={ecran.p!} />}
        {ecran.e === "monde" && <Monde />}
        {ecran.e === "pourquoi" && <Pourquoi />}
        {ecran.e === "jouer" && <Jouer />}
        {ecran.e === "apprendre" && <Apprendre />}
        {ecran.e === "bibliotheque" && <div className="page"><Bibliotheque ouvrir={(id) => aller("btab", id)} /></div>}
        {ecran.e === "traducteur" && <Traducteur />}
        {ecran.e === "btab" && <div className="page"><TabletteBiblio id={ecran.p!} /></div>}
        {ecran.e === "cartes" && <Cartes aller={aller} />}
        {ecran.e === "arbre" && <Arbre aller={aller} />}
        {ecran.e === "aventure" && <Aventure aller={aller} />}
        {ecran.e === "reglages" && <Reglages aller={aller} revoir={() => setEntree(true)} />}
        {ecran.e === "sources" && <Sources />}
        {ecran.e === "recherche" && <Recherche aller={aller} />}
      </main>
      <nav className="barre pierre-fond" aria-label="Salles">
        {[["accueil", "Accueil", "bouton-accueil"], ["arbre", "Arbre", "bouton-arbre"], ["aventure", "Aventure", "bouton-aventure"], ["cartes", "Cartes", "bouton-cartes"], ["jouer", "Jouer", "bouton-jouer"]].map(([e, l, img]) => (
          <button key={e} onClick={() => racine(e)} className={pile[1]?.e === e || (e === "accueil" && pile.length === 1) ? "actif" : ""}>
            <img src={B(img)} alt="" /><span>{l}</span>
          </button>
        ))}
      </nav>
      {raconte && <Raconte key={pile.length + ecran.e + (ecran.p ?? "")} zone={zone} titre={titre ?? ""} presenter={!presente.current && (presente.current = true)} arreter={() => setRaconte(false)} reglerVoix={() => setMenuVoix(true)} menuOuvert={menuVoix} />}
      {r.guide && <Compagnons cache={raconte || entree} ouvrirMenu={(q) => { taire(); setMenuPerso(q); }} />}
      {bulle && (
        <div className="bulle" role="dialog" onClick={() => { setBulle(false); taire(); }}>
          <div className="bulle-tete"><Bonhomme qui={r.compagnon ?? "se"} taille={40} buste={(r.compagnon ?? "se") !== "se"} /><b>{conteurDe(r.compagnon ?? "se").nom}</b></div>
          <p>{aide}</p>
          <div className="ligne-boutons">
            <button className="puce" onClick={(e) => { e.stopPropagation(); setBulle(false); taire(); setRaconte(true); }}>Raconte-moi cette page</button>
            <button className="puce" onClick={(e) => { e.stopPropagation(); setBulle(false); taire(); setSignaler(true); }}>Signaler une erreur ici</button>
          </div>
          <small>Touche ailleurs pour fermer</small>
        </div>
      )}
      <FenetreMaj />
      {quitter && (
        <div className="voile">
          <div className="fenetre pierre-fond">
            <h2>Quitter l'application ?</h2>
            <div className="ligne-boutons">
              <Pierre onClick={() => setQuitter(false)}>Rester</Pierre>
              <Pierre couleur="#A8572E" onClick={() => appeler("App", "exitApp").catch(() => {})}>Quitter</Pierre>
            </div>
          </div>
        </div>
      )}
      {menuPerso && <MenuPerso qui={menuPerso} fermer={() => setMenuPerso(null)} actions={{
        raconter: () => { const q = menuPerso; setMenuPerso(null); changer({ conteur: q }); setRaconte(true); },
        aide: () => { const q = menuPerso; setMenuPerso(null); setBulle(true); parler(aide, undefined, q); },
        voix: () => { setMenuPerso(null); setMenuVoix(true); },
        atelier: () => { const q = menuPerso; setMenuPerso(null); aller("atelier", q); },
        signaler: () => { setMenuPerso(null); setSignaler(true); },
        accueil: () => { setMenuPerso(null); racine("accueil"); },
        reglages: () => { setMenuPerso(null); aller("reglages"); },
      }} />}
      {menuVoix && <MenuVoix fermer={() => setMenuVoix(false)} accueil={() => { setMenuVoix(false); racine("accueil"); }} reglages={() => { setMenuVoix(false); aller("reglages"); }} atelier={() => { setMenuVoix(false); aller("atelier"); }} />}
      {signaler && <Signaler page={titre ?? "Accueil"} fermer={() => setSignaler(false)} />}
      {entree && <Entree onFin={() => { setEntree(false); changer({ entreeVue: true }); }} />}
    </div>
  );
}

// --- Accueil ---
function Accueil({ aller, onAide }: { aller: (e: string, p?: string) => void; onAide: () => void }) {
  const r = useReglages();
  const bulles = [
    { label: "Sumer", img: "medaillon-sumer", e: "epoque", p: "cites" }, { label: "Akkad", img: "medaillon-akkad", e: "epoque", p: "akkad" },
    { label: "Babylone", img: "medaillon-babylone", e: "epoque", p: "babylone" }, { label: "Indus", img: "medaillon-indus", e: "epoque", p: "indus" },
    { label: "Égypte", img: "medaillon-egypte", e: "epoque", p: "egypte" }, { label: "Avant Sumer", img: "medaillon-elam", e: "epoque", p: "natoufiens" },
  ];
  const ang = (i: number) => (-90 + i * 60) * Math.PI / 180;
  return (
    <div className="accueil">
      <div className="bandeau" style={{ backgroundImage: `url(img/fonds/${r.fond}.webp)` }}>
        <button className="rond" aria-label="Réglages" onClick={() => aller("reglages")}><img src={B("bouton-reglages")} alt="" /></button>
        <div className="titre-accueil"><div>L'encyclopédie des premières</div><h1>Civilisations</h1></div>
        <button className="rond aide" aria-label="Aide" onClick={onAide}>?</button>
      </div>
      <div className="cherche">
        <button className="champ pierre" onClick={() => aller("recherche")}>Chercher une cité, une époque…</button>
        <button className="rond" aria-label="Chercher" onClick={() => aller("recherche")}><img src={B("bouton-chercher")} alt="" /></button>
      </div>
      <div className="anneau">
        <div className="cercle" />
        <button className="centre" onClick={() => aller("frise")}>
          <img src={B("medaillon-commencer")} alt="" /><span>Commencer</span>
        </button>
        {bulles.map((b, i) => (
          <button key={b.label} className="med" style={{ left: `calc(50% + ${Math.cos(ang(i)) * 112}px - 36px)`, top: 150 + Math.sin(ang(i)) * 112 - 40 }} onClick={() => aller(b.e, b.p)}>
            <img src={B(b.img)} alt="" /><span>{b.label}</span>
          </button>
        ))}
      </div>
      <div className="grille2">
        <button className="carte-btn pierre" style={{ background: "#A8572E", color: "#FBF1DE" }} onClick={() => aller("jouer")}><b>Jouer</b><span>Questions et cartes à gagner</span></button>
        <button className="carte-btn pierre" style={{ background: "#1F4E9C", color: "#F4EAD5" }} onClick={() => aller("cartes")}><b>Mes cartes</b><span>{r.cartes.length} carte{r.cartes.length > 1 ? "s" : ""} gagnée{r.cartes.length > 1 ? "s" : ""}</span></button>
      </div>
      <button className="large pierre apprendre-btn" onClick={() => aller("apprendre")}>
        <span className="cu-fond">𒀭𒆠𒈗𒂍𒁾</span>
        <b>Apprendre le sumérien</b><span>Lire, écrire le cunéiforme et le prononcer</span>
      </button>
      <button className="large pierre religions-btn" onClick={() => aller("religions")}>
        <span className="cu-fond">𒀭 𒀭 𒀭</span>
        <b>Les religions</b><span>Les 3 grandes religions et les récits sumériens qui leur ressemblent</span>
      </button>
      <button className="large pierre" onClick={() => aller("monde")}>
        <img src="img/monde.svg" alt="" className="fond-large" />
        <span className="voile-large" />
        <b>Pendant ce temps dans le monde</b><span>Ce que faisaient les autres peuples, à la même époque</span>
      </button>
      <button className="large pierre" onClick={() => aller("carte")}>
        <img src="img/carte.svg" alt="" className="fond-large" style={{ top: -90 }} />
        <span className="voile-large" />
        <b>Le globe</b><span>La Terre en 3D et les sites archéologiques du monde</span>
      </button>
      <div className="ronds">
        {[["tablettes", "Tablettes", "medaillon-tablettes"], ["carte", "Cités", "medaillon-cites"], ["frise", "Frise", "medaillon-frise"], ["pourquoi", "Bière ou pain ?", "medaillon-vrais-mots"]].map(([e, l, img]) => (
          <button key={l} onClick={() => aller(e)}><img src={B(img)} alt="" /><span>{l}</span></button>
        ))}
      </div>
    </div>
  );
}

// --- Carte du Proche-Orient avec la barre du temps ---
function Carte({ aller }: { aller: (e: string, p?: string) => void }) {
  const [annee, setAnnee] = useState(-2500);
  const [choix, setChoix] = useState<string | null>("ur");
  const [routes, setRoutes] = useState(true);
  const visibles = SITES.filter((s) => s.debut <= annee && s.fin >= annee && (!s.route || routes));
  const s = SITES.find((x) => x.id === choix && visibles.includes(x));
  return (
    <div className="page">
      <div className="carte-boite pierre-fond">
        <svg viewBox="0 0 350 300" className="carte-svg">
          <image href="img/carte.svg" width="350" height="300" />
          {routes && annee >= -3500 && <path d="M292 76.7 L230 120 L150.2 116.7 L135.3 125.8" fill="none" stroke="#2D6BE0" strokeWidth="2.5" strokeDasharray="6 4" />}
          {routes && annee >= -2600 && annee <= -1700 && <path d="M135.3 125.8 L164.8 165.6 L230 190 L286.1 147.9" fill="none" stroke="#FBF1DE" strokeWidth="2" strokeDasharray="4 4" />}
          {visibles.map((v) => (
            <g key={v.id} onClick={() => setChoix(v.id)} style={{ cursor: "pointer" }}>
              <circle cx={v.x} cy={v.y} r={choix === v.id ? 6 : 4.5} fill={v.route ? "#2D6BE0" : "#A8572E"} stroke="#FBF1DE" strokeWidth="1.5" />
              <circle cx={v.x} cy={v.y} r="12" fill="transparent" />
              <text x={v.x + 7} y={v.y + 3} fontSize="9" fontWeight="800" fill="#2A1A0C" stroke="#F6E9CC" strokeWidth="2.5" paintOrder="stroke">{v.nom}</text>
            </g>
          ))}
        </svg>
      </div>
      <div className="temps">
        <b>{an(annee)}</b>
        <input type="range" min={-13000} max={-539} step={50} value={annee} onChange={(e) => setAnnee(Number(e.target.value))} aria-label="Année" />
        <div className="ligne-boutons petits">
          {[-12000, -9000, -7000, -5000, -3200, -2500, -2100, -1800].map((a) => <button key={a} className={"puce" + (Math.abs(annee - a) < 60 ? " actif" : "")} onClick={() => setAnnee(a)}>{a.toLocaleString("fr-FR")}</button>)}
        </div>
        <label className="coche"><input type="checkbox" checked={routes} onChange={(e) => setRoutes(e.target.checked)} /> Routes du lapis-lazuli et des bateaux</label>
      </div>
      {s ? (
        <div className="fiche-mini pierre-fond" onClick={() => aller("site", s.id)}>
          {s.photo && <img src={`img/photos/${s.photo}.webp`} alt="" />}
          <div><b>{s.nom}</b> <small>({s.pays})</small><p>{s.texte}</p><span className="lien">Ouvrir la fiche ›</span></div>
        </div>
      ) : <p className="note">Touche un point de la carte. {visibles.length === 0 ? "Aucun site connu à cette date ici : fais glisser la barre." : ""}</p>}
      <button className="large-bouton pierre" onClick={() => aller("monde")}>Pendant ce temps dans le monde ›</button>
    </div>
  );
}

function FicheSite({ id, aller }: { id: string; aller: (e: string, p?: string) => void }) {
  const s = SITES.find((x) => x.id === id)!;
  const eps = EPOQUES.filter((e) => e.sites.includes(id));
  return (
    <div className="page">
      {s.photo && <Photo id={s.photo} grande />}
      <h2>{s.nom}</h2>
      <p className="sous">{s.pays} — occupé de {an(s.debut)} à {an(s.fin)} (dates approximatives)</p>
      <p>{s.texte}</p>
      {eps.length > 0 && <><h3>Époques liées</h3><div className="liste">{eps.map((e) => <button key={e.id} className="item pierre" onClick={() => aller("epoque", e.id)}>{e.nom} ›</button>)}</div></>}
      <BoutonVoix texte={`${s.nom}, ${s.pays}. ${s.texte}`} />
    </div>
  );
}

function BoutonVoix({ texte }: { texte: string }) {
  const [lit, setLit] = useState(false);
  useEffect(() => () => taire(), []);
  return (
    <button className="voix pierre" onClick={() => { if (lit) { taire(); setLit(false); } else { setLit(true); parler(texte, () => setLit(false)); } }}>
      <img src={B("bouton-voix")} alt="" />{lit ? "Arrêter" : "Écouter"}
    </button>
  );
}

// --- Frise ---
function Frise({ aller }: { aller: (e: string, p?: string) => void }) {
  const [filtre, setFiltre] = useState("tout");
  const liste = EPOQUES.filter((e) => filtre === "tout" || e.region === filtre).sort((a, b) => a.debut - b.debut);
  return (
    <div className="page">
      <div className="ligne-boutons petits">
        {[["tout", "Toutes"], ["proche-orient", "Proche-Orient"], ["egypte", "Égypte"], ["indus", "Indus"]].map(([f, l]) => (
          <button key={f} className={"puce" + (filtre === f ? " actif" : "")} onClick={() => setFiltre(f)}>{l}</button>
        ))}
      </div>
      <p className="note">Depuis le tout début : les premiers villages, bien avant Sumer.</p>
      <div className="frise">
        {liste.map((e) => (
          <button key={e.id} className="epoque pierre" data-recit={`${e.nom}, de ${an(e.debut)} à ${an(e.fin)}. ${e.resume}`} onClick={() => aller("epoque", e.id)}>
            <img src={`img/epoques/${e.image}.webp`} alt="" />
            <div><small>{an(e.debut)} → {an(e.fin)}</small><b>{e.nom}</b><span>{e.resume}</span></div>
          </button>
        ))}
      </div>
      <button className="large-bouton pierre" onClick={() => aller("pourquoi")}>Pourquoi se sont-ils arrêtés au même endroit ? ›</button>
    </div>
  );
}

function FicheEpoque({ id, aller }: { id: string; aller: (e: string, p?: string) => void }) {
  const e = EPOQUES.find((x) => x.id === id)!;
  const sites = SITES.filter((s) => e.sites.includes(s.id));
  const ailleurs = MONDE.filter((m) => m.annee >= e.debut && m.annee <= e.fin && !m.lieu.startsWith("Sumer"));
  return (
    <div className="page">
      <img className="illus" src={`img/epoques/${e.image}.webp`} alt={`Illustration : ${e.nom}`} />
      <p className="sous">{an(e.debut)} → {an(e.fin)} (dates approximatives) · Illustration</p>
      <p className="gros">{e.resume}</p>
      <h3>À savoir</h3>
      <ul>{e.faits.map((f) => <li key={f}>{f}</li>)}</ul>
      {e.photo && <><h3>En vrai</h3><Photo id={e.photo} /></>}
      {sites.length > 0 && <><h3>Lieux</h3><div className="liste">{sites.map((s) => <button key={s.id} className="item pierre" onClick={() => aller("site", s.id)}>{s.nom} ({s.pays}) ›</button>)}</div></>}
      {ailleurs.length > 0 && <><h3>Pendant ce temps dans le monde</h3><ul>{ailleurs.map((a) => <li key={a.lieu + a.annee}><b>{a.lieu}</b> ({an(a.annee)}) : {a.quoi}</li>)}</ul></>}
      <BoutonVoix texte={`${e.nom}. ${e.resume} ${e.faits.join(" ")}`} />
    </div>
  );
}

// --- Tablettes ---
function Tablettes({ aller }: { aller: (e: string, p?: string) => void }) {
  return (
    <div className="page">
      <button className="large-bouton pierre bleu biblio-btn" onClick={() => aller("bibliotheque")}><span className="cu">𒁾𒁾𒁾</span><b>La bibliothèque : des milliers de tablettes</b><small>Inscriptions de rois, textes de la vie courante… signes et mot à mot</small></button>
      <button className="large-bouton pierre traducteur-btn" onClick={() => aller("traducteur")}><b>𒅗 Le traducteur</b><small>Sumérien ⇄ français, sans Internet</small></button>
      <h3>Les grands textes</h3>
      <p className="note">Chaque tablette : sa vraie photo, ce qu'on sait d'elle, puis la traduction signe par signe.</p>
      <div className="liste">
        {TABLETTES.map((t) => (
          <button key={t.id} className="tab pierre" onClick={() => aller("tablette", t.id)}>
            <img src={`img/photos/${t.photo}.webp`} alt="" />
            <div><b>{t.titre}</b><small>{t.date} · {t.langue}</small>{t.lignes ? <span className="badge">Signe par signe · {LIGNES[t.lignes].length} lignes</span> : <span className="badge gris">Fiche</span>}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

function FicheTablette({ id, aller }: { id: string; aller: (e: string, p?: string) => void }) {
  const t = TABLETTES.find((x) => x.id === id)!;
  const r = useReglages();
  const fav = r.favoris.includes(t.id);
  const lignes = t.lignes ? LIGNES[t.lignes] : null;
  const [voir, setVoir] = useState<"argile" | "photo">(lignes ? "argile" : "photo");
  const signes = useMemo(() => lignes ? lignes.map((l) => l.mots.flatMap((m) => m.signes.map((x) => x.c))) : [], [lignes]);
  return (
    <div className="page">
      {lignes && (
        <div className="ligne-boutons">
          <button className={"puce grande-puce" + (voir === "argile" ? " actif" : "")} onClick={() => setVoir("argile")}>Tablette reconstituée</button>
          <button className={"puce grande-puce" + (voir === "photo" ? " actif" : "")} onClick={() => setVoir("photo")}>Vraie photo</button>
        </div>
      )}
      {voir === "argile" && lignes ? <><TabletteArgile lignes={signes} graine={t.id.length * 7} titre={t.titre} /><p className="sous">Reconstitution : les vrais signes de ce texte, imprimés dans une argile dessinée. Pas une photo.</p></> : <Photo id={t.photo} grande />}
      <h2>{t.titre}</h2>
      <table className="infos"><tbody>
        <tr><th>Date</th><td>{t.date}</td></tr><tr><th>Trouvée à</th><td>{t.lieu}</td></tr>
        <tr><th>Où la voir</th><td>{t.musee}</td></tr><tr><th>Langue</th><td>{t.langue}</td></tr>
      </tbody></table>
      <p className="gros">{t.resume}</p>
      <ul>{t.faits.map((f) => <li key={f}>{f}</li>)}</ul>
      {t.lignes ? <button className="large-bouton pierre bleu" onClick={() => aller("lecture", t.id)}>Lire signe par signe ›</button> : <p className="note">{t.note}</p>}
      <div className="ligne-boutons">
        <BoutonVoix texte={`${t.titre}. ${t.resume}`} />
        <button className="voix pierre" onClick={() => changer({ favoris: fav ? r.favoris.filter((x) => x !== t.id) : [...r.favoris, t.id] })}><img src={B("bouton-favori")} alt="" />{fav ? "Retirer" : "Favori"}</button>
      </div>
      <p className="source">Texte : {t.source}</p>
    </div>
  );
}

const MODES = [["signes", "Signes"], ["mot", "Mot à mot"], ["litteral", "Littéral"], ["analyse", "Analyse"]] as const;
function Lecture({ id }: { id: string }) {
  const t = TABLETTES.find((x) => x.id === id)!;
  const lignes = LIGNES[t.lignes!];
  const r = useReglages();
  const mode = (r.lecture as (typeof MODES)[number][0]) || "mot";
  const [vue, setVue] = useState(0);
  const l = lignes[vue];
  const analyse = ANALYSES[t.lignes!]?.[l.n];
  return (
    <div className="page">
      <h2 className="petit-titre">{t.titre}</h2>
      <div className="ligne-boutons modes">{MODES.map(([m, lab]) => <button key={m} className={"puce grande-puce" + (mode === m ? " actif" : "")} onClick={() => changer({ lecture: m })}>{lab}</button>)}</div>
      <div className="ligne-boutons petits">{lignes.map((x, i) => <button key={i} className={"puce" + (vue === i ? " actif" : "")} onClick={() => setVue(i)}>{x.n}</button>)}</div>
      <div className="lecture pierre-fond">
        <div className="etage-titre">Ligne {l.n}</div>
        <div className="signes-ligne">{l.mots.flatMap((m) => m.signes.map((s) => s.c)).join(" ")}</div>
        {mode === "signes" && <>
          <div className="etage-titre">Lecture des signes</div>
          <p className="translit">{l.translit}</p>
          <div className="mots">{l.mots.map((m, i) => <div key={i} className="mot"><div className="signes">{m.signes.map((s, k) => <span key={k}>{s.c}</span>)}</div><div className="lu">{m.signes.map((s) => s.l).join("-")}</div><div className="nom-signe">{m.signes.map((s) => s.n).join(" · ")}</div></div>)}</div>
        </>}
        {mode === "mot" && <>
          <div className="etage-titre">Mot à mot, dans l'ordre sumérien</div>
          <div className="mots">{l.mots.map((m, i) => <div key={i} className="mot"><div className="signes">{m.signes.map((s, k) => <span key={k}>{s.c}</span>)}</div><div className="lu">{m.t}</div><div className="sens">{m.sens || "?"}</div></div>)}</div>
        </>}
        {mode === "litteral" && <>
          <div className="etage-titre">Traduction littérale</div>
          <p className="fr">{l.fr}</p>
          <p className="note">Les mots du texte, remis dans l'ordre français, sans rien ajouter.</p>
        </>}
        {mode === "analyse" && <>
          <div className="etage-titre">Traduction littérale</div>
          <p className="fr">{l.fr}</p>
          <div className="etage-titre">Analyse (explication d'aujourd'hui, pas le texte)</div>
          <p className="analyse">{analyse ?? "Pas d'explication pour cette ligne : elle se comprend telle quelle."}</p>
        </>}
      </div>
      <div className="ligne-boutons">
        <Pierre onClick={() => setVue(Math.max(0, vue - 1))}>‹ Ligne d'avant</Pierre>
        <Pierre onClick={() => setVue(Math.min(lignes.length - 1, vue + 1))}>Ligne suivante ›</Pierre>
      </div>
      <BoutonVoix texte={mode === "analyse" && analyse ? l.fr + " " + analyse : l.fr} />
      <h3>Tout le passage</h3>
      <p className="gros">{lignes.map((x) => x.fr).join(" ")}</p>
      <p className="source">Lecture : {t.source}. Traduction faite directement depuis le sumérien, mot par mot. Un mot dont le sens n'est pas connu est écrit « ? ».</p>
    </div>
  );
}

// --- Pendant ce temps dans le monde ---
function Monde() {
  const [i, setI] = useState(PERIODES_MONDE.indexOf(-2500));
  const a = PERIODES_MONDE[i];
  const pts = MONDE.filter((m) => m.annee === a);
  const [choix, setChoix] = useState(0);
  useEffect(() => setChoix(0), [i]);
  return (
    <div className="page">
      <div className="ligne-boutons petits">{PERIODES_MONDE.map((p, k) => <button key={p} className={"puce" + (k === i ? " actif" : "")} onClick={() => setI(k)}>{p.toLocaleString("fr-FR")}</button>)}</div>
      <div className="carte-boite pierre-fond">
        <svg viewBox="0 0 350 175" className="carte-svg">
          <image href="img/monde.svg" width="350" height="175" />
          {pts.map((p, k) => (
            <g key={k} onClick={() => setChoix(k)}>
              <circle cx={p.x} cy={p.y} r={choix === k ? 7 : 5.5} fill={choix === k ? "#1F4E9C" : "#A8572E"} stroke="#FBF1DE" strokeWidth="1.5" />
              <text x={p.x} y={p.y + 3} fontSize="7" fontWeight="800" fill="#FBF1DE" textAnchor="middle">{k + 1}</text>
            </g>
          ))}
        </svg>
      </div>
      <h3>Vers {an(a)}</h3>
      <div className="liste">
        {pts.map((p, k) => (
          <button key={k} className={"item pierre" + (choix === k ? " choisi" : "")} onClick={() => { setChoix(k); parler(`${p.lieu}. ${p.quoi}`); }}>
            <b>{k + 1}. {p.lieu}</b><span>{p.quoi}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Pourquoi() {
  return (
    <div className="page">
      <h2>{POURQUOI.titre}</h2>
      <p className="gros">{POURQUOI.intro}</p>
      {POURQUOI.points.map((p) => (
        <div key={p.titre} className="point pierre-fond">
          <span className={"etat " + p.etat}>{p.etat === "prouvé" ? "Prouvé" : p.etat === "hypothèse" ? "Hypothèse" : "Débat"}</span>
          <b>{p.titre}</b><p>{p.texte}</p>
        </div>
      ))}
      <BoutonVoix texte={POURQUOI.titre + ". " + POURQUOI.points.map((p) => p.titre + ". " + p.texte).join(" ")} />
      <p className="source">Sources : Liu et al. 2018 (Raqefet) ; Arranz-Otaegui et al. 2018 (Shubayqa 1) ; fouilles de Göbekli Tepe ; tablettes d'Uruk. Voir « Sources » dans les réglages.</p>
    </div>
  );
}

// --- Jouer : questions, une bonne réponse fait gagner une carte ---
function melange<T>(a: T[]) { return [...a].sort(() => Math.random() - 0.5); }
function Jouer() {
  const r = useReglages();
  const [serie, setSerie] = useState<Question[]>(() => melange(QUESTIONS).slice(0, 10));
  const [n, setN] = useState(0);
  const [rep, setRep] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [gagnee, setGagnee] = useState<string | null>(null);
  const [secrete, setSecrete] = useState<string | null>(null);
  // Carte secrète : rare (environ 1 bonne réponse sur 12), et assurée pour un sans-faute.
  const gagnerSecrete = (sur: boolean) => {
    const reste = HISTOIRES.filter((h) => !(reglages().secretes ?? []).includes(h.id));
    if (!reste.length || (!sur && Math.random() > 1 / 12)) return;
    const h = reste[Math.floor(Math.random() * reste.length)];
    changer({ secretes: [...(reglages().secretes ?? []), h.id] }); setSecrete(h.titre); son("bon");
  };
  useEffect(() => { if (n >= serie.length && score === serie.length) gagnerSecrete(true); }, [n >= serie.length]);
  if (n >= serie.length) {
    return (
      <div className="page centre-txt">
        <Se taille={90} />
        <h2>{score} / {serie.length}</h2>
        {secrete && <div className="carte-secrete-gagnee pierre-fond"><b>Carte secrète gagnée !</b><span>{secrete}</span><small>Va dans « Mes cartes » pour l'activer.</small></div>}
        <p className="gros">{score >= 8 ? "Digne d'un scribe d'Ur !" : score >= 5 ? "Bien joué, apprenti scribe." : "Continue : chaque partie fait gagner des cartes."}</p>
        <Pierre couleur="#A8572E" onClick={() => { setSerie(melange(QUESTIONS).slice(0, 10)); setN(0); setScore(0); setRep(null); }}>Rejouer</Pierre>
      </div>
    );
  }
  const q = serie[n];
  const nomCarte = (id: string) => EPOQUES.find((e) => e.id === id)?.nom ?? SITES.find((s) => s.id === id)?.nom ?? TABLETTES.find((t) => t.id === id)?.titre ?? id;
  return (
    <div className="page">
      <p className="sous">Question {n + 1} / {serie.length} · Score {score}</p>
      <h2>{q.q}</h2>
      <div className="liste">
        {q.choix.map((c, i) => (
          <button key={c} disabled={rep !== null} className={"item pierre" + (rep !== null && i === q.bonne ? " bon" : rep === i ? " faux" : "")}
            onClick={() => {
              setRep(i);
              if (i === q.bonne) {
                son("bon"); setScore(score + 1);
                if (!r.cartes.includes(q.carte)) { changer({ cartes: [...r.cartes, q.carte] }); setGagnee(nomCarte(q.carte)); } else setGagnee(null);
                setSecrete(null); gagnerSecrete(false);
              } else { son("faux"); setGagnee(null); }
            }}>{c}</button>
        ))}
      </div>
      {rep !== null && (
        <div className="point pierre-fond">
          <b>{rep === q.bonne ? "Bonne réponse !" : `La réponse était : ${q.choix[q.bonne]}`}</b>
          {gagnee && <p>Nouvelle carte gagnée : <b>{gagnee}</b></p>}
          {secrete && <div className="carte-secrete-gagnee"><b>Carte secrète gagnée !</b><span>{secrete}</span><small>Va dans « Mes cartes » pour l'activer.</small></div>}
          <Pierre couleur="#1F4E9C" onClick={() => { setN(n + 1); setRep(null); setGagnee(null); setSecrete(null); }}>{n + 1 < serie.length ? "Question suivante ›" : "Voir le score"}</Pierre>
        </div>
      )}
    </div>
  );
}

function Cartes({ aller }: { aller: (e: string, p?: string) => void }) {
  const r = useReglages();
  const toutes = useMemo(() => {
    const ids = Array.from(new Set(QUESTIONS.map((q) => q.carte)));
    return ids.map((id) => {
      const e = EPOQUES.find((x) => x.id === id); if (e) return { id, nom: e.nom, img: `img/epoques/${e.image}.webp`, ouvrir: ["epoque", id] };
      const s = SITES.find((x) => x.id === id); if (s) return { id, nom: s.nom, img: s.photo ? `img/photos/${s.photo}.webp` : "img/fonds/fond-pierre.webp", ouvrir: ["site", id] };
      const t = TABLETTES.find((x) => x.id === id)!; return { id, nom: t.titre, img: `img/photos/${t.photo}.webp`, ouvrir: ["tablette", id] };
    });
  }, []);
  return (
    <div className="page">
      <CartesSecretes />
      <h3>Les cartes des époques</h3>
      <p className="note">{r.cartes.length} / {toutes.length} cartes. Les cartes grises se gagnent dans « Jouer ».</p>
      <div className="grille-cartes">
        {toutes.map((c) => {
          const a = r.cartes.includes(c.id);
          return (
            <button key={c.id} className={"carte-col pierre" + (a ? "" : " verrou")} onClick={() => a && aller(c.ouvrir[0], c.ouvrir[1])}>
              <img src={c.img} alt="" /><b>{a ? c.nom : "???"}</b>
              {!a && <img className="cadenas" src={B("bouton-cadenas")} alt="" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Arbre({ aller }: { aller: (e: string, p?: string) => void }) {
  return (
    <div className="page">
      <p className="note">Au Proche-Orient, chaque époque s'appuie sur la précédente. Les flèches montrent l'ordre dans le temps.</p>
      <div className="arbre">
        {ARBRE.map((id, i) => {
          const e = EPOQUES.find((x) => x.id === id)!;
          return (
            <div key={id} className="noeud-bloc">
              <button className="noeud pierre" onClick={() => aller("epoque", id)}>
                <img src={`img/epoques/${e.image}.webp`} alt="" /><div><b>{e.nom}</b><small>{an(e.debut)} → {an(e.fin)}</small></div>
              </button>
              {i < ARBRE.length - 1 && <div className="fleche">↓</div>}
            </div>
          );
        })}
      </div>
      <h3>Les voisins, en contact</h3>
      {VOISINS.map((v) => {
        const e = EPOQUES.find((x) => x.id === v.id)!;
        return <button key={v.id} className="noeud pierre" onClick={() => aller("epoque", v.id)}><img src={`img/epoques/${e.image}.webp`} alt="" /><div><b>{e.nom}</b><small>{v.lien}</small></div></button>;
      })}
    </div>
  );
}

function Aventure({ aller }: { aller: (e: string, p?: string) => void }) {
  const [etape, setEtape] = useState(0);
  const a = AVENTURE[etape];
  const s = SITES.find((x) => x.id === a.site)!;
  const pts = AVENTURE.map((x) => SITES.find((y) => y.id === x.site)!);
  useEffect(() => () => taire(), []);
  return (
    <div className="page">
      <h2 className="petit-titre">La route du lapis-lazuli</h2>
      <div className="carte-boite pierre-fond">
        <svg viewBox="0 0 350 300" className="carte-svg">
          <image href="img/carte.svg" width="350" height="300" />
          <path d={"M" + pts.slice(0, etape + 1).map((p) => `${p.x} ${p.y}`).join(" L")} fill="none" stroke="#2D6BE0" strokeWidth="3" strokeDasharray="6 4" />
          {pts.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={i === etape ? 7 : 4.5} fill={i <= etape ? "#2D6BE0" : "#9C8664"} stroke="#FBF1DE" strokeWidth="1.5" />)}
        </svg>
      </div>
      <p className="sous">Étape {etape + 1} / {AVENTURE.length}</p>
      <h3>{a.titre}</h3>
      <p className="gros">{a.texte}</p>
      <div className="ligne-boutons">
        <Pierre onClick={() => setEtape(Math.max(0, etape - 1))}>‹ Avant</Pierre>
        <Pierre couleur="#1F4E9C" onClick={() => { const n = Math.min(AVENTURE.length - 1, etape + 1); setEtape(n); parler(AVENTURE[n].titre + ". " + AVENTURE[n].texte); }}>Continuer ›</Pierre>
      </div>
      <button className="large-bouton pierre" onClick={() => aller("site", s.id)}>Fiche : {s.nom} ›</button>
    </div>
  );
}

function Recherche({ aller }: { aller: (e: string, p?: string) => void }) {
  const [q, setQ] = useState("");
  const sansAccent = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const m = sansAccent(q.trim());
  const res = m.length < 2 ? [] : [
    ...EPOQUES.filter((e) => sansAccent(e.nom + " " + e.resume).includes(m)).map((e) => ({ k: "e" + e.id, l: e.nom, t: "Époque", go: () => aller("epoque", e.id) })),
    ...SITES.filter((s) => sansAccent(s.nom + " " + s.pays + " " + s.texte).includes(m)).map((s) => ({ k: "s" + s.id, l: s.nom, t: "Lieu · " + s.pays, go: () => aller("site", s.id) })),
    ...TABLETTES.filter((t) => sansAccent(t.titre + " " + t.resume).includes(m)).map((t) => ({ k: "t" + t.id, l: t.titre, t: "Tablette", go: () => aller("tablette", t.id) })),
  ];
  return (
    <div className="page">
      <input className="champ-saisie" autoFocus placeholder="Ur, Gilgamesh, bière…" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="liste">{res.map((x) => <button key={x.k} className="item pierre" onClick={x.go}><b>{x.l}</b><span>{x.t}</span></button>)}</div>
      {m.length >= 2 && res.length === 0 && <p className="note">Rien trouvé pour « {q} ».</p>}
    </div>
  );
}

// --- Réglages ---
function Reglages({ aller, revoir }: { aller: (e: string) => void; revoir: () => void }) {
  const r = useReglages();
  const m = useMaj();
  return (
    <div className="page">
      <h3>Fond de l'accueil</h3>
      <div className="grille-fonds">
        {FONDS.map((f) => (
          <button key={f.id} className={"fond-choix" + (r.fond === f.id ? " actif" : "")} onClick={() => changer({ fond: f.id })}>
            <img src={`img/fonds/${f.id}.webp`} alt="" /><span>{f.nom}</span>
          </button>
        ))}
      </div>
      <h3>Couleurs</h3>
      <div className="ligne-boutons">
        {([["desert", "Désert"], ["nuit", "Nuit d'Ur"], ["argile", "Argile"]] as const).map(([t, l]) => (
          <button key={t} className={"puce grande-puce" + (r.theme === t ? " actif" : "")} onClick={() => changer({ theme: t })}>{l}</button>
        ))}
      </div>
      <h3>Épi, le guide</h3>
      <label className="coche"><input type="checkbox" checked={r.guide && !r.compagnonCache} onChange={(e) => changer({ guide: e.target.checked, compagnonCache: !e.target.checked })} /> Afficher Épi, l'épi d'orge</label>
      <h3>Le conteur</h3>
      <p className="note">Celui qui lit les pages quand tu touches le bouton « Raconte-moi » en haut, et tous les boutons « Écouter ».</p>
      <ChoixConteur />
      <button className="large-bouton pierre" onClick={() => aller("atelier")}>L'atelier des conteurs : habiller, créer ton conteur ›</button>
      <h3>La voix de {conteurDe(r.conteur).nom}</h3>
      <p className="note">Tu peux aussi régler la voix depuis n'importe quelle page : touche le petit bouton « Voix » en haut.</p>
      <CadranVoix id={r.conteur ?? "kubaba"} />
      <h3>La voix d'Épi (le guide)</h3>
      {(r.conteur ?? "kubaba") !== "se" ? <CadranVoix id="se" /> : <p className="note">Épi est déjà le conteur : sa voix se règle juste au-dessus.</p>}
      <label className="curseur">Volume<input type="range" min={0.1} max={1} step={0.05} value={r.volume} onChange={(e) => changer({ volume: Number(e.target.value) })} /></label>
      <h3>L'entrée secrète</h3>
      <label className="coche"><input type="checkbox" checked={r.entree} onChange={(e) => changer({ entree: e.target.checked })} /> Le mur à chaque ouverture</label>
      <Pierre onClick={revoir}>Revoir l'entrée maintenant</Pierre>
      <h3>Mises à jour</h3>
      <p className="note">{EST_APK ? `Version 1.${VERSION}` : "Version de démonstration"} · {m.verif === "en-cours" ? "Recherche…" : m.verif === "a-jour" ? "L'appli est à jour." : m.verif === "hors-ligne" ? "Pas d'Internet pour l'instant." : m.verif === "erreur" ? "La vérification n'a pas marché, réessaie." : m.nouvelle ? `Version 1.${m.nouvelle} disponible.` : ""}</p>
      <div className="ligne-boutons">
        <button className="voix pierre" onClick={() => verifier()}><img src={B("bouton-mise-a-jour")} alt="" />Vérifier maintenant</button>
        {m.nouvelle && m.phase === "rien" && <Pierre couleur="#1F4E9C" onClick={() => lancer()}>Mettre à jour</Pierre>}
      </div>
      <h3>Signalements</h3>
      <p className="note">{(r.signalements ?? []).length ? `${(r.signalements ?? []).length} signalement(s) gardé(s) sur ce téléphone.` : "Aucun signalement pour l'instant."} Pour signaler une erreur : touche « ? » en haut d'une page, puis « Signaler une erreur ici ».</p>
      {(r.signalements ?? []).map((x, k) => <p key={k} className="note">• {x.date} — {x.page} : {x.texte}</p>)}
      {(r.signalements ?? []).length > 0 && <button className="puce" onClick={() => changer({ signalements: [] })}>Effacer les signalements</button>}
      <h3>À propos</h3>
      <button className="item pierre" onClick={() => aller("sources")}><b>Sources et licences des photos ›</b></button>
    </div>
  );
}

function Sources() {
  return (
    <div className="page">
      <h3>Textes et dates</h3>
      <ul>{SOURCES.map((s) => <li key={s}>{s}</li>)}</ul>
      <h3>Photos (toutes utilisables, y compris pour la vente, en citant l'auteur)</h3>
      <ul className="credits">{Object.entries(CREDITS).map(([k, c]) => <li key={k}><b>{c.legende}</b><br />{c.auteur} — {c.licence}<br /><small>{c.page}</small></li>)}</ul>
      <h3>Illustrations</h3>
      <p>Les fonds, boutons, médaillons et images d'époques sont des illustrations faites pour l'appli. Elles ne sont pas des photos d'objets réels.</p>
      <h3>Écriture</h3>
      <p>Les signes cunéiformes sont affichés avec la police Noto Sans Cuneiform (licence libre SIL OFL).</p>
    </div>
  );
}

// --- Fenêtre de mise à jour (apparaît toute seule quand une version est disponible) ---
function FenetreMaj() {
  const m = useMaj();
  if (m.phase === "rien") return null;
  return (
    <div className="voile">
      <div className="fenetre pierre-fond">
        {m.phase === "propose" && <><h2>Nouvelle version</h2><p>La version 1.{m.nouvelle} est prête{m.taille ? ` (${m.taille} Mo)` : ""}.</p>
          <div className="ligne-boutons"><Pierre onClick={fermer}>Plus tard</Pierre><Pierre couleur="#1F4E9C" onClick={lancer}>Mettre à jour</Pierre></div></>}
        {m.phase === "telechargement" && <><h2>Téléchargement…</h2><div className="jauge"><div style={{ width: m.pourcent + "%" }} /></div><p>{m.pourcent} %</p></>}
        {m.phase === "pret" && <><h2>C'est prêt</h2><p>L'appli va redémarrer avec la nouvelle version.</p><Pierre couleur="#1F4E9C" onClick={redemarrer}>Redémarrer</Pierre></>}
        {m.phase === "erreur" && <><h2>Le téléchargement a échoué</h2><p>{m.detail}</p><div className="ligne-boutons"><Pierre onClick={fermer}>Fermer</Pierre><Pierre couleur="#1F4E9C" onClick={lancer}>Réessayer</Pierre></div></>}
        {m.phase === "termine" && <><h2>Mise à jour terminée</h2><p>Tu as la version 1.{VERSION}.</p><Pierre onClick={fermer}>Super</Pierre></>}
      </div>
    </div>
  );
}

// --- Signaler une erreur (petit bouton « ? » de chaque page) ---
// Adresse d'envoi à compléter plus tard : tant qu'elle est vide, le signalement est gardé sur le téléphone.
const ADRESSE_SIGNALEMENT = "";
function Signaler({ page, fermer }: { page: string; fermer: () => void }) {
  const [texte, setTexte] = useState("");
  const [fait, setFait] = useState(false);
  const garder = () => {
    const date = new Date().toLocaleDateString("fr-FR");
    changer({ signalements: [...(reglages().signalements ?? []), { page, texte: texte.trim(), date }] });
    if (ADRESSE_SIGNALEMENT) window.open(`mailto:${ADRESSE_SIGNALEMENT}?subject=${encodeURIComponent("Civilisations — erreur : " + page)}&body=${encodeURIComponent(texte)}`);
    setFait(true);
  };
  return (
    <div className="voile" onClick={fermer}>
      <div className="fenetre pierre-fond" onClick={(e) => e.stopPropagation()}>
        <h2>Signaler une erreur</h2>
        {fait ? <><p>Merci ! Ton signalement sur « {page} » est gardé.</p><div className="ligne-boutons"><Pierre onClick={fermer}>Fermer</Pierre></div></> : <>
          <p className="note">Page : {page}. Écris ce qui ne va pas (un fait faux, une faute, un bouton qui ne marche pas…).</p>
          <textarea className="champ-saisie zone-signal" autoFocus value={texte} onChange={(e) => setTexte(e.target.value)} placeholder="Ce qui ne va pas…" />
          <div className="ligne-boutons"><Pierre onClick={fermer}>Annuler</Pierre><Pierre couleur="#1F4E9C" onClick={() => texte.trim() && garder()}>Garder le signalement</Pierre></div>
        </>}
      </div>
    </div>
  );
}

// --- Choix du conteur (réglages et menu « Voix ») ---
function ChoixConteur({ compact }: { compact?: boolean }) {
  const r = useReglages();
  return (
    <div className={"conteurs" + (compact ? " compacts" : "")}>
      {tousConteurs().filter((c) => c.id !== "se").concat(CONTEURS.filter((c) => c.id === "se")).map((c) => (
        <button key={c.id} className={"conteur-carte pierre" + ((r.conteur ?? "kubaba") === c.id ? " choisi" : "")} style={{ borderColor: c.couleur }} onClick={() => { changer({ conteur: c.id }); parler(c.essai, undefined, c.id); }}>
          <span className="raconte-portrait" style={{ borderColor: c.couleur }}><Bonhomme qui={c.id} taille={c.id === "se" ? 34 : 56} buste={c.id !== "se"} /></span>
          {compact ? <span><b>{c.nom}</b><small>{c.titre}</small></span> : <span><b>{c.nom}</b>, {c.titre}<br /><small>{c.qui}</small></span>}
        </button>
      ))}
    </div>
  );
}

// --- Menu « Voix » : s'ouvre depuis n'importe quelle page, sans la quitter ---
function MenuVoix({ fermer, accueil, reglages: tous, atelier }: { fermer: () => void; accueil: () => void; reglages: () => void; atelier: () => void }) {
  const r = useReglages();
  const c = conteurDe(r.conteur);
  return (
    <div className="voile voile-bas" onClick={fermer}>
      <div className="feuille pierre-fond" role="dialog" aria-label="Réglages de la voix" onClick={(e) => e.stopPropagation()}>
        <div className="feuille-tete"><h2>Régler la voix</h2><button className="puce" onClick={fermer}>Fermer</button></div>
        <div className="feuille-corps">
          <div className="etage-titre">1. Qui raconte ?</div>
          <ChoixConteur compact />
          <div className="etage-titre">2. La voix de {c.nom}</div>
          <CadranVoix id={r.conteur ?? "kubaba"} />
          <label className="curseur">Volume<input type="range" min={0.1} max={1} step={0.05} value={r.volume} onChange={(e) => changer({ volume: Number(e.target.value) })} /></label>
        </div>
        <div className="feuille-pied">
          <Pierre onClick={accueil}><img className="ic" src={B("bouton-accueil")} alt="" />Accueil</Pierre>
          <Pierre onClick={atelier}>L'atelier</Pierre>
          <Pierre onClick={tous}><img className="ic" src={B("bouton-reglages")} alt="" />Réglages</Pierre>
          <Pierre couleur="#1F4E9C" onClick={fermer}>Retour à la page</Pierre>
        </div>
      </div>
    </div>
  );
}

// --- Le menu d'un personnage (le toucher), comme dans Footdex : ses actions, ses vêtements, son caractère, sa présence ---
const PAROLE = ["Muet", "Peu", "Normal", "Beaucoup"];
const CARACTERES: [Caractere, string][] = [["naturel", "Le sien"], ["joyeux", "Joyeux"], ["calme", "Calme"], ["grognon", "Grognon"], ["farceur", "Farceur"]];
function MenuPerso({ qui, fermer, actions }: { qui: string; fermer: () => void; actions: Record<"raconter" | "aide" | "voix" | "atelier" | "signaler" | "accueil" | "reglages", () => void> }) {
  const r = useReglages();
  const inter = useInter(qui);
  const principal = r.compagnon ?? "se";
  const copains = r.copains ?? [];
  const c = conteurDe(qui);
  const [vue, setVue] = useState<"actions" | "lui" | "ecran">("actions");
  useEffect(() => { if (inter.parole > 0) parler(auHasardListe(lignes(qui, "coucou")), undefined, qui); }, []);
  const gros: [string, string, () => void][] = [[`${c.nom} raconte cette page`, "bouton-lecture", actions.raconter], ["Aide de cette page", "bouton-chercher", actions.aide], ["Changer ses vêtements", "bouton-cartes", actions.atelier], ["Régler sa voix", "bouton-voix", actions.voix], ["Signaler une erreur", "bouton-signaler", actions.signaler], ["Accueil", "bouton-accueil", actions.accueil], ["Réglages", "bouton-reglages", actions.reglages]];
  const puces = <T extends string | number | boolean,>(val: T, items: [T, string][], f: (v: T) => void) => <div className="atelier-choix">{items.map(([v, t]) => <button key={String(v)} className={"puce" + (val === v ? " actif" : "")} onClick={() => f(v)}>{t}</button>)}</div>;
  return (
    <div className="voile voile-bas" onClick={fermer}>
      <div className="feuille pierre-fond" role="dialog" aria-label={`Le menu de ${c.nom}`} onClick={(e) => e.stopPropagation()}>
        <div className="feuille-tete"><span className="menu-perso-tete"><Bonhomme qui={qui} taille={qui === "se" ? 36 : 54} buste={qui !== "se"} /><h2>{c.nom}</h2></span><button className="puce" onClick={fermer}>Fermer</button></div>
        <div className="onglets-atelier menu-onglets">{([["actions", "Actions"], ["lui", `Régler ${c.nom}`], ["ecran", "Qui est sur l'écran"]] as const).map(([v, t]) => <button key={v} className={"puce" + (vue === v ? " actif" : "")} onClick={() => setVue(v)}>{t}</button>)}</div>
        <div className="feuille-corps">
          {vue === "actions" && <>
            <div className="menu-perso-grille">{gros.map(([t, img, f]) => <button key={t} className="pierre menu-perso-btn" onClick={f}><img src={B(img)} alt="" /><span>{t}</span></button>)}</div>
            <p className="note">Astuce : reste appuyé sur un personnage pour le déplacer : là où tu le poses devient son sol. Lance-le d'un coup de doigt… il n'aimera pas ça !</p>
          </>}
          {vue === "lui" && <>
            <div className="etage-titre">Il parle tout seul</div>
            {puces(inter.parole, PAROLE.map((t, i) => [i as 0 | 1 | 2 | 3, t]), (v) => changerInter(qui, { parole: v }))}
            <div className="etage-titre">Ce qu'il raconte</div>
            {puces(inter.raconte, [["page", "Tout ce qui est à l'écran"], ["anecdotes", "Ses anecdotes d'histoire"], ["demande", "Seulement si je demande"]], (v) => changerInter(qui, { raconte: v }))}
            <div className="etage-titre">Son caractère</div>
            {puces(inter.caractere, CARACTERES, (v) => { changerInter(qui, { caractere: v }); })}
            <div className="etage-titre">Il se promène sur l'écran</div>
            {puces(inter.promene, [[true, "Oui"], [false, "Non, il reste où je le pose"]], (v) => changerInter(qui, { promene: v }))}
            <div className="etage-titre">On peut le lancer du doigt</div>
            {puces(inter.lancable, [[true, "Oui"], [false, "Non"]], (v) => changerInter(qui, { lancable: v }))}
            <div className="ligne-boutons">
              {qui !== principal && <button className="pierre" onClick={() => { changer({ compagnon: qui, copains: [...copains.filter((k) => k !== qui), principal] }); }}>En faire mon compagnon</button>}
              {qui !== principal && <button className="pierre" onClick={() => { changer({ copains: copains.filter((k) => k !== qui) }); fermer(); }}>Le renvoyer</button>}
              <button className="pierre" onClick={actions.atelier}>Changer ses vêtements</button>
            </div>
          </>}
          {vue === "ecran" && <>
            <p className="note">Le compagnon est le personnage principal. « Faire venir » met un personnage sur l'écran (autant que tu veux).</p>
            <div className="menu-copains">{tousConteurs().map((x) => (
              <div key={x.id} className={"copain pierre" + (x.id === principal ? " choisi" : "")}>
                <button className="copain-perso" onClick={() => { changer({ compagnon: x.id, copains: [...copains.filter((k) => k !== x.id), ...(principal !== x.id ? [principal] : [])] }); }}><Bonhomme qui={x.id} taille={x.id === "se" ? 30 : 46} buste={x.id !== "se"} /><b>{x.nom}</b></button>
                {x.id === principal ? <small>Compagnon</small> : <button className={"puce" + (copains.includes(x.id) ? " actif" : "")} onClick={() => changer({ copains: copains.includes(x.id) ? copains.filter((k) => k !== x.id) : [...copains, x.id] })}>{copains.includes(x.id) ? "Sur l'écran" : "Faire venir"}</button>}
              </div>))}</div>
            <label className="coche"><input type="checkbox" checked={r.promenade !== false} onChange={(e) => changer({ promenade: e.target.checked })} /> Ils se promènent tout seuls</label>
            <label className="coche"><input type="checkbox" checked={!!r.compagnonCache} onChange={(e) => { changer({ compagnonCache: e.target.checked }); if (e.target.checked) fermer(); }} /> Les cacher (les remettre : Réglages)</label>
          </>}
        </div>
      </div>
    </div>
  );
}
const auHasardListe = (l: string[]) => l[Math.floor(Math.random() * l.length)];

// --- Les cartes secrètes (histoires des personnages) ---
function CartesSecretes() {
  const r = useReglages();
  const [revoir, setRevoir] = useState<string | null>(null);
  const [, tic] = useState(0);
  useEffect(() => { const t = window.setInterval(() => tic((x) => x + 1), 30000); return () => window.clearInterval(t); }, []);
  const maintenant = Date.now();
  const h = HISTOIRES.find((x) => x.id === revoir);
  return (
    <>
      <h3>Les cartes secrètes</h3>
      <p className="note">Très rares : on les gagne parfois en répondant juste dans « Jouer », et à coup sûr avec un sans-faute. Active une carte : pendant 30 minutes, si ses deux personnages sont sur l'écran, ils se retrouvent et te racontent leur secret.</p>
      <div className="secretes">
        {HISTOIRES.map((x) => {
          const a = (r.secretes ?? []).includes(x.id);
          const fin = r.activees?.[x.id] ?? 0, active = fin > maintenant;
          const nomA = conteurDe(x.a).nom, nomB = conteurDe(x.b).nom;
          return (
            <div key={x.id} className={"secrete pierre-fond" + (a ? "" : " verrou") + (active ? " active" : "")}>
              <div className="secrete-duo">{a ? <><Bonhomme qui={x.a} taille={x.a === "se" ? 30 : 50} buste={x.a !== "se"} /><Bonhomme qui={x.b} taille={x.b === "se" ? 30 : 50} buste={x.b !== "se"} /></> : <img src={B("bouton-cadenas")} alt="" className="secrete-cadenas" />}</div>
              <div className="secrete-texte">
                <b>{a ? x.titre : "Carte secrète ???"}</b>
                {a && <small>Il faut {nomA} et {nomB} sur l'écran (menu du compagnon, « Faire venir »).</small>}
                {a && <div className="ligne-boutons">
                  <button className={"puce" + (active ? " actif" : "")} onClick={() => changer({ activees: { ...(r.activees ?? {}), [x.id]: Date.now() + DUREE_ACTIVATION } })}>{active ? `Active encore ${Math.ceil((fin - maintenant) / 60000)} min` : "Activer 30 minutes"}</button>
                  {(r.vues ?? []).includes(x.id) && <button className="puce" onClick={() => setRevoir(x.id)}>Revoir la scène</button>}
                </div>}
              </div>
            </div>
          );
        })}
      </div>
      {h && <Scene h={h} fin={() => setRevoir(null)} />}
    </>
  );
}
