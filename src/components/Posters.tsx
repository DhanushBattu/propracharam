import { Art } from "./Art";

const SHOWN = [
  { id: "town", caption: "“The whole town should know.”" },
  { id: "festival", caption: "“The festival is here.”" },
  { id: "offer", caption: "“Good goods deserve good publicity.”" },
];

export function Posters() {
  return (
    <section className="posters">
      <div className="posters-text">
        <h2>We write in Telugu first</h2>
        <p>
          A line that works in English can fall flat in Telugu, so we start
          with how your customers actually talk. We made these three ourselves to
          show what we mean.
        </p>
      </div>
      <div className="poster-row">
        {SHOWN.map((p) => (
          <figure key={p.id}>
            <Art id={p.id} />
            <figcaption>{p.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
