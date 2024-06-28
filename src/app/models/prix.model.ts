export interface Prix {
  categorie: string;
  nombre: number;
  valeur: number;
  evenement_id: number;
  places_restantes: number;
}

export const ANONYMOUS_PRIX: Prix = {
  categorie: '',
  nombre: 0,
  valeur: 0,
  evenement_id: -1,
  places_restantes: 0
}
