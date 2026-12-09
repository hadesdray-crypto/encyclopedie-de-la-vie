// Le Coin des parents s'ouvre seulement avec le code des grands (6 chiffres, voir code-grands.ts).
// Pas de « code oublié », pas de question de secours. Une fois le code donné, le coin reste ouvert 10 minutes.
import { bonCodeGrands } from "@/lib/code-grands";

const CLE_OUVERT = "leonie-parents-ouvert-jusqua";

export async function verifierCode(code: string) {
  if (await bonCodeGrands(code)) {
    ouvrirPourUnTemps();
    return true;
  }
  return false;
}
function ouvrirPourUnTemps() {
  try { sessionStorage.setItem(CLE_OUVERT, String(Date.now() + 10 * 60 * 1000)); } catch { /* rien */ }
}
export function fermerCoin() {
  try { sessionStorage.removeItem(CLE_OUVERT); } catch { /* rien */ }
}
export const coinOuvert = () => {
  try { return Number(sessionStorage.getItem(CLE_OUVERT) ?? 0) > Date.now(); } catch { return false; }
};

/** Le mode développeur s'allume avec le même code des grands. */
export const verifierCodeDev = (code: string) => bonCodeGrands(code);
