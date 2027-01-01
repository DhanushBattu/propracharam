/** Real work only. Files live in public/work/. */
export interface Reel {
  name: string;
  what: string;
  cover: string;
  /** A few silent seconds that play on the page. */
  loop: string;
  /** The full reel with sound, loaded only when someone opens it. */
  video: string;
}

export interface Poster {
  name: string;
  image: string;
  width: number;
  height: number;
  alt: string;
}

export const REELS: Reel[] = [
  { name: "Miravo House", what: "Cafe reel", cover: "/work/miravo-house.webp", loop: "/work/miravo-house-loop.mp4", video: "/work/miravo-house.mp4" },
  { name: "Dazzlon", what: "Lip gloss product film", cover: "/work/dazzlon.webp", loop: "/work/dazzlon-loop.mp4", video: "/work/dazzlon.mp4" },
  { name: "Sathya Sai Sweets", what: "Sweets and snacks reel", cover: "/work/sathya-sai-sweets.webp", loop: "/work/sathya-sai-sweets-loop.mp4", video: "/work/sathya-sai-sweets.mp4" },
];

export const POSTERS: Poster[] = [
  { name: "Cold coffee poster", image: "/work/cold-coffee.webp", width: 1080, height: 1350, alt: "Poster for frappe cold coffee" },
  { name: "Speedy Shawarma poster", image: "/work/speedy-shawarma.webp", width: 1080, height: 1080, alt: "Poster for Speedy Shawarma" },
];

/** Single frames from the reels, used on the film, the calendar and the packages. */
export const STILLS = [
  "m-latte", "d-petals", "s-laddu", "m-burger", "d-purple", "s-box", "m-sign", "d-pink",
  "s-pour", "m-glow", "d-red", "s-crunch", "m-mural", "d-coral", "s-fry", "d-swatch", "s-trays", "d-rose",
].map((name) => `/work/${name}.webp`);
