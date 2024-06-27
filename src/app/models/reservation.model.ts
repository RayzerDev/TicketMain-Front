export interface Reservation {
  id: number;
  date_res: string;
  nb_billets: number;
  montant: number;
  statut: string;
  evenement_id: number;
  client_id: number;
}

export const ANONYMOUS_RESERVATION: Reservation = {
  id: -1,
  date_res: '',
  nb_billets: 0,
  montant: 0,
  statut: '',
  evenement_id: -1,
  client_id: -1
}
