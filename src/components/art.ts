/**
 * Sample posters, drawn here. They fill in around the real work in src/data/work.ts:
 * on the 3D ring, the hoarding and the Telugu section. They are not client work.
 */
export const INK = {
  indigo: "#1f1b43",
  lavender: "#898ac3",
  cream: "#fff2e1",
  turmeric: "#ffc52e",
  red: "#c8202f",
  orange: "#f0871c",
  leaf: "#2c7a4b",
  white: "#ffffff",
};

export interface Line {
  text: string;
  x: number;
  y: number;
  size: number;
  color: string;
  middle?: boolean;
}

export interface Art {
  id: string;
  width: number;
  height: number;
  shapes: string;
  lines: Line[];
}

const { indigo, lavender, cream, turmeric, red, orange, leaf, white } = INK;

const garland = (width: number, top: number, loops: number) => {
  let out = "";
  const step = width / (loops * 8);
  for (let i = 0; i <= loops * 8; i++) {
    const y = top + 52 * Math.sin((Math.PI * (i % 8)) / 8);
    out += `<circle cx="${(i * step).toFixed(1)}" cy="${y.toFixed(1)}" r="15" fill="${i % 2 ? orange : turmeric}"/>`;
  }
  return out;
};

const diya = (x: number, y: number, s: number) =>
  `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0 -118C42 -66 38 -20 0 -8C-38 -20 -42 -66 0 -118Z" fill="${turmeric}"/>
    <path d="M0 -74C18 -48 16 -24 0 -16C-16 -24 -18 -48 0 -74Z" fill="${cream}"/>
    <path d="M-104 -6C-70 6 70 6 104 -6C92 62 46 82 0 82C-46 82 -92 62 -104 -6Z" fill="${indigo}"/>
    <path d="M-88 28C-40 42 40 42 88 28" stroke="${turmeric}" stroke-width="7" stroke-dasharray="1 15" stroke-linecap="round" fill="none"/>
  </g>`;

const saree = (y: number, cloth: string, border: string) => {
  let teeth = "";
  for (let x = 46; x < 354; x += 22) teeth += `M${x} ${y + 48}l11 -15l11 15z`;
  return `<path d="M46 ${y}H338Q360 ${y} 360 ${y + 33}T338 ${y + 66}H46Z" fill="${cloth}"/>
    <path d="M46 ${y + 48}H352Q346 ${y + 66} 338 ${y + 66}H46Z" fill="${border}"/>
    <path d="${teeth}" fill="${border}"/>`;
};

const burst = (x: number, y: number, r: number) =>
  `<polygon fill="${red}" points="${Array.from({ length: 40 }, (_, i) => {
    const d = i % 2 ? r * 0.82 : r;
    return `${(x + d * Math.cos((i * Math.PI) / 20)).toFixed(1)},${(y + d * Math.sin((i * Math.PI) / 20)).toFixed(1)}`;
  }).join(" ")}"/>`;

const awning = () => {
  const colors = [red, cream];
  let out = "";
  for (let i = 0; i < 8; i++) {
    const x = 24 + i * 44;
    out += `<path d="M${x} 196h44v62a22 22 0 0 1 -44 0z" fill="${colors[i % 2]}"/>`;
  }
  return out;
};

const ground = (color: string, w = 400, h = 500) => `<rect width="${w}" height="${h}" fill="${color}"/>`;

export const ARTS: Art[] = [
  {
    id: "mango", width: 400, height: 500,
    shapes: `${ground(red)}
      <path d="M84 318C62 214 150 148 236 166C330 186 376 270 326 358C286 428 206 440 152 410C112 388 94 360 84 318Z" fill="${turmeric}"/>
      <path d="M326 358C286 428 206 440 152 410C250 408 316 330 304 214C352 256 356 306 326 358Z" fill="${orange}"/>
      <path d="M224 166C222 150 226 138 236 126" stroke="${indigo}" stroke-width="10" stroke-linecap="round" fill="none"/>
      <path d="M236 142C270 104 330 106 366 142C324 168 276 172 236 142Z" fill="${leaf}"/>
      <path d="M122 268C126 232 148 208 178 200" stroke="${cream}" stroke-width="12" stroke-linecap="round" fill="none"/>`,
    lines: [
      { text: "మామిడి", x: 26, y: 96, size: 106, color: cream },
      { text: "వచ్చింది.", x: 26, y: 468, size: 78, color: cream },
    ],
  },
  {
    id: "tea", width: 400, height: 500,
    shapes: `${ground(indigo)}
      <ellipse cx="200" cy="450" rx="158" ry="34" fill="${white}"/><ellipse cx="200" cy="444" rx="104" ry="18" fill="${lavender}"/>
      <path d="M116 212H284L258 446H142Z" fill="${cream}"/>
      <path d="M124 250H276L255 434H145Z" fill="${orange}"/>
      <path d="M124 250H276L274 274H126Z" fill="${turmeric}"/>
      <path d="M150 292L160 412" stroke="${cream}" stroke-width="11" stroke-linecap="round"/>
      <path d="M164 192C144 172 184 160 164 138M202 192C182 172 222 160 202 138M240 192C220 172 260 160 240 138" stroke="${cream}" stroke-width="8" stroke-linecap="round" fill="none"/>`,
    lines: [{ text: "వేడి చాయ్", x: 200, y: 100, size: 92, color: turmeric, middle: true }],
  },
  {
    id: "saree", width: 400, height: 500,
    shapes: `${ground(turmeric)}${saree(182, red, indigo)}${saree(252, lavender, red)}${saree(322, cream, red)}${saree(392, indigo, orange)}`,
    lines: [{ text: "చీరలు", x: 34, y: 132, size: 158, color: indigo }],
  },
  {
    id: "festival", width: 400, height: 500,
    shapes: `${ground(red)}${garland(400, 14, 3)}${diya(200, 422, 0.8)}`,
    lines: [
      { text: "పండగ", x: 200, y: 192, size: 126, color: cream, middle: true },
      { text: "వచ్చేసింది.", x: 200, y: 278, size: 86, color: cream, middle: true },
    ],
  },
  {
    id: "shop", width: 400, height: 500,
    shapes: `${ground(lavender)}
      <rect x="40" y="150" width="320" height="350" fill="${indigo}"/>
      <rect x="66" y="270" width="268" height="230" fill="${turmeric}"/>
      <path d="M66 270H334V336H66Z" fill="${cream}"/>
      <path d="M66 288H334M66 304H334M66 320H334M66 336H334" stroke="${indigo}" stroke-width="4"/>
      <rect x="66" y="430" width="268" height="70" fill="${red}"/>
      <circle cx="112" cy="414" r="20" fill="${orange}"/><circle cx="152" cy="414" r="20" fill="${orange}"/><circle cx="132" cy="384" r="20" fill="${orange}"/>
      <rect x="218" y="372" width="34" height="58" fill="${white}"/><rect x="262" y="352" width="42" height="78" fill="${leaf}"/>
      <rect x="24" y="30" width="352" height="142" fill="${white}"/>
      ${awning()}`,
    lines: [
      { text: "షాపు", x: 200, y: 96, size: 80, color: indigo, middle: true },
      { text: "తెరిచాం!", x: 200, y: 158, size: 68, color: red, middle: true },
    ],
  },
  {
    id: "town", width: 400, height: 500,
    shapes: `${ground(turmeric)}
      <path d="M52 372L104 356L122 430L70 446Z" fill="${indigo}"/>
      <path d="M100 350L322 252L356 478L122 438Z" fill="${red}"/>
      <ellipse cx="339" cy="365" rx="34" ry="114" transform="rotate(-8.5 339 365)" fill="${indigo}"/>
      <ellipse cx="341" cy="365" rx="13" ry="42" transform="rotate(-8.5 341 365)" fill="${turmeric}"/>
      <path d="M132 440L150 500H182L170 447Z" fill="${indigo}"/>`,
    lines: [
      { text: "ఊరంతా", x: 26, y: 112, size: 118, color: indigo },
      { text: "తెలియాలి.", x: 26, y: 222, size: 104, color: indigo },
    ],
  },
  {
    id: "offer", width: 400, height: 500,
    shapes: `${ground(white)}${burst(232, 346, 172)}`,
    lines: [
      { text: "మంచి సరుకుకి", x: 24, y: 78, size: 68, color: indigo },
      { text: "మంచి ప్రచారం.", x: 24, y: 150, size: 68, color: indigo },
      { text: "కొత్త", x: 232, y: 328, size: 94, color: white, middle: true },
      { text: "స్టాక్", x: 232, y: 432, size: 78, color: turmeric, middle: true },
    ],
  },
  {
    id: "wide", width: 500, height: 470,
    shapes: `${ground(red, 500, 470)}${garland(500, 14, 4)}${diya(372, 366, 0.96)}`,
    lines: [
      { text: "పండగ", x: 28, y: 214, size: 160, color: cream },
      { text: "ఆఫర్లు", x: 28, y: 344, size: 100, color: turmeric },
    ],
  },
];
