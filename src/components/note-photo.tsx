// Petits messages autour des photos : « il dort », « c'est un fossile », « animal de musée »,
// et « on le trouve moche, mais il est très utile ». Les photos ont été vérifiées une par une.
import notes from "@/data/photos-notes.json";
import utiles from "@/data/utiles.json";

const NOTES = notes as Record<string, string>;
const UTILES = utiles as Record<string, { texte: string; sources: string[] }>;

const TEXTES: Record<string, string> = {
  dort: "Il n'est pas mort : il dort ou il se repose.",
  squelette: "Ce sont ses os (squelette ou fossile) : c'est normal, c'est comme ça qu'on connaît les animaux d'autrefois.",
  specimen: "Animal de musée : c'est parfois la seule image d'un animal très rare ou disparu.",
  oeuf: "Son œuf.",
};

function cle(src: string) {
  const m = /(?:^|\/)((?:m|g|chiens|oiseaux\/p|fiches)\/[^/?#]+)(?:[?#].*)?$/.exec(src);
  return m ? m[1] : src;
}

export function texteNotePhoto(src: string | undefined) {
  if (!src) return undefined;
  const n = NOTES[cle(src)];
  return n ? TEXTES[n] : undefined;
}

/** Une ligne sous la photo, seulement si la photo en a besoin. */
export function NotePhoto({ src, className = "" }: { src: string | undefined; className?: string }) {
  const t = texteNotePhoto(src);
  if (!t) return null;
  return <p className={`mt-1 text-center text-[11px] font-extrabold text-[#f0d090] ${className}`}>{t}</p>;
}

/** « Tous les animaux sont utiles » : pour les animaux que certains trouvent moches. */
export function ToujoursUtile({ id }: { id: string }) {
  const u = UTILES[id];
  if (!u) return null;
  return (
    <div className="mx-auto mt-3 max-w-sm rounded-2xl bg-white/10 px-3 py-2 text-center text-sm leading-snug">
      <p className="font-extrabold text-[#f3d48a]">Tous les animaux sont utiles</p>
      <p className="mt-1">{u.texte}</p>
      <p className="mt-1 text-[10px] texte-doux">
        Sources :{" "}
        {u.sources.map((s, i) => (
          <a key={s} href={s} target="_blank" rel="noreferrer" className="underline">
            {i + 1}
            {i < u.sources.length - 1 ? " " : ""}
          </a>
        ))}
      </p>
    </div>
  );
}
