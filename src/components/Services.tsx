"use client";

import { useEffect, useRef, useState } from "react";
import { Art, Picture } from "./Art";
import { PLANS } from "@/data/packages";
import { SERVICE_GROUPS } from "@/data/services";
import { askFor } from "@/data/site";
import { STILLS } from "@/data/work";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

/** Scroll progress to panel position, resting a little on every panel. */
function trackPosition(p: number, panels: number) {
  const steps = panels - 1;
  const rest = 0.09;
  const move = (1 - rest * panels) / steps;
  let position = 0;
  for (let i = 0; i < steps; i++) {
    position += smooth(clamp((p - rest * (i + 1) - move * i) / move));
  }
  return position;
}

const REEL = STILLS.slice(0, 12);

/** A loop of film turning on a drum. */
function Film() {
  return (
    <div className="film">
      <div className="drum">
        {REEL.map((still, i) => (
          <div className="frame" key={i} style={{ "--i": i } as React.CSSProperties}>
            <Picture of={still} />
          </div>
        ))}
      </div>
    </div>
  );
}

const STRIPS = 5;

/** A hoarding goes up sheet by sheet, the way they are pasted on the street. */
function Hoarding() {
  return (
    <div className="hoarding">
      <div className="board">
        {Array.from({ length: STRIPS }, (_, i) => (
          <div className="strip" key={i} style={{ "--i": i } as React.CSSProperties}>
            <div className="sheet-art" style={{ left: `${-i * 100}%` }}><Art id="wide" /></div>
          </div>
        ))}
      </div>
      <span className="leg" /><span className="leg" />
    </div>
  );
}

// A Premium month over four weeks: reels, posters and the commercial.
const premium = PLANS[PLANS.length - 1];
const MONTH: (string | null)[] = (() => {
  const days: (string | null)[] = Array(28).fill(null);
  const count = premium.reels + premium.posters + premium.films;
  // Eleven shares no factor with 28, so the posts spread out evenly.
  for (let i = 0; i < count; i++) days[(i * 11 + 1) % 28] = STILLS[i % STILLS.length];
  return days;
})();
const WEEK = ["ఆ", "సో", "మం", "బు", "గు", "శు", "శ"];

/** The wall calendar every shop has, with the posts going up on their days. */
function Calendar() {
  let order = 0;
  return (
    <div className="calendar">
      <div className="calendar-top"><Picture of="/work/s-laddu.webp" /></div>
      <div className="days">
        {WEEK.map((d) => <em key={d} lang="te">{d}</em>)}
        {MONTH.map((post, i) => (
          <div key={i}>
            {i + 1}
            {post && (
              <b style={{ "--i": order++ } as React.CSSProperties}><Picture of={post} /></b>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const PAGES = [0, 1, 2, 3];

/** This website on a screen and a phone, scrolling through itself. */
function Website() {
  return (
    <div className="website">
      <div className="browser">
        <div className="bar"><i /><i /><i /></div>
        <div className="screen"><div>{PAGES.map((n) => <img key={n} src={`/work/site-wide-${n}.webp`} alt="" loading="lazy" />)}</div></div>
      </div>
      <div className="handset">
        <div className="screen"><div>{PAGES.map((n) => <img key={n} src={`/work/site-phone-${n}.webp`} alt="" loading="lazy" />)}</div></div>
      </div>
    </div>
  );
}

const OBJECTS = { shoot: Film, design: Hoarding, web: Website, run: Calendar };

export function Services() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLSpanElement>(null);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const wide = matchMedia("(min-width: 900px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)");
    const update = () => setPinned(wide.matches);
    update();
    wide.addEventListener("change", update);
    return () => wide.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const root = section.current;
    const row = track.current;
    if (!root || !row) return;
    const panels = [...row.children] as HTMLElement[];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let shown = -1;
    let last = 0;

    const place = () => {
      // Each panel gets --q, 0 as it enters and 1 once in place, and --x, its
      // distance from the centre in screens. The objects are drawn from those.
      for (const panel of panels) {
        const box = panel.getBoundingClientRect();
        const x = box.left / innerWidth;
        const q = still ? 1 : clamp(1.15 - Math.max(x, pinned ? box.top / innerHeight : (box.top / innerHeight) * 0.8));
        panel.style.setProperty("--q", q.toFixed(4));
        panel.style.setProperty("--x", (still ? 0 : clamp(x, -1, 1)).toFixed(4));
        panel.classList.toggle("seen", x > -1 && x < 1 && box.bottom > 0 && box.top < innerHeight);
      }
    };

    const tick = (now: number) => {
      const step = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      if (pinned) {
        const travel = root.offsetHeight - innerHeight;
        const target = clamp(-root.getBoundingClientRect().top / travel);
        if (shown < 0) shown = target;
        shown += (target - shown) * (1 - Math.exp(-step * 12));
        if (Math.abs(target - shown) < 0.0003) shown = target;
        row.style.transform = `translate3d(${-trackPosition(shown, panels.length) * 100}vw, 0, 0)`;
        line.current?.style.setProperty("transform", `scaleX(${shown})`);
      }
      place();
      frame = requestAnimationFrame(tick);
    };

    if (still) {
      place();
      return;
    }
    const watch = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
      else shown = -1;
    });
    watch.observe(root);
    return () => {
      watch.disconnect();
      cancelAnimationFrame(frame);
      row.style.transform = "";
    };
  }, [pinned]);

  return (
    <section className={pinned ? "services pinned" : "services"} id="services" ref={section} aria-label="Services">
      <div className="window">
        <div className="track" ref={track} tabIndex={pinned ? undefined : 0} role="group" aria-label="What we do">
          {SERVICE_GROUPS.map((group) => {
            const Thing = OBJECTS[group.id];
            return (
              <div className={`panel ${group.id}`} key={group.id}>
                <h2>{group.heading}</h2>
                <dl>
                  {group.items.map((item) => (
                    <div key={item.name}>
                      <dt>{item.name}</dt>
                      <dd>
                        {item.text}
                        <a className={group.id === "web" ? "button" : "quote"} href={askFor(item.ask)} target="_blank" rel="noopener" aria-label={`Ask for a quote for ${item.ask} on WhatsApp`}>
                          Ask for a quote
                        </a>
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="thing" aria-hidden="true"><Thing /></div>
              </div>
            );
          })}
        </div>
        <div className="line" aria-hidden="true"><span ref={line} /></div>
      </div>
    </section>
  );
}
