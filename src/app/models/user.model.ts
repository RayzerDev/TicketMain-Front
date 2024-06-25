export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  email_verified_at: string;
  created_at: string;
  updated_at: string;
  jwtToken: string;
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
