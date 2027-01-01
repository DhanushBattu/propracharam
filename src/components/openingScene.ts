import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { MARK_BODY, MARK_BOX, MARK_LENS, MARK_PATHS, MARK_RECTS, MARK_ROOT } from "./markPaths";
import { drawPosters } from "./posterArt";

const INDIGO = 0x1f1b43;
const CREAM = 0xfff2e1;

const MARK_HEIGHT = 3.3;
const UNIT = MARK_HEIGHT / MARK_BOX[1];

const clamp = (v: number) => Math.min(1, Math.max(0, v));
/** Progress of v from a to b, eased at both ends. */
const span = (v: number, a: number, b: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const easeOut = (t: number) => 1 - (1 - t) ** 3;

function extrude(markup: string, depth: number, material: THREE.Material) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg"><g transform="${MARK_ROOT}">${markup}</g></svg>`;
  const group = new THREE.Group();
  for (const path of new SVGLoader().parse(svg).paths) {
    for (const shape of SVGLoader.createShapes(path)) {
      const geometry = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 40 });
      group.add(new THREE.Mesh(geometry, material));
    }
  }
  return group;
}

export interface Opening {
  /** scroll: 0 at the top, 1 at the end of the section. The lens fills the screen from 0.6. intro: 0 to 1. */
  render(scroll: number, intro: number, seconds: number): void;
  resize(): void;
  point(x: number, y: number): void;
  dispose(): void;
}

export async function createOpening(canvas: HTMLCanvasElement): Promise<Opening> {
  const posters = await drawPosters();
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.01, 80);

  scene.add(new THREE.AmbientLight(0xffffff, 2.55));
  const sun = new THREE.DirectionalLight(0xffffff, 0.85);
  sun.position.set(-5, 7, 9);
  scene.add(sun);

  // The mark. Its lens is flat indigo so that it can become the next section.
  const cream = new THREE.MeshLambertMaterial({ color: CREAM, side: THREE.DoubleSide });
  const glass = new THREE.MeshBasicMaterial({ color: INDIGO, side: THREE.DoubleSide });
  const rects = MARK_RECTS.map((r) => `<rect x="${r.x}" y="${r.y}" width="${r.width}" height="${r.height}"/>`).join("");
  const body = extrude(
    `<g transform="${MARK_BODY}"><path d="${MARK_PATHS.tail}"/><path d="${MARK_PATHS.arc}"/></g>
     ${rects}<path d="${MARK_PATHS.stroke}"/>`, 7, cream);

  // The lens discs are true circles, so build them as circles.
  const centre = { x: 19.107, y: 34.514 };
  const disc = (r: number, hole?: number) => {
    const shape = new THREE.Shape().absarc(centre.x, centre.y, r, 0, Math.PI * 2, false);
    if (hole) shape.holes.push(new THREE.Path().absarc(centre.x, centre.y, hole, 0, Math.PI * 2, true));
    return shape;
  };
  const solid = (shape: THREE.Shape, depth: number, material: THREE.Material) =>
    new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 72 }), material);
  const lensRadius = 5.081;
  body.add(solid(disc(12.063, 6.032), 7, cream));
  const lens = solid(disc(lensRadius), 4, glass);
  lens.position.z = 1.5;

  // The second outline of the lens path is the glint, given relative to the first.
  const glintPath = MARK_PATHS.glass.split(/z m -0\.0047,0\.923924/)[1];
  const glint = extrude(
    `<g transform="${MARK_LENS}"><path d="M 47.587264 89.61997 ${glintPath}"/></g>`, 0.3, cream);
  glint.position.z = 5.4;

  const mark = new THREE.Group();
  const inner = new THREE.Group();
  inner.add(body, lens, glint);
  // SVG y points down. Turn it over and put the middle of the mark at the origin.
  inner.scale.set(UNIT, -UNIT, UNIT);
  inner.position.set((-MARK_BOX[0] / 2) * UNIT, (MARK_BOX[1] / 2) * UNIT, -3.5 * UNIT);
  mark.add(inner);

  // Aim below and right of the lens centre, clear of the glint.
  const aim = new THREE.Vector3(
    (centre.x - MARK_BOX[0] / 2 + lensRadius * 0.22) * UNIT,
    -(centre.y - MARK_BOX[1] / 2 + lensRadius * 0.22) * UNIT,
    2 * UNIT,
  );

  // The ring of posters.
  const ring = new THREE.Group();
  const edge = new THREE.MeshLambertMaterial({ color: 0xe9d8c2 });
  const faces = posters.map((art) => {
    const map = new THREE.CanvasTexture(art);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    return new THREE.MeshLambertMaterial({ map });
  });
  const CARDS = posters.length;
  const cards = posters.map((art, i) => {
    // Every card keeps the shape of its picture, at about the same area.
    const ratio = art.width / art.height;
    const height = Math.min(2.1, Math.sqrt(2.7 / ratio));
    const shape = new THREE.BoxGeometry(height * ratio, height, 0.035);
    const card = new THREE.Mesh(shape, [edge, edge, edge, edge, faces[i], faces[i]]);
    ring.add(card);
    return card;
  });

  const stage = new THREE.Group();
  stage.add(mark, ring);
  scene.add(stage);

  let radius = 4.3;
  let far = 14;
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    const narrow = w < 820;
    renderer.setPixelRatio(Math.min(devicePixelRatio, narrow ? 1.5 : 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const portrait = camera.aspect < 0.9;
    radius = portrait ? 3.4 : 4;
    far = portrait ? 17 : 13.6;
    stage.position.set(portrait ? 0 : camera.aspect * 0.95, portrait ? 0.2 : -0.6, 0);
  };

  const look = new THREE.Vector3();
  const from = new THREE.Vector3();

  return {
    resize,
    point(x, y) {
      pointer.tx = x;
      pointer.ty = y;
    },
    render(scroll, intro, seconds) {
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      const open = span(scroll, 0, 0.55);
      const calm = 1 - span(scroll, 0.05, 0.4);
      const arrive = easeOut(clamp(intro * 1.4 - 0.4));

      mark.rotation.y = calm * (Math.sin(seconds * 0.7) * 0.32 + pointer.x * 0.25) + (1 - arrive) * -2.4;
      mark.rotation.x = calm * pointer.y * 0.12;
      mark.scale.setScalar(0.001 + arrive * 0.999);

      ring.rotation.x = 0.3 * (1 - open * 0.6) + calm * pointer.y * 0.06;
      ring.rotation.z = calm * -0.07;
      ring.position.y = -1 * (1 - open);
      const turn = seconds * 0.16 + scroll * 1.6 + (1 - easeOut(intro)) * -2;
      const r = radius * (1 + open * 1.9);
      cards.forEach((card, i) => {
        const land = easeOut(clamp(intro * 2.2 - (i / CARDS) * 1.2));
        const angle = turn + (i / CARDS) * Math.PI * 2;
        const reach = r + (1 - land) * 9;
        card.position.set(Math.sin(angle) * reach, (1 - land) * (i % 2 ? 6 : -6), Math.cos(angle) * reach);
        card.rotation.set((1 - land) * 2, angle, (1 - land) * (i % 2 ? 1.5 : -1.5));
        card.visible = land > 0;
      });

      // Move in by ratio, so that the approach looks even all the way.
      const zoom = span(scroll, 0.07, 0.66);
      const distance = far * (0.2 / far) ** zoom;
      const follow = 1 - (1 - zoom) ** 2.5;
      look.copy(aim).add(stage.position).multiplyScalar(follow);
      from.copy(look);
      from.z += distance;
      camera.position.copy(from);
      camera.lookAt(look);
      renderer.render(scene, camera);
    },
    dispose() {
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) o.geometry.dispose();
      });
      faces.forEach((m) => {
        m.map?.dispose();
        m.dispose();
      });
      [cream, glass, edge].forEach((m) => m.dispose());
      renderer.dispose();
    },
  };
}
