// La fenêtre « Nouveau pouvoir ! » : ce que Léonie vient d'apprendre et ce qu'elle peut en faire.
// Puis Plume lui demande à quoi ça va lui servir : trouver soi-même l'utilité motive plus que se l'entendre dire.
import { useEffect, useState } from "react";
import { voixPossible } from "@/components/voix";
import { dire, taire } from "@/lib/parole";
import { plumeFete } from "@/lib/plume";
import { sons } from "@/lib/sons";
import { USAGES, abonnerPouvoirs, mesPouvoirs, montre, noterUsage, prochainAMontrer, type Pouvoir } from "@/lib/pouvoirs";

export function NouveauPouvoir() {
  const [p, setP] = useState<Pouvoir | null>(prochainAMontrer);
  useEffect(() => abonnerPouvoirs(() => setP(prochainAMontrer())), []);
  useEffect(() => {
    if (!p) return;
    sons.victoire();
    plumeFete();
    if (voixPossible()) {
      const t = window.setTimeout(() => dire(`Nouveau pouvoir, princesse Léonie ! ${p.texte} Et toi, à quoi ça va te servir ?`), 500);
      return () => window.clearTimeout(t);
    }
  }, [p?.id]);
  if (!p) return null;
  const choisir = (u: string) => {
    taire();
    noterUsage(p.id, u);
    montre();
  };
  return (
    <div role="dialog" aria-modal="true" aria-label="Nouveau pouvoir" className="fixed inset-0 z-[62] grid place-items-center overflow-y-auto bg-[#0b0820]/85 px-5 py-6">
      <div className="apparait w-full max-w-sm rounded-[1.8rem] bg-[linear-gradient(160deg,#fff3d0,#f3d48a)] px-5 py-5 text-center text-[#2a1650] shadow-[0_0_40px_rgba(243,212,138,.5)]">
        <p className="font-display text-3xl">Nouveau pouvoir !</p>
        <p className="mt-1 font-display text-xl">{p.titre}</p>
        <p className="mt-3 font-bold leading-snug">{p.texte}</p>
        <p className="mt-4 font-display text-lg">Et toi, à quoi ça va te servir ?</p>
        <div className="mt-2 grid gap-2">
          {[...USAGES, "Je ne sais pas encore"].map((u) => (
            <button key={u} type="button" onClick={() => choisir(u)} className="rounded-full bg-[#2a1650] px-4 py-2.5 font-extrabold text-[#f3d48a]">{u}</button>
          ))}
        </div>
        <p className="mt-3 text-xs font-bold">Il est rangé dans ton livre des pouvoirs, à l'école de Plume.</p>
      </div>
    </div>
  );
}

/** Le livre des pouvoirs (page de l'école). */
export function LivrePouvoirs() {
  const [liste, setListe] = useState(mesPouvoirs);
  useEffect(() => abonnerPouvoirs(() => setListe(mesPouvoirs())), []);
  if (!liste.length)
    return <p className="mt-4 rounded-2xl bg-white/10 px-4 py-3 text-center font-bold">Ton livre est encore vide. Chaque chose bien apprise (une table par cœur, une leçon bien sue) y ajoute un pouvoir, avec ce qu'il te permet de faire dans la vraie vie.</p>;
  return (
    <ul className="mt-3 space-y-2.5">
      {liste.map((p) => (
        <li key={p.id} className="rounded-[1.3rem] bg-card px-4 py-3 text-[#2a1c14]">
          <p className="font-display text-xl">{p.titre}</p>
          <p className="mt-1 text-sm font-bold leading-snug">{p.texte}</p>
          {p.usage && p.usage !== "Je ne sais pas encore" ? <p className="mt-1 text-xs font-extrabold text-[#8d4e1f]">Ça va me servir : {p.usage.toLowerCase()}.</p> : null}
          {voixPossible() ? <button type="button" onClick={() => dire(`${p.titre}. ${p.texte}`)} className="mt-1 text-xs font-extrabold underline">Écouter</button> : null}
        </li>
      ))}
    </ul>
  );
}
