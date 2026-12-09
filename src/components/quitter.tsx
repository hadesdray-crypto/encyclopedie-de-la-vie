import { proposerDeQuitter, quitterVraiment, useQuitterOuverte } from "@/lib/quitter";

/** La fenêtre « Quitter l'application ? » (même style que la fenêtre de mise à jour). */
export function Quitter() {
  const ouverte = useQuitterOuverte();
  if (!ouverte) return null;
  return (
    <div className="fixed inset-0 z-[300] grid place-items-center bg-[#0b0820]/80 px-6 backdrop-blur-sm">
      <div role="dialog" aria-modal="true" aria-labelledby="quitter-titre" className="arrivee w-full max-w-sm rounded-[2rem] border-2 border-[#e8c98a] bg-[#24123f] px-5 py-6 text-center shadow-[0_0_40px_rgba(160,110,255,.6)]">
        <p id="quitter-titre" className="font-display text-2xl text-[#f3d48a]">Quitter l'application ?</p>
        <p className="mt-2 text-base">Tu veux fermer l'encyclopédie ?</p>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <button type="button" onClick={() => proposerDeQuitter(false)} className="rounded-2xl bg-card py-3 font-extrabold">
            Rester
          </button>
          <button type="button" onClick={quitterVraiment} className="bouton-bois rounded-2xl py-3 font-display text-lg">
            Quitter
          </button>
        </div>
      </div>
    </div>
  );
}
