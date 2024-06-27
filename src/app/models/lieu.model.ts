export interface Lieu {
  id: number;
  nom: string;
  adresse: string;
  ville: string;
  lat: number;
  long: number;
}

export const ANONYMOUS_LIEU: Lieu = {
  id: -1,
  nom: '',
  adresse: '',
  ville: '',
  lat: 0,
  long: 0
}
