import { ARTS } from "./art";
import { POSTERS } from "@/data/work";

const WIDTH = 520;

// The ring, in order. Paths are real work, names are drawn samples.
const RING = [
  POSTERS[0].image, "/work/m-glow.webp", "town", "/work/d-petals.webp", "/work/s-laddu.webp", "festival", "/work/m-burger.webp",
  POSTERS[1].image, "/work/d-purple.webp", "saree", "/work/s-box.webp", "/work/m-latte.webp", "mango", "/work/d-pink.webp",
];

const load = async (src: string) => {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
};

async function paintSample(id: string, telugu: string) {
  const art = ARTS.find((a) => a.id === id)!;
  const scale = WIDTH / art.width;
  const image = await load(`data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${art.height * scale}" viewBox="0 0 ${art.width} ${art.height}">${art.shapes}</svg>`,
  )}`);
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = art.height * scale;
  const c = canvas.getContext("2d")!;
  c.drawImage(image, 0, 0, canvas.width, canvas.height);
  c.scale(scale, scale);
  c.wordSpacing = "9px";
  for (const line of art.lines) {
    c.font = `italic ${line.size}px ${telugu}`;
    c.fillStyle = line.color;
    c.textAlign = line.middle ? "center" : "left";
    c.fillText(line.text, line.x, line.y);
  }
  return canvas;
}

async function paintWork(src: string) {
  const image = await load(src);
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = Math.round((WIDTH * image.naturalHeight) / image.naturalWidth);
  canvas.getContext("2d")!.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas;
}

/** Real work and samples as canvases for the 3D ring. Waits for the fonts. */
export async function drawPosters(): Promise<HTMLCanvasElement[]> {
  const css = getComputedStyle(document.documentElement);
  const telugu = css.getPropertyValue("--font-poster") || "sans-serif";
  await document.fonts.load(`80px ${telugu}`, "ప్రచారం").catch(() => undefined);
  return Promise.all(RING.map((item) => (item.includes("/") ? paintWork(item) : paintSample(item, telugu))));
}
