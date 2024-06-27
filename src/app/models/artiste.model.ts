export interface Artiste {
  id?: number;
  nom: string;
  genre: string;
  created_at?: string;
  updated_at?: string;
}

export const GENRES_ARTISTE = [
  "POP",
  "ROCK",
  "CLASSIQUE",
  "RAP",
  "FOLK",
  "SPORTIF",
  "COMEDIEN",
  "VARIETE"
];

export const ANONYMOUS_ARTISTE: Artiste = {
  nom: '',
  genre: ''
}
