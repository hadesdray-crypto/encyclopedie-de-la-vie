// La porte de l'école : tant que les minutes d'exercice du jour ne sont pas faites, l'encyclopédie attend.
// Léonie choisit elle-même par quoi commencer (séance du jour, ses tables, ses cours) : avoir le choix
// rend une obligation plus facile à accepter. Un adulte peut ouvrir sans exercice (code du Coin des parents).
import { useEffect, useState } from "react";
import { PlumeDessin, type Caractere } from "@/components/plume-dessin";
import { PorteParents } from "@/components/porte-parents";
import { voixPossible } from "@/components/voix";
import { dire, taire } from "@/lib/parole";
import { plumeDit, plumeFete, usePlume, type Presence } from "@/lib/plume";
import { sons } from "@/lib/sons";
import { ouvrirSansExercice, quandOuvert, useVerrou } from "@/lib/verrou-ecole";

const CARACTERE: Record<Presence, Caractere> = { discrete: 1, presente: 2, etudiante: 3, passionnee: 4, repos: 0 };
// Les pages qui restent ouvertes : l'école, le carnet, et les réglages des grandes personnes (Options → Grandes personnes).
const LIBRES = ["/ecole", "/profil"];

function phrase(minutes: number, faites: number) {
  if (faites <= 0) return `Bonjour princesse Léonie ! Avant d'explorer, on entraîne notre cerveau ${minutes} minutes. Un cerveau, c'est comme un muscle : plus on s'entraîne, plus il devient fort. Ensuite, toute l'encyclopédie est à toi !`;
  const reste = Math.max(1, Math.ceil(minutes - faites / 60));
  return `Tu as déjà travaillé ${Math.floor(faites / 60)} minute${faites >= 120 ? "s" : ""} aujourd'hui. Encore ${reste} minute${reste > 1 ? "s" : ""} et l'encyclopédie s'ouvre !`;
}

export function PorteEcole({ chemin, params }: { chemin: string; params: URLSearchParams }) {
  const v = useVerrou();
  const { presence } = usePlume();
  const libre = LIBRES.some((p) => chemin === p || chemin.startsWith(`${p}/`)) || (chemin === "/options" && params.get("s") === "parents");
  const montrer = v.ferme && !libre;
  const minutes = v.requises / 60;

  // Les minutes viennent d'être faites : Plume félicite (le travail, pas « l'intelligence »).
  useEffect(
    () =>
      quandOuvert(() => {
        const t = `Bravo princesse Léonie ! Tes ${minutes} minutes d'entraînement sont faites. Tu as travaillé, ton cerveau a grandi : l'encyclopédie est ouverte ! Tu peux continuer si tu veux.`;
        sons.victoire();
        plumeFete();
        plumeDit(t, 7000);
        if (voixPossible()) dire(t);
      }),
    [minutes],
  );

  useEffect(() => {
    if (!montrer || !voixPossible()) return;
    const t = window.setTimeout(() => dire(phrase(minutes, v.faites)), 700);
    return () => {
      window.clearTimeout(t);
      taire();
    };
  }, [montrer]);

  if (!montrer) return null;
  return <Porte presence={presence} minutes={minutes} faites={v.faites} />;
}

function Porte({ presence, minutes, faites }: { presence: Presence; minutes: number; faites: number }) {
  const [adulte, setAdulte] = useState(false);
  const pc = Math.round((faites / (minutes * 60)) * 100);
  const texte = phrase(minutes, faites);
  return (
    <div role="dialog" aria-modal="true" aria-label="L'entraînement du jour" className="fixed inset-0 z-[55] overflow-y-auto bg-[radial-gradient(circle_at_50%_25%,#3a2470,#120c2c_70%)] px-5 pb-10 pt-6 text-center text-[#fff3d0]">
      <div className="mx-auto max-w-sm">
        <div className="mx-auto size-36">
          <PlumeDessin caractere={CARACTERE[presence]} anim="coucou" className="size-full drop-shadow-[0_10px_18px_rgba(0,0,0,.5)]" />
        </div>
        <p className="titre-or mt-2 font-display text-[1.9rem] leading-tight">L'entraînement du jour</p>
        <p className="mt-2 text-[17px] font-bold leading-snug">{texte}</p>
        {voixPossible() ? (
          <button type="button" onClick={() => dire(texte)} className="mt-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-extrabold">Écouter Plume</button>
        ) : null}
        <div className="mt-4 h-4 overflow-hidden rounded-full bg-white/10" aria-label={`${pc} % de l'entraînement du jour`}>
          <div className="h-full rounded-full bg-[linear-gradient(90deg,#f3d48a,#ff9f43)] transition-all" style={{ width: `${pc}%` }} />
        </div>
        <p className="mt-1 text-sm font-extrabold text-[#f3d48a]">{Math.floor(faites / 60)} min sur {minutes}</p>

        <p className="mt-5 font-display text-xl">Par quoi tu commences ?</p>
        <div className="mt-2 grid gap-2.5">
          <a href="#/ecole?mode=seance" className="bouton-jeu block rounded-[1.2rem] px-4 py-3 font-display text-xl">La séance du jour</a>
          <a href="#/ecole?mode=tables" className="block rounded-[1.2rem] px-4 py-3 font-display text-xl text-white" style={{ background: "linear-gradient(160deg,#4fb6ff,#2a5fa8)" }}>Mes tables de multiplication</a>
          <a href="#/ecole?mode=cours" className="block rounded-[1.2rem] px-4 py-3 font-display text-xl text-white" style={{ background: "linear-gradient(160deg,#c9a4ff,#6a3fc0)" }}>Mes cours de l'école</a>
        </div>
        <p className="mt-3 text-xs font-bold text-[#d9c7ff]">Le temps compte quand tu réponds aux questions.</p>

        <div className="mt-8 rounded-2xl bg-white/5 px-3 py-3 text-sm text-left text-[#fff3d0]">
          {!adulte ? (
            <button type="button" onClick={() => setAdulte(true)} className="mx-auto block font-extrabold underline">Pour un adulte</button>
          ) : (
            <PorteParents titre="Pour un adulte">
              <button type="button" onClick={ouvrirSansExercice} className="bouton-bois w-full rounded-full py-2.5 font-extrabold">Ouvrir sans exercice aujourd'hui</button>
              <a href="#/options?s=parents" className="mt-2 block text-center font-extrabold underline">Régler l'entraînement (Options → Grandes personnes)</a>
            </PorteParents>
          )}
        </div>
      </div>
    </div>
  );
}
