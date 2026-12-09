// La porte du Coin des parents : seulement le code des grands à 6 chiffres. Aucun autre moyen d'entrer.
import { useState, type ReactNode } from "react";
import { coinOuvert, fermerCoin, verifierCode } from "@/lib/code-parents";
import { LONGUEUR_CODE } from "@/lib/code-grands";

export function PorteParents({ children, titre = "Coin des parents" }: { children: ReactNode; titre?: string }) {
  const [ouvert, setOuvert] = useState(coinOuvert);
  if (ouvert) {
    return (
      <div>
        {children}
        <button type="button" onClick={() => { fermerCoin(); setOuvert(false); }} className="bouton-bois mt-4 w-full rounded-2xl py-3 font-display text-lg">Fermer le coin des parents</button>
      </div>
    );
  }
  return <SaisieCodeGrands titre={titre} onOk={() => setOuvert(true)} />;
}

/** La case du code des grands (aussi utilisée par le temps d'écran). */
export function SaisieCodeGrands({ titre, onOk }: { titre: string; onOk: () => void }) {
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState("");
  const [attente, setAttente] = useState(false);
  async function valider() {
    if (code.length !== LONGUEUR_CODE || attente) return;
    setAttente(true);
    setMsg("");
    const ok = await verifierCode(code);
    setAttente(false);
    setCode("");
    if (ok) onOk();
    else setMsg("Ce n'est pas le bon code.");
  }
  return (
    <div className="rounded-2xl bg-white/5 px-3 py-4 text-center" role="group" aria-label={`${titre} : code`}>
      <p className="font-extrabold">{titre}</p>
      <p className="mt-1 text-sm">Écris le code des grands (6 chiffres).</p>
      <input inputMode="numeric" type="password" autoComplete="off" maxLength={LONGUEUR_CODE} value={code} onChange={(e) => { setCode(e.target.value.replace(/\D/g, "").slice(0, LONGUEUR_CODE)); setMsg(""); }} onKeyDown={(e) => e.key === "Enter" && void valider()}
        aria-label="Code des grands, 6 chiffres" className="mx-auto mt-3 block w-48 rounded-xl border border-[#a07a45] bg-white px-3 py-3 text-center text-2xl tracking-[0.5em] text-[#2a1c14]" />
      <button type="button" onClick={() => void valider()} disabled={code.length !== LONGUEUR_CODE || attente} className="bouton-bois mt-3 min-h-12 rounded-full px-6 font-extrabold disabled:opacity-50">{attente ? "Vérification…" : "Ouvrir"}</button>
      {msg ? <p className="mt-2 text-sm font-extrabold">{msg}</p> : null}
    </div>
  );
}
