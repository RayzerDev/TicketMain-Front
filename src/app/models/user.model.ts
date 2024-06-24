export interface User {
  id: number;
  email: string;
  nom: string;
  prenom: string;
  adresse: string;
  ville: string;
  code_postal: string;
  password: string;
  role: string
  token: string;
}

export const ANONYMOUS_USER: User = {
  id: 0,
  email: '',
  nom: '',
  prenom: '',
  adresse: '',
  ville: '',
  code_postal: '',
  password: '',
  role: '',
  token: ''
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  nom: string;
  prenom: string;
  adresse: string;
  ville: string;
  code_postal: string;
  password: string;
}
