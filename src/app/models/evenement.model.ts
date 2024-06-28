import {ANONYMOUS_LIEU, Lieu} from "./lieu.model";
import {Artiste} from "./artiste.model";
import {ANONYMOUS_PRIX, Prix} from "./prix.model";
export interface Evenement {
  id: number;
  titre: string;
  type: string;
  description: string;
  date_event: string;
  lieu: Lieu;
  artistes: Artiste[];
  prix: Prix[];
}

export interface EvenementUpdate {
  id: number;
  titre: string;
  type: string;
  description: string;
  date_event: string;
  lieu_id: number;
  artistes: [number, number][];
  prix?: { categorie: string, nombre: number, valeur: number }[];
}

export const ANONYMOUS_EVENEMENT: Evenement = {
  id: -1,
  titre: '',
  type: '',
  description: '',
  date_event: '',
  lieu: ANONYMOUS_LIEU,
  artistes: [],
  prix: [ANONYMOUS_PRIX]
}

export const TYPES_EVENEMENT = [
  "THEATRE",
  "CONCERT",
  "FESTIVAL",
  "CINEMA",
  "COMPETITION",
]
