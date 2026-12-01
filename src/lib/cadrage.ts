// Cadrage sur la tête : quand une photo est coupée pour remplir un cadre (rond, carré, carte),
// on garde la tête de l'animal dans le cadre au lieu du centre de la photo.
// Les positions viennent de la vérification de toutes les photos (src/data/cadrages.json : "x y" en %).
import cadrages from "@/data/cadrages.json";

const C = cadrages as Record<string, string>;

/** Chemin public d'une photo (« m/1000001.webp ») à partir de son adresse complète. */
function cle(src: string) {
  const m = /(?:^|\/)((?:m|g|chiens|oiseaux\/p|fiches|evo)\/[^/?#]+)(?:[?#].*)?$/.exec(src);
  return m ? m[1] : "";
}

/** Position à donner à object-position pour garder la tête dans le cadre (ou undefined). */
export function positionTete(src: string | undefined | null) {
  if (!src) return undefined;
  const p = C[cle(src)] ?? C[src];
  return p ? p.split(" ").map((v) => v + "%").join(" ") : undefined;
}

/** Partout dans l'application : chaque image coupée (object-cover) est recalée sur la tête dès qu'elle s'affiche. */
export function demarrerCadrage() {
  document.addEventListener(
    "load",
    (e) => {
      const img = e.target;
      if (!(img instanceof HTMLImageElement) || img.style.objectPosition) return;
      const p = positionTete(img.getAttribute("src"));
      if (p && getComputedStyle(img).objectFit === "cover") img.style.objectPosition = p;
    },
    true,
  );
}
