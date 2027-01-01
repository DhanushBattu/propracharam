import { ARTS } from "./art";

/** Every sample drawn once, hidden. <Art> then points at them. */
export function ArtSheet() {
  return (
    <svg className="hidden" aria-hidden="true">
      <defs>
        {ARTS.map((art) => (
          <g id={`art-${art.id}`} key={art.id}>
            <g dangerouslySetInnerHTML={{ __html: art.shapes }} />
            {art.lines.map((l) => (
              <text key={l.text} x={l.x} y={l.y} fontSize={l.size} fill={l.color} textAnchor={l.middle ? "middle" : undefined} className="art-telugu">
                {l.text}
              </text>
            ))}
          </g>
        ))}
      </defs>
    </svg>
  );
}

export function Art({ id, crop }: { id: string; crop?: string }) {
  const art = ARTS.find((a) => a.id === id)!;
  return (
    <svg className="art" viewBox={crop ?? `0 0 ${art.width} ${art.height}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <use href={`#art-${id}`} />
    </svg>
  );
}

/** A photograph when given a path, a drawn sample when given an id. */
export function Picture({ of }: { of: string }) {
  return of.includes("/") ? <img className="art" src={of} alt="" loading="lazy" decoding="async" /> : <Art id={of} />;
}
