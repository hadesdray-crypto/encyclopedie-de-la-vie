// Toutes les compétences de l'école de Plume, enregistrées une fois.
import { enregistrerCompetences } from "@/lib/ecole";
import { COMP_MATHS } from "@/data/ecole/maths";
import { COMP_FRANCAIS } from "@/data/ecole/francais";
import { COMP_ANGLAIS } from "@/data/ecole/anglais-comp";
import { COMP_ECRITURE } from "@/data/ecole/ecriture";

enregistrerCompetences([...COMP_MATHS, ...COMP_FRANCAIS, ...COMP_ANGLAIS, ...COMP_ECRITURE]);
export {};
