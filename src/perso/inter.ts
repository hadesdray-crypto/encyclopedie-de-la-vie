// Les réglages de chaque personnage (comme l'atelier de Footdex) : combien il parle, ce qu'il raconte,
// son caractère, s'il se promène, si on peut le lancer.
import { useEffect, useState } from "react";
export type Caractere = "naturel" | "joyeux" | "calme" | "grognon" | "farceur";
export type Inter = { parole: 0 | 1 | 2 | 3; raconte: "page" | "anecdotes" | "demande"; caractere: Caractere; promene: boolean; lancable: boolean };
export const INTER_DEPART: Inter = { parole: 1, raconte: "anecdotes", caractere: "naturel", promene: true, lancable: true };
const CLE = "civ-inter";
const ab = new Set<() => void>();
function tout(): Record<string, Partial<Inter>> { try { return JSON.parse(localStorage.getItem(CLE) || "{}"); } catch { return {}; } }
export function interDe(qui: string): Inter { return { ...INTER_DEPART, ...(tout()[qui] ?? {}) }; }
export function changerInter(qui: string, p: Partial<Inter>) { try { localStorage.setItem(CLE, JSON.stringify({ ...tout(), [qui]: { ...interDe(qui), ...p } })); } catch { /* rien */ } ab.forEach((f) => f()); }
export function useInter(qui: string) { const [v, setV] = useState(() => interDe(qui)); useEffect(() => { const f = () => setV(interDe(qui)); ab.add(f); f(); return () => { ab.delete(f); }; }, [qui]); return v; }
/** Tous les combien il parle tout seul (millisecondes), selon « Il parle ». */
export const ECART_PAROLE = [0, 120000, 55000, 22000];
/** Les phrases selon le caractère choisi (sinon, celles du personnage). */
export const PHRASES_CARACTERE: Record<Exclude<Caractere, "naturel">, { aie: string[]; coucou: string[]; avant: string[] }> = {
  joyeux: { aie: ["Ouille ! Ha ha, même pas mal !", "Wouhou ! On recommence ?"], coucou: ["Coucou ! Quelle belle journée !", "Oui ? Je suis tout content !"], avant: ["Oh, j'adore ça :", "Trop bien, écoute :"] },
  calme: { aie: ["Aïe… Ce n'est rien. Je me relève.", "Doucement, s'il te plaît."], coucou: ["Oui, je t'écoute.", "Prends ton temps."], avant: ["Écoute tranquillement :", "Voici une chose intéressante :"] },
  grognon: { aie: ["Pff ! Toujours sur moi !", "Grrr… Je vais me plaindre au roi !"], coucou: ["Quoi encore ?", "Mmmh. Qu'est-ce que tu veux ?"], avant: ["Bon, puisqu'il faut le dire :", "Pff… Écoute bien, je ne le répéterai pas :"] },
  farceur: { aie: ["Ha ! Raté, je n'ai rien senti ! … Aïe.", "Encore ! Non, je blague !"], coucou: ["Bouh ! Je t'ai fait peur ?", "Devine qui c'est ? C'est moi !"], avant: ["Tu ne vas pas me croire :", "Psst, un secret :"] },
};
/** Les anecdotes de chaque personnage (faits connus de l'histoire). */
export const ANECDOTES: Record<string, string[]> = {
  kubaba: ["À Sumer, on buvait la bière avec une longue paille, pour ne pas avaler les restes de grains.", "Une déesse protégeait la bière : Ninkasi. Un chant en son honneur décrit même comment la préparer.", "Dans la Liste royale sumérienne, je suis la seule femme à porter le titre de roi."],
  lunanna: ["L'écriture est née à Uruk, vers 3300 avant Jésus-Christ. Au début, elle servait surtout à compter.", "On écrivait avec un roseau taillé, pressé dans l'argile fraîche. Les traits ressemblent à des clous : c'est pour ça qu'on dit cunéiforme.", "L'école des scribes s'appelait la maison des tablettes. Les élèves étaient ses fils."],
  se: ["L'orge fait partie des toutes premières plantes cultivées, au Proche-Orient, il y a plus de dix mille ans.", "Avec l'orge, on faisait du pain et de la bière. Moi, je sers aux deux !", "À Sumer, beaucoup de travailleurs étaient payés en orge et en bière."],
  asu: ["Les médecins de Mésopotamie mettaient des plantes, du miel et même de la bière dans leurs remèdes.", "Il y avait deux sortes de soigneurs : l'asû, avec les remèdes, et l'âshipu, qui récitait des formules.", "Les lois de Hammurabi fixaient le prix des soins, et punissaient le médecin qui ratait une opération."],
  momie: ["Pour faire une momie, les Égyptiens séchaient le corps avec du natron, une sorte de sel.", "La momification pouvait durer environ soixante-dix jours.", "Les organes étaient rangés à part, dans des vases qu'on appelle des vases canopes."],
};
