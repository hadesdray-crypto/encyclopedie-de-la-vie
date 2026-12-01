import { MiniGlobe } from "@/components/mini-globe";
import { habitatsDe, statutDe } from "@/data/pictos";
import { EMOJI_REGIME } from "@/data/fiches-vie";
import { definirEcran } from "@/lib/plume";
import { plumeCarte } from "@/lib/plume-animal";
import { explicationPour } from "@/data/guide";
import { useEffect, useState } from "react";
import { LuSearch } from "react-icons/lu";
import { ESPECES, FAMILLES, GROUPES, PAR_ID, especesDe, famillesDe, groupeDeOrdre, ordreDe, type Espece } from "@/data/catalogue";
import { chercherTout } from "@/lib/recherche";
import { FICHES } from "@/data/fiches";
import { REGIMES, VIE } from "@/data/fiches-vie";
import crisConnus from "@/data/cris.json";
import creditsCris from "@/data/credits-cris.json";
import { Entete, Titre } from "@/components/entete";
import { Portrait, aUnePhoto } from "@/components/portrait";
import { Mot, Texte } from "@/components/mot";
import { Ecouter } from "@/components/voix";
import { Videos } from "@/components/videos";
import { ChoixAffichage, Tuiles, useAffichage } from "@/components/tuiles";
import { PhotoEntiere } from "@/components/photo-entiere";
import { CarteMonde, ilesDe } from "@/components/carte-monde";
import { voirAnimal } from "@/lib/carnet";
import { AUTRES_PAR_ID } from "@/data/autres";
import { CheminEvolution } from "@/components/chemin-evolution";
import { LuChevronDown, LuSparkles, LuBookOpen, LuPlay, LuBaby, LuCalendarHeart, LuShield, LuEar, LuHeartPulse, LuHourglass, LuMapPin, LuSatellite, LuScale, LuShieldCheck, LuTreePine, LuUsers, LuUtensils } from "react-icons/lu";
import type { IconType } from "react-icons";
import { lireFiche } from "@/lib/recompenses";
import { plumeRegarde } from "@/lib/caractere";
import { comparerPoids } from "@/lib/poids";
import wikipedia from "@/data/wikipedia-fr.json";
import galerie from "@/data/galerie.json";
import crisVerifies from "@/data/cris-verifies.json";
import creditsPhotos from "@/data/credits-photos.json";
import creditsPhotosAjouts from "@/data/credits-photos-ajouts.json";
import photosExistantes from "@/data/photos.json";
import { NotePhoto, ToujoursUtile } from "@/components/note-photo";
import estimations from "@/data/estimations.json";

type Estimation = { t: string; n: number; p?: number; accord?: number };
const ESTIMATIONS = estimations as Record<string, Record<string, Estimation>>;

/** Petite ligne grise sous une valeur estimée : on dit toujours que c'est une estimation. */
function NoteEstimation({ est }: { est: Estimation }) {
  return (
    <span className="mt-0.5 block text-xs font-extrabold text-[#7a5a8a]">
      Estimé d'après {est.n} espèces du même genre{est.p ? ` · ± ${est.p} %` : ""}
    </span>
  );
}

const CRIS = new Set(crisConnus as string[]);
type Credit = { auteur: string; licence: string; source: string };
const CREDITS = creditsCris as Record<string, string | Credit>;
const WIKI = wikipedia as Record<string, { texte: string; titre: string }>;
const GALERIE = galerie as Record<string, Credit[]>;
const VERIFIES = new Set(crisVerifies as string[]);
const CREDITS_PHOTOS = { ...(creditsPhotosAjouts as Record<string, Credit>), ...(creditsPhotos as Record<string, Credit>) };
const A_PHOTO = new Set(photosExistantes as string[]);

function credit(c: string | Credit | undefined) {
  if (!c) return "Licence libre";
  if (typeof c === "string") return `Licence : ${c}`;
  return `${c.auteur.replace(/, some rights reserved/i, "")} — ${c.licence}${(c as { archive?: string }).archive === "Xeno-canto" ? " · son nettoyé (bruit réduit, volume réglé, raccourci)" : ""}`;
}
/** Le vrai voyage GPS de l'animal, s'il est dans l'application (chargé seulement quand on ouvre la fiche). */
function VoyageGps({ id, latin }: { id: string; latin: string }) {
  const [n, setN] = useState<{ total: number; km: number | null } | null>(null);
  useEffect(() => {
    let vivant = true;
    import("@/pages/voyageurs").then((m) => {
      const vs = m.voyagesDe(id, latin);
      if (vivant) setN({ total: vs.length, km: vs[0]?.km ?? null });
    });
    return () => { vivant = false; };
  }, [id, latin]);
  if (!n) return <p className="text-sm">…</p>;
  if (!n.total) return <p className="text-sm">Pas de voyage GPS de cet animal dans l'application.</p>;
  return (
    <>
      <p className="font-extrabold">{n.total > 1 ? `${n.total} vrais voyages suivis par GPS` : "Un vrai voyage suivi par GPS"}{n.km ? ` (jusqu'à ${n.km.toLocaleString("fr-FR")} km)` : ""}</p>
      <a href={`#/voyageurs?suivre=${encodeURIComponent(latin)}`} className="bouton-bois mt-2 inline-block rounded-full px-4 py-2 font-extrabold">🧭 Voir son voyage</a>
    </>
  );
}
const FICHE_PAR_LATIN = new Map(FICHES.map((f) => [f.latin, f]));

export function MammiferesPage({ id, params }: { id?: string; params: URLSearchParams }) {
  if (!id) return <Index groupe={params.get("groupe") ?? ""} />;
  if (id.startsWith("o-")) return <Ordre id={id.slice(2)} />;
  if (id.startsWith("f-")) return <Famille id={id.slice(2)} />;
  if (id.startsWith("e-")) return <Fiche id={id.slice(2)} />;
  return <Inconnue />;
}

// Une vraie photo pour chaque groupe (un animal connu), et pour chaque famille (une espèce de la famille).
const PHOTO_GROUPE: Record<string, string> = {
  carnivores: "Panthera tigris", primates: "Gorilla gorilla", rongeurs: "Sciurus vulgaris", chauves: "Pteropus giganteus",
  sabots: "Giraffa camelopardalis", elephants: "Loxodonta africana", carapaces: "Myrmecophaga tridactyla",
  marsupiaux: "Phascolarctos cinereus", oeufs: "Tachyglossus aculeatus", petits: "Erinaceus europaeus",
};
function especePhoto(liste: Espece[]) {
  return liste.find((e) => e.langue === "fr" && !e.disparue && aUnePhoto(e.id)) ?? liste.find((e) => aUnePhoto(e.id));
}
function photoFamille(code: string) {
  const e = especePhoto(especesDe(code));
  return e ? <Portrait id={e.id} /> : <span className="block size-full bg-[#3b2a66]" />;
}
function photoLatin(latin: string, repli: Espece[]) {
  const e = ESPECES.find((x) => x.latin === latin && aUnePhoto(x.id)) ?? especePhoto(repli);
  return e ? <Portrait id={e.id} /> : <span className="block size-full bg-[#3b2a66]" />;
}
const especesDuGroupe = (g: (typeof GROUPES)[number]) => g.ordres.flatMap((o) => famillesDe(o).flatMap(([c]) => especesDe(c)));
const especesDeOrdre = (o: string) => famillesDe(o).flatMap(([c]) => especesDe(c));

function Index({ groupe }: { groupe: string }) {
  const [texte, setTexte] = useState("");
  const [aff, choisir] = useAffichage("leonie-mammiferes-affichage");
  const cherche = texte.trim().length >= 2;
  const g = GROUPES.find((x) => x.id === groupe);
  if (g) return <Groupe g={g} />;
  return (
    <main className="mx-auto max-w-xl px-4 pt-4">
      <Entete siVide="/animaux" />
      <p className="mt-4 text-center text-sm font-extrabold text-[#f0d090]"><a href="#/animaux" className="underline">Les animaux</a></p>
      <Titre sous="Dix groupes pour s'y retrouver. Touche un groupe pour l'ouvrir.">Mammifères</Titre>
      <label className="mt-4 flex items-center gap-2 rounded-full bg-card px-4 py-3">
        <LuSearch className="size-5 text-[#6d5648]" aria-hidden="true" />
        <input value={texte} onChange={(e) => setTexte(e.target.value)} placeholder="Un animal, une race, une famille…" className="w-full bg-transparent text-base outline-none placeholder:text-[#8a7462]" />
      </label>
      {cherche ? (
        <div className="mt-4 space-y-2">
          {chercherTout(texte).slice(0, 40).map((r) =>
            r.sorte === "espece" ? <LigneEspece key={r.id} espece={PAR_ID.get(r.id)!} /> : <Ligne key={`${r.sorte}-${r.id}`} vers={r.vers} titre={r.nom} sous={r.sous} />,
          )}
          <a href={`#/chercher?q=${encodeURIComponent(texte)}`} className="block text-center font-extrabold underline">Chercher aussi par catégorie ou sur la carte</a>
        </div>
      ) : (
        <>
          <ChoixAffichage aff={aff} choisir={choisir} />
          <Tuiles
            aff={aff}
            grande
            items={GROUPES.map((x) => {
              const liste = especesDuGroupe(x);
              return { vers: `/mammiferes?groupe=${x.id}`, titre: x.nom, sous: x.phrase, badge: `${liste.length}`, image: photoLatin(PHOTO_GROUPE[x.id] ?? "", liste) };
            })}
          />
        </>
      )}
    </main>
  );
}

/** Un groupe : ses ordres (s'il y en a plusieurs), ou directement ses familles. */
function Groupe({ g }: { g: (typeof GROUPES)[number] }) {
  const [aff, choisir] = useAffichage("leonie-mammiferes-affichage");
  const items =
    g.ordres.length > 1
      ? g.ordres.map((o) => ({ vers: `/mammiferes/o-${o}`, titre: ordreDe(o)?.nom ?? o, sous: ordreDe(o)?.phrase, badge: `${especesDeOrdre(o).length}`, image: especePhoto(especesDeOrdre(o)) ? <Portrait id={especePhoto(especesDeOrdre(o))!.id} /> : <span /> }))
      : famillesDe(g.ordres[0]).map(([code, f]) => ({ vers: `/mammiferes/f-${code}`, titre: f.nom, sous: code, badge: `${f.n}`, image: photoFamille(code) }));
  return (
    <main className="mx-auto max-w-xl px-4 pt-4">
      <Entete siVide="/mammiferes" />
      <p className="mt-4 text-center text-sm font-extrabold text-[#f0d090]"><a href="#/animaux" className="underline">Les animaux</a> · <a href="#/mammiferes" className="underline">Mammifères</a></p>
      <Titre sous={g.phrase}>{g.nom}</Titre>
      <ChoixAffichage aff={aff} choisir={choisir} />
      <Tuiles aff={aff} items={items} />
    </main>
  );
}

function Ligne({ vers, titre, sous }: { vers: string; titre: string; sous: string }) {
  return <a href={`#${vers}`} className="block rounded-3xl bg-card px-4 py-3"><span className="block font-display text-xl">{titre}</span><span className="text-sm">{sous}</span></a>;
}

function LigneEspece({ espece }: { espece: Espece }) {
  return (
    <a href={`#/mammiferes/e-${espece.id}`} className="flex items-center gap-3 rounded-3xl bg-card px-3 py-2">
      <span className="block size-14 shrink-0 overflow-hidden rounded-full"><Portrait id={espece.id} /></span>
      <span><span className="block font-extrabold">{espece.nom}</span><span className="block text-sm">{FAMILLES[espece.famille]?.nom}</span></span>
    </a>
  );
}

function Ordre({ id }: { id: string }) {
  const ordre = ordreDe(id);
  const [aff, choisir] = useAffichage("leonie-mammiferes-affichage");
  if (!ordre) return <Inconnue />;
  const g = groupeDeOrdre(id);
  return (
    <main className="mx-auto max-w-xl px-4 pt-4">
      <Entete siVide={g ? `/mammiferes?groupe=${g.id}` : "/mammiferes"} />
      <p className="mt-4 text-center text-sm font-extrabold text-[#f0d090]"><a href="#/mammiferes" className="underline">Mammifères</a>{g ? <> · <a href={`#/mammiferes?groupe=${g.id}`} className="underline">{g.nom}</a></> : null}</p>
      <Titre sous={ordre.phrase}>{ordre.nom}</Titre>
      <p className="text-center text-sm texte-doux">{id}</p>
      <ChoixAffichage aff={aff} choisir={choisir} />
      <Tuiles aff={aff} items={famillesDe(id).map(([code, f]) => ({ vers: `/mammiferes/f-${code}`, titre: f.nom, sous: code, badge: `${f.n}`, image: photoFamille(code) }))} />
    </main>
  );
}

function Famille({ id }: { id: string }) {
  const famille = FAMILLES[id];
  const [montre, setMontre] = useState(40);
  if (!famille) return <Inconnue />;
  const especes = especesDe(id);
  return (
    <main className="mx-auto max-w-xl px-4 pt-4">
      <Entete siVide={`/mammiferes/o-${famille.ordre}`} />
      <p className="mt-4 text-center text-sm font-extrabold text-[#f0d090]"><a href="#/mammiferes" className="underline">Mammifères</a> · <a href={`#/mammiferes/o-${famille.ordre}`} className="underline">{ordreDe(famille.ordre)?.nom}</a></p>
      <Titre sous={`${especes.length} espèces`}>{famille.nom}</Titre>
      <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {especes.slice(0, montre).map((e) => (
          <li key={e.id}>
            <a href={`#/mammiferes/e-${e.id}`} className="flex h-full flex-col items-center rounded-3xl bg-card px-2 py-4 text-center">
              <span className="medaillon block size-24 overflow-hidden"><Portrait id={e.id} /></span>
              <span className="mt-2 font-extrabold leading-tight">{e.nom}</span>
              {e.disparue ? <span className="text-xs font-extrabold text-[#8d4e1f]">Disparue</span> : null}
              {e.langue === "en" ? <span className="text-[10px] font-bold text-[#8a7462]">nom anglais · français en cours</span> : e.langue === "trad" ? <span className="text-[10px] font-bold text-[#8a7462]">nom traduit</span> : null}
            </a>
          </li>
        ))}
      </ul>
      {montre < especes.length ? (
        <button type="button" onClick={() => setMontre((n) => n + 40)} className="bouton-bois au-dessus-barre mt-4 w-full rounded-2xl py-4 font-display text-xl">Voir la suite ({especes.length - montre} encore)</button>
      ) : null}
    </main>
  );
}

export function Fiche({ id, integre = false }: { id: string; integre?: boolean }) {
  const e = PAR_ID.get(id);
  useEffect(() => {
    if (e) {
      voirAnimal(e.id);
      lireFiche(e.id);
      plumeRegarde(e);
      // Quand on touche Plume : d'abord ce qu'il y a de spécial chez cet animal, puis comment marche la fiche.
      definirEcran({ id: `fiche-${e.id}`, titre: e.nom, etapes: [...plumeCarte(e), ...explicationPour(`/mammiferes/e-${e.id}`, new URLSearchParams()).etapes] });
    }
    return () => definirEcran(null);
  }, [e]);
  if (!e) return <Inconnue />;
  const Racine = integre ? "div" : "main";
  const autre = AUTRES_PAR_ID.get(e.id);
  const grande = autre ? undefined : FICHE_PAR_LATIN.get(e.latin);
  const vie = grande ? VIE[grande.id] : undefined;
  const est = ESTIMATIONS[e.id] ?? {};
  const habitats = habitatsDe(e);
  const regimeEstime = !e.regime && !vie && est.regime ? est.regime : undefined;
  const regime = e.regime ? REGIMES[e.regime as keyof typeof REGIMES] : vie ? REGIMES[vie.regime] : regimeEstime ? REGIMES[regimeEstime.t as keyof typeof REGIMES] : undefined;
  /** La mesure publiée ; sinon l'estimation (marquée) ; sinon « Mal connu ». */
  const valeur = (cle: string, mesure: string | undefined) =>
    mesure ? { texte: mesure } : est[cle] ? { texte: est[cle].t, note: est[cle] } : { texte: "Mal connu." };
  return (
    <Racine className={integre ? "pt-2" : "mx-auto max-w-xl px-4 pt-4"}>
      {integre ? null : <Entete siVide={`/mammiferes/f-${e.famille}`} />}
      <div className={`mx-auto mt-4 grid justify-center gap-4 ${grande?.imageFemelle ? "grid-cols-2" : "grid-cols-1"}`}>
        <figure className="text-center">
          <PhotoEntiere src={grande?.image ?? `m/${e.id}.webp`} id={e.id} nom={e.nom} className="medaillon-or mx-auto block size-40 overflow-hidden"><Portrait id={e.id} src={grande?.image} /></PhotoEntiere>
          {grande || autre || A_PHOTO.has(e.id) ? <p className="mt-1 text-[11px] texte-doux">Touche la photo pour la voir en entier.</p> : null}
          <NotePhoto src={grande?.image ?? `m/${e.id}.webp`} />
          {!grande && !autre && !A_PHOTO.has(e.id) ? <p className="mx-auto mt-1 max-w-xs text-sm font-bold">Pas encore de photo de cet animal.</p> : null}
          {grande?.imageFemelle ? <figcaption className="mt-2 text-sm">Mâle</figcaption> : null}
        </figure>
        {grande?.imageFemelle ? (
          <figure className="text-center"><PhotoEntiere src={grande.imageFemelle} id={e.id} nom={e.nom} className="medaillon-or mx-auto block size-40 overflow-hidden"><Portrait id={e.id} src={grande.imageFemelle} /></PhotoEntiere><NotePhoto src={grande.imageFemelle} /><figcaption className="mt-2 text-sm">Femelle</figcaption></figure>
        ) : null}
      </div>
      <Titre>{e.nom}</Titre>
      <p className="text-center italic texte-doux">{e.latin}</p>
      <p className="text-center text-sm"><Mot id="nom-scientifique" /></p>
      {e.langue === "trad" ? <p className="mx-auto mt-1 max-w-sm text-center text-sm texte-doux">Pas encore de nom français officiel : nom traduit de l'anglais (« {e.nomAnglais} ») par Claude, l'IA qui a fabriqué l'application.</p> : e.langue !== "fr" ? <p className="mt-1 text-center text-sm texte-doux">Nom anglais : le nom français est en cours.</p> : null}
      <p className="mt-2 text-center text-sm font-extrabold text-[#f0d090]"><a href={`#/mammiferes/f-${e.famille}`} className="underline">{FAMILLES[e.famille]?.nom}</a> · <a href={`#/mammiferes/o-${e.ordre}`} className="underline">{ordreDe(e.ordre)?.nom}</a></p>
      <div className="mt-3 flex justify-center">
        <Ecouter gros texte={[e.nom, grande?.phrase, `Répartition. ${vie?.ou ?? e.ou}`, regime ? `Régime. ${regime.nom}. ${regime.explique}` : "Régime. Mal connu.", `Portée. ${vie?.bebes ?? e.portee ?? "Mal connu."}`, `Gestation. ${vie?.gestation ?? e.gestation ?? "Mal connu."}`, `Longévité. ${grande?.vie ?? e.longevite ?? "Mal connu."}`, `Statut. ${e.statut ?? "Non évalué."}`].filter(Boolean).join(" ")} />
      </div>
      {e.disparue ? <p className="mt-2 text-center font-extrabold text-[#f3a0a0]">Espèce disparue.</p> : null}
      {e.domestique ? <p className="mt-2 text-center font-extrabold">Espèce domestique.</p> : null}
      {e.latin === "Canis familiaris" || e.latin === "Felis catus" ? (
        <a href={`#/compagnons/${e.latin === "Canis familiaris" ? "chiens" : "chats"}`} className="bouton-bois mx-auto mt-3 flex w-max items-center gap-2 rounded-full px-5 py-2.5 font-extrabold">
          {e.latin === "Canis familiaris" ? "Toutes les races de chiens" : "Toutes les races de chats"} · le carnet de Plume
        </a>
      ) : null}
      {grande ? <p className="mx-auto mt-3 max-w-sm text-center text-lg"><Texte>{grande.phrase}</Texte></p> : null}
      {autre ? <p className="mx-auto mt-3 max-w-sm text-center text-lg"><Texte>{autre.phrase}</Texte></p> : null}
      <ToujoursUtile id={e.id} />
      {autre?.dessin ? <p className="mt-1 text-center text-[11px] texte-doux">Dessin original fait pour l'application : ce n'est pas une photo.</p> : null}
      {CREDITS_PHOTOS[e.id] && !grande ? <p className="mt-1 text-center text-[11px] texte-doux">Photo : {credit(CREDITS_PHOTOS[e.id])}</p> : null}
      {!CREDITS_PHOTOS[e.id] && A_PHOTO.has(e.id) && !grande ? <p className="mt-1 text-center text-[10px] texte-doux">Source inconnue.</p> : null}
      {GALERIE[e.id]?.length ? (
        <div className="mt-4 grid grid-cols-2 gap-3">
          {GALERIE[e.id].map((c, i) => (
            <figure key={i}>
              <PhotoEntiere src={`g/${e.id}-${i + 1}.webp`} id={e.id} nom={e.nom} className="block w-full"><img src={`g/${e.id}-${i + 1}.webp`} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-[0_8px_18px_rgba(0,0,0,.4)]" /></PhotoEntiere>
              <figcaption className="mt-1 text-[10px] leading-tight texte-doux">{credit(c)}</figcaption>
              <NotePhoto src={`g/${e.id}-${i + 1}.webp`} />
            </figure>
          ))}
        </div>
      ) : null}
      {/* L'essentiel, tout de suite : le cri, ce qu'il mange, où il vit, son poids. Le reste est rangé dans des volets à ouvrir. */}
      <p className="mt-5 text-center font-display text-2xl text-[#f3d48a]">L'essentiel</p>
      <dl className="mt-2 space-y-3">
        <Rubrique mot="cri">
          {CRIS.has(e.id) ? (<><audio controls preload="none" src={`s/${e.id}.webm`} className="mt-2 w-full" /><p className="mt-1 text-xs">{credit(CREDITS[e.id])}</p>{VERIFIES.has(e.id) ? <p className="mt-1 text-xs font-extrabold">Cri vérifié : enregistrement d'archive scientifique.</p> : <p className="mt-1 text-xs font-extrabold text-[#8d4e1f]">Pas encore vérifié : on entend peut-être d'autres animaux derrière.</p>}</>) : <p className="font-display text-3xl">NC <span className="font-sans text-base font-extrabold">non connu</span></p>}
        </Rubrique>
        <Rubrique mot="regime" picto={regime ? <span className="grid size-11 place-items-center rounded-full bg-white text-2xl shadow-[0_0_0_3px_#b5562a]">{EMOJI_REGIME[e.regime ?? vie?.regime ?? regimeEstime?.t ?? ""] ?? "🍽️"}</span> : undefined}>
          <div className="font-display text-2xl">{regime ? (regimeEstime ? `Sans doute ${regime.nom.toLowerCase()}` : regime.nom) : "Mal connu."}</div>
          {regimeEstime ? <NoteEstimation est={regimeEstime} /> : null}
          {regime ? <div className="mt-1"><Texte>{regime.explique}</Texte></div> : null}
          {vie?.mange ?? e.mange ? <div className="mt-2"><Mot id="alimentation" /> : <Texte>{(vie?.mange ?? e.mange)!}</Texte></div> : null}
        </Rubrique>
        {e.milieu ? (
          <Rubrique mot="milieu" picto={<span className="grid size-11 place-items-center rounded-full text-white shadow-[0_0_0_3px_#fff]" style={{ background: habitats.principal.accent }}><habitats.principal.Icone className="size-6" /></span>}>
            <div className="flex flex-wrap gap-2">
              {[habitats.principal, ...habitats.autres].map((h, i) => (
                <span key={h.id} className="inline-flex items-center gap-1.5 rounded-full py-1 pl-1 pr-3 font-extrabold" style={{ background: `linear-gradient(90deg, ${h.c2}, ${h.c1})` }}>
                  <span className="grid size-7 place-items-center rounded-full text-white" style={{ background: h.accent }}><h.Icone className="size-4" /></span>
                  {i === 0 ? `Surtout : ${h.nom.toLowerCase()}` : `Aussi : ${h.nom.toLowerCase()}`}
                </span>
              ))}
            </div>
            <p className="mt-1 text-xs">D'après COMBINE{habitats.autres.length ? " et PHYLACINE" : ""}.</p>
          </Rubrique>
        ) : <BlocValeur mot="milieu" v={valeur("milieu", e.milieu)} />}
        {grande ? (<><Bloc mot="male" texte={grande.male} /><Bloc mot="femelle" texte={grande.femelle} /><Bloc mot="dimorphisme" texte={grande.difference} /></>) : <BlocValeur mot="masse" v={valeur("masse", e.masse)}>{comparerPoids(e.masse ?? est.masse?.t) ? <p className="mt-1 text-sm font-extrabold text-[#8d4e1f]">{comparerPoids(e.masse ?? est.masse?.t)}</p> : null}</BlocValeur>}
      </dl>
      <p className="mt-5 text-center font-display text-2xl text-[#f3d48a]">En savoir plus</p>
      <p className="text-center text-sm texte-doux">Touche un titre pour l'ouvrir.</p>
      <div className="mt-2 space-y-3">
        <Volet titre="Où il vit dans le monde" picto="repartition">
          <dl>
        <Rubrique mot="repartition" picto={<MiniGlobe pays={e.pays ?? []} className="size-11" />}><Texte>{vie?.ou ?? e.ou}</Texte>{e.pays?.length || ilesDe(e.ou).length ? <div className="mt-2"><CarteMonde pays={e.pays ?? []} ou={e.ou} /><p className="mt-1 text-xs">Pays en or, petites îles en point doré : d'après la Mammal Diversity Database.</p></div> : null}</Rubrique>
          </dl>
        </Volet>
        <Volet titre="Ses bébés et sa durée de vie" picto="portee">
          <dl className="space-y-3">
        <BlocValeur mot="portee" v={valeur("portee", vie?.bebes ?? e.portee)} />
        <BlocValeur mot="gestation" v={valeur("gestation", vie?.gestation ?? e.gestation)} />
        <BlocValeur mot="longevite" v={valeur("longevite", grande?.vie ?? e.longevite)} />
          </dl>
        </Volet>
        <Volet titre="Est-il menacé ?" picto="statut">
          <dl>
        <Rubrique mot="statut" picto={<span className="grid size-11 place-items-center rounded-full text-white" style={{ background: statutDe(e.statut).couleur }}><LuShield className="size-6" /></span>}>
          <span className="font-extrabold" style={{ color: statutDe(e.statut).couleur }}>{statutDe(e.statut).court}</span> <span className="text-sm">({e.statut ?? "Non évalué"})</span>
        </Rubrique>
          </dl>
        </Volet>
        {autre ? (
          <Volet titre="Ce qu'il faut savoir" picto="savoir">
        <section className="mt-4 space-y-3" aria-label="Ce qu'il faut savoir">
          {autre.extras.map((x) => (
            <div key={x.titre} className="carte-nuit rounded-3xl px-4 py-3">
              <p className="font-display text-xl text-[#f3d48a]">{x.titre}</p>
              <p className="mt-1 leading-relaxed"><Texte>{x.texte}</Texte></p>
            </div>
          ))}
        </section>
          </Volet>
        ) : null}
        {WIKI[e.id] ? (
          <Volet titre="Ce qu'en dit Wikipédia" picto="wiki">
        <section className="carte-nuit mt-4 rounded-3xl px-4 py-3">
          <p className="font-display text-lg text-[#f3d48a]">Ce qu'en dit Wikipédia</p>
          <p className="mt-1 leading-relaxed">{WIKI[e.id].texte}</p>
          <p className="mt-1 text-[11px] texte-doux">Extrait de l'article « {WIKI[e.id].titre} », Wikipédia en français, licence CC BY-SA.</p>
        </section>
          </Volet>
        ) : null}
        <Volet titre="Ses ancêtres" picto="ancetres">
          <CheminEvolution id={e.id} nom={e.nom} />
        </Volet>
        <Volet titre="Vidéos" picto="videos">
          <Videos id={e.id} nom={e.nom} latin={e.latin} />
        </Volet>
        <Volet titre="Son voyage suivi par GPS" picto="gps">
          <dl>
        <Rubrique mot="gps" titre={<span className="font-extrabold">Suivi GPS</span>}>
          <VoyageGps id={e.id} latin={e.latin} />
        </Rubrique>
          </dl>
        </Volet>
      </div>
      <p className="mx-auto mt-4 max-w-sm text-center text-sm texte-doux">{autre ? "Pas un mammifère. Les chiffres viennent de sources publiées (Vikidia, Futura, articles scientifiques) : quand on n'est pas sûr, c'est écrit « mal connu »." : "Classement : Mammal Diversity Database."} Les chiffres sont des mesures publiées. « Estimé » veut dire calculé d’après les espèces cousines, avec l’écart entre elles en pourcentage. « Mal connu » : ni mesure, ni estimation fiable.</p>
    </Racine>
  );
}

/** Un volet fermé : on touche son titre pour l'ouvrir. Rien n'est enlevé de la fiche, tout est juste rangé. */
function Volet({ titre, picto, children }: { titre: string; picto: string; children: React.ReactNode }) {
  return (
    <details className="volet-fiche carte-nuit rounded-3xl px-3 py-2">
      <summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 font-display text-xl text-[#f3d48a]">
        <Picto mot={picto} />
        <span className="flex-1">{titre}</span>
        <LuChevronDown className="volet-fleche size-6 shrink-0 transition-transform" aria-hidden="true" />
      </summary>
      <div className="pb-2 pt-2">{children}</div>
    </details>
  );
}

/** Un pictogramme par rubrique, pour repérer l'information d'un coup d'œil. */
const PICTOS: Record<string, { icone: IconType; couleur: string }> = {
  repartition: { icone: LuMapPin, couleur: "#2f7d6d" },
  regime: { icone: LuUtensils, couleur: "#b5562a" },
  milieu: { icone: LuTreePine, couleur: "#3f7f2f" },
  portee: { icone: LuBaby, couleur: "#8a5a10" },
  gestation: { icone: LuCalendarHeart, couleur: "#7a4fd0" },
  masse: { icone: LuScale, couleur: "#c0161b" },
  male: { icone: LuScale, couleur: "#2f5fa8" },
  femelle: { icone: LuScale, couleur: "#c2457a" },
  dimorphisme: { icone: LuUsers, couleur: "#7a4fd0" },
  longevite: { icone: LuHourglass, couleur: "#8a5a10" },
  statut: { icone: LuShieldCheck, couleur: "#2f7d6d" },
  cri: { icone: LuEar, couleur: "#b5562a" },
  gps: { icone: LuSatellite, couleur: "#2f5fa8" },
  savoir: { icone: LuSparkles, couleur: "#7a4fd0" },
  wiki: { icone: LuBookOpen, couleur: "#8a5ad8" },
  ancetres: { icone: LuTreePine, couleur: "#3f7f2f" },
  videos: { icone: LuPlay, couleur: "#c0161b" },
};

function Picto({ mot, special }: { mot: string; special?: React.ReactNode }) {
  if (special) return <span className="grid size-11 shrink-0 place-items-center" aria-hidden="true">{special}</span>;
  const p = PICTOS[mot];
  if (!p) return null;
  const Icone = p.icone;
  return (
    <span className="grid size-11 shrink-0 place-items-center rounded-2xl text-white shadow-[inset_0_-3px_0_rgba(0,0,0,.18)]" style={{ background: p.couleur }} aria-hidden="true">
      <Icone className="size-6" />
    </span>
  );
}

/** Une rubrique de fiche : le pictogramme à gauche, le vrai mot, puis le texte. */
function Rubrique({ mot, titre, picto, children }: { mot: string; titre?: React.ReactNode; picto?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex gap-3 rounded-3xl bg-card px-3 py-3">
      <Picto mot={mot} special={picto} />
      <div className="min-w-0 flex-1">
        <dt className="text-sm">{titre ?? <Mot id={mot} />}</dt>
        <dd className="mt-0.5 leading-relaxed">{children}</dd>
      </div>
    </div>
  );
}

function BlocValeur({ mot, v, children }: { mot: string; v: { texte: string; note?: Estimation }; children?: React.ReactNode }) {
  return (
    <Rubrique mot={mot}>
      <Texte>{v.texte}</Texte>
      {v.note ? <NoteEstimation est={v.note} /> : null}
      {children}
    </Rubrique>
  );
}

function Bloc({ mot, texte, children }: { mot: string; texte: string; children?: React.ReactNode }) {
  return (
    <Rubrique mot={mot}>
      <Texte>{texte}</Texte>
      {children}
    </Rubrique>
  );
}

function Inconnue() {
  return <main className="mx-auto max-w-xl px-4 py-10 text-center"><p className="titre-or text-3xl">Cette page n'existe pas.</p><a href="#/mammiferes" className="mt-4 inline-block rounded-2xl bg-card px-5 py-3 font-extrabold">Retour</a></main>;
}
