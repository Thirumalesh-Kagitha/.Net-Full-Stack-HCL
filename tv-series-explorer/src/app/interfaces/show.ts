export interface Show {
  id: number;
  name: string;
  image: {
    medium: string;
    original: string;
  } | null;
  language: string | null;
  genres: string[];
  rating: {
    average: number | null;
  } | null;
  runtime: number | null;
  status: string | null;
  premiered: string | null;
  officialSite: string | null;
  summary: string | null;
}

export interface SearchResult {
  score: number;
  show: Show;
}
