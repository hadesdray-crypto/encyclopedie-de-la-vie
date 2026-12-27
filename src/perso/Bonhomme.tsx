// Un bonhomme dessiné (ou Épi) qui respire, cligne des yeux, bouge les mains et parle avec la bouche.
import { useMemo } from "react";
import { figure, type Look } from "./figure";
import { lookDe } from "./looks";

export function Bonhomme({ qui, taille, buste = false, parle = false, joie = false, look, className = "" }: { qui: string; taille: number; buste?: boolean; parle?: boolean; joie?: boolean; look?: Look; className?: string }) {
  const l = look ?? lookDe(qui);
  const html = useMemo(() => (qui === "se" && !look ? epi(taille) : figure(l, { taille, buste, nom: qui })), [qui, taille, buste, JSON.stringify(l)]);
  return <div data-who={qui} className={className}><div className={`mfw ${parle ? "talk" : ""} ${joie ? "cheer" : ""}`} dangerouslySetInnerHTML={{ __html: html }} /></div>;
}

/** Épi, l'épi d'orge, avec des bras, des mains et une bouche qui parle. */
function epi(t: number) {
  const grains = Array.from({ length: 10 }, (_, i) => { const k = Math.floor(i / 2), g = i % 2 === 0, x = g ? 70 : 110, y = 40 + k * 22; return `<ellipse cx="${x}" cy="${y}" rx="17" ry="12" transform="rotate(${g ? -38 : 38} ${x} ${y})" fill="#E8BC62" stroke="#9A6B25" stroke-width="3"/>`; }).join("");
  const bras = (x: number, cls: string, dir: number) => `<g class="arm ${cls}" style="transform-origin:${x}px 120px"><path d="M${x} 120 Q${x + dir * 22} 140 ${x + dir * 26} 166" stroke="#8C9A3A" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="${x + dir * 26}" cy="170" r="9" fill="#F0CB78" stroke="#9A6B25" stroke-width="2.4"/><path d="M${x + dir * 20} 176 v6 M${x + dir * 26} 178 v6 M${x + dir * 32} 176 v6" stroke="#F0CB78" stroke-width="4" stroke-linecap="round"/></g>`;
  return `<svg class="mfig" viewBox="0 0 180 214" width="${t}" height="${(t * 214) / 180}" role="img" aria-label="Épi">
    <g stroke="#B88A3A" stroke-width="3" stroke-linecap="round" fill="none"><path d="M66 32 L36 0"/><path d="M80 24 L72 0"/><path d="M100 24 L108 0"/><path d="M114 32 L144 0"/><path d="M62 54 L22 24"/><path d="M118 54 L158 24"/></g>
    <path d="M90 150 C 90 170, 88 190, 86 214" stroke="#8C9A3A" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M88 178 C 108 170, 122 180, 128 196 C 112 194, 100 188, 88 178 Z" fill="#9DAA45"/>
    <g class="torso">${bras(68, "armL", -1)}${bras(112, "armR", 1)}${grains}
    <g class="headg"><ellipse cx="90" cy="88" rx="28" ry="44" fill="#F0CB78" stroke="#9A6B25" stroke-width="3"/>
      <ellipse cx="79" cy="78" rx="8" ry="9" fill="#fff"/><ellipse cx="101" cy="78" rx="8" ry="9" fill="#fff"/>
      <g class="pup"><circle cx="80" cy="80" r="4.6" fill="#3B2616"/><circle cx="102" cy="80" r="4.6" fill="#3B2616"/></g>
      <ellipse class="lid" cx="79" cy="78" rx="8.5" ry="9.5" fill="#F0CB78"/><ellipse class="lid" cx="101" cy="78" rx="8.5" ry="9.5" fill="#F0CB78"/>
      <g class="brows"><path d="M70 64 L85 67" stroke="#7a5420" stroke-width="3" stroke-linecap="round"/><path d="M110 64 L95 67" stroke="#7a5420" stroke-width="3" stroke-linecap="round"/></g>
      <circle cx="70" cy="96" r="5" fill="#E58C6A" opacity=".55"/><circle cx="110" cy="96" r="5" fill="#E58C6A" opacity=".55"/>
      <g class="m-static"><path d="M80 98 Q90 107 100 98" stroke="#3B2616" stroke-width="3.4" fill="none" stroke-linecap="round"/></g>
      <g class="m-open"><path d="M79 96 Q79 114 90 114 Q101 114 101 96Z" fill="#5a2019"/><ellipse cx="90" cy="110" rx="6.5" ry="3" fill="#e7806f"/></g>
    </g></g></svg>`;
}
