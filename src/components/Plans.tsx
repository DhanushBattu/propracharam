"use client";

import { useState } from "react";
import { Picture } from "./Art";
import { PLANS } from "@/data/packages";
import { askFor, PACKAGE_CHOICES } from "@/data/site";
import { POSTERS, STILLS } from "@/data/work";

const most = (key: "reels" | "posters" | "photos" | "films") =>
  Math.max(...PLANS.map((p) => p[key]));

const POSTER_ART = [POSTERS[0].image, "town", "festival", POSTERS[1].image, "saree", "mango"];
const PHOTO_ART = [...STILLS].reverse();

function Pieces({ kind, art, count, max }: { kind: string; art: string[]; count: number; max: number }) {
  return (
    <div className={`pieces ${kind}`} aria-hidden="true">
      {Array.from({ length: max }, (_, i) => {
        return <span key={i} className={i < count ? "on" : undefined}>{i < count && <Picture of={art[i % art.length]} />}</span>;
      })}
    </div>
  );
}

export function Plans({ onChoose }: { onChoose: (choice: string) => void }) {
  const [id, setId] = useState("growth");
  const plan = PLANS.find((p) => p.id === id) ?? PLANS[0];

  return (
    <section className="plans" id="packages">
      <h2>What you get in a month</h2>

      <fieldset>
        <legend className="hidden">Choose a package</legend>
        {PLANS.map((p) => (
          <label key={p.id}>
            <input type="radio" name="plan" value={p.id} checked={p.id === id} onChange={() => setId(p.id)} />
            <span>{p.name}</span>
          </label>
        ))}
      </fieldset>

      <ul className="sheet" aria-live="polite">
        <li>
          <h3><b>{plan.reels}</b> reels</h3>
          <Pieces kind="reel-piece" art={STILLS} count={plan.reels} max={most("reels")} />
        </li>
        <li>
          <h3><b>{plan.posters}</b> posters</h3>
          <Pieces kind="poster-piece" art={POSTER_ART} count={plan.posters} max={most("posters")} />
        </li>
        <li>
          <h3><b>{plan.photos}</b> photographs</h3>
          <Pieces kind="photo-piece" art={PHOTO_ART} count={plan.photos} max={most("photos")} />
        </li>
        <li>
          <h3><b>{plan.films || "No"}</b> commercial{plan.filmNote && <small>{plan.filmNote}</small>}</h3>
          <Pieces kind="film-piece" art={["/work/d-petals.webp"]} count={plan.films} max={most("films")} />
        </li>
      </ul>

      <div className="plan-foot">
        <p>
          {plan.social
            ? "Social media management is included."
            : "Social media management comes with Premium."}
        </p>
        <p className="actions">
          <a className="button" href={askFor(`the ${plan.name} monthly package`)} target="_blank" rel="noopener">
            Ask for a quote on {plan.name}
          </a>
          <button className="link" type="button" onClick={() => onChoose(PACKAGE_CHOICES[4])}>
            Need a different mix? Tell us what you want
          </button>
        </p>
      </div>
    </section>
  );
}
