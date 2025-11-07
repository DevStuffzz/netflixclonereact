export interface Movie {
  id: number;
  title: string;
  description: string;
  backdropPath: string;
  posterPath: string;
  releaseDate: string;
  voteAverage: number;
  genreIds: number[];
  adult: boolean;
  originalLanguage: string;
  originalTitle: string;
  popularity: number;
  video: boolean;
  voteCount: number;
  runtime?: number;
  genres?: Genre[];
  overview?: string;
  tagline?: string;
  trailer?: string;
}

export interface Genre {
  id: number;
  name: string;
}

export interface MovieCategory {
  title: string;
  movies: Movie[];
}

export interface ApiResponse {
  page: number;
  results: Movie[];
  totalPages: number;
  totalResults: number;
}