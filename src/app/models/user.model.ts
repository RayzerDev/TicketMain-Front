import {Reservation} from "./reservation.model";

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  email_verified_at?: string;
  created_at?: string;
  updated_at?: string;
  jwtToken?: string;
  password?: string;
  confirmPassword?: string;
}

export const ANONYMOUS_USER: User = {
  id: -1,
  email: '',
  name: '',
  role: '',
  email_verified_at: '',
  created_at: '',
  updated_at: '',
  jwtToken: ''
}

export interface Client {
  id: number;
  nom: string;
  prenom: string;
  adresse: string;
  ville: string;
  code_postal: string;
  reservations: Reservation[];
}

export const ANONYMOUS_CLIENT: Client = {
  id: -1,
  nom: '',
  prenom: '',
  adresse: '',
  ville: '',
  code_postal: '',
  reservations: []
}

export interface ClientGestionnaire {
  client: Client,
  user: User
}

export const ANONYMOUS_CLIENT_GESTIONNAIRE: ClientGestionnaire = {
  client: ANONYMOUS_CLIENT,
  user: ANONYMOUS_USER
}

export interface LoginRequest {
  email: string;
  password: string;
}
