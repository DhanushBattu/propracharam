"use client";

import { useState } from "react";
import { ArtSheet } from "./Art";
import { Contact } from "./Contact";
import { Opening } from "./Opening";
import { Plans } from "./Plans";
import { Posters } from "./Posters";
import { Services } from "./Services";
import { SideContact } from "./SideContact";
import { Work } from "./Work";
import { PACKAGE_CHOICES, SITE } from "@/data/site";

export function Home() {
  const [choice, setChoice] = useState<string>(PACKAGE_CHOICES[0]);

  const choose = (value: string) => {
    setChoice(value);
    document.getElementById("contact")?.scrollIntoView();
  };

  return (
    <>
      <ArtSheet />
      <Opening />

      <main id="main">
        <Work />
        <Services />
        <Posters />
        <Plans onChoose={choose} />

        <section className="how">
          <h2>How a job goes</h2>
          <div>
            <p>
              We start by listening: what you sell, who buys it, and what you
              want them to do. Then we come back with an idea, the Telugu and
              English lines, and a plan for each shot and poster.
            </p>
            <p>
              Once you are happy with the plan, we fix the script, location and
              lights, and shoot. After that we edit, colour, clean up the sound
              and hand over files sized for print, Instagram, YouTube or
              wherever they are going.
            </p>
          </div>
        </section>

        <Contact choice={choice} onChoice={setChoice} />
      </main>

      <SideContact />

      <footer>
        <img
          src="/brand/Telugu_Hybrid_Lav.svg"
          alt="Pro Pracharam wordmark with the Telugu letters ప్ర drawn as a camera lens"
          loading="lazy"
        />
        <p>
          <span>© {new Date().getFullYear()} {SITE.name}</span>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <a href={SITE.instagramUrl} target="_blank" rel="noopener">Instagram {SITE.instagramHandle}</a>
          <a href="#top">Back to top</a>
        </p>
      </footer>
    </>
  );
}
