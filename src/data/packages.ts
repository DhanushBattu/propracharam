export interface Plan {
  id: string;
  name: string;
  reels: number;
  posters: number;
  photos: number;
  films: number;
  social: boolean;
  /** Shown beside the commercial. */
  filmNote?: string;
}

export const PLANS: Plan[] = [
  { id: "basic", name: "Basic", reels: 4, posters: 4, photos: 25, films: 0, social: false },
  { id: "growth", name: "Growth", reels: 6, posters: 5, photos: 30, films: 1, social: false },
  {
    id: "premium", name: "Premium", reels: 8, posters: 6, photos: 30, films: 1, social: true,
    filmNote: "or an extra reel if you don’t need one",
  },
];
