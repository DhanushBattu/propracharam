"use client";

import { useEffect, useRef, useState } from "react";
import { Mark } from "./Mark";
import type { Opening as Scene } from "./openingScene";
import { SITE } from "@/data/site";

const INTRO_SECONDS = 1.9;

const introSeen = () => {
  try {
    const seen = sessionStorage.getItem("pp-intro") === "1";
    sessionStorage.setItem("pp-intro", "1");
    return seen;
  } catch {
    return false;
  }
};

/**
 * Without JavaScript, WebGL or with reduced motion this is a still first screen.
 * With them, `live` makes it tall and sticky, and scrolling flies into the lens.
 */
export function Opening() {
  const section = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const counter = useRef<HTMLParagraphElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const root = section.current;
    const surface = canvas.current;
    if (!root || !surface) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    if (calm.matches) return;

    let scene: Scene | undefined;
    let frame = 0;
    let gone = false;
    let visible = true;
    let shown = 0;
    let started = 0;
    let last = 0;
    let clock = 0;
    let skipIntro = false;

    const progress = () => {
      const travel = root.offsetHeight - innerHeight;
      return travel > 0 ? Math.min(1, Math.max(0, -root.getBoundingClientRect().top / travel)) : 0;
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (!scene || !visible) {
        last = now;
        return;
      }
      if (!started) started = now;
      const step = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      clock += step;

      const target = progress();
      shown += (target - shown) * (1 - Math.exp(-step * 11));
      if (Math.abs(target - shown) < 0.0004 || target === 1) shown = target;

      // Scrolling during the intro finishes it.
      if (target > 0.02) skipIntro = true;
      const intro = skipIntro ? 1 : Math.min(1, (now - started) / 1000 / INTRO_SECONDS);
      if (counter.current) {
        counter.current.textContent = String(Math.round(intro * 100));
        counter.current.style.opacity = intro < 1 ? "1" : "0";
      }
      root.style.setProperty("--p", shown.toFixed(4));
      root.classList.toggle("arriving", intro < 1);
      root.classList.toggle("left", shown > 0.34);
      root.classList.toggle("through", shown > 0.49);
      scene.render(shown, intro, clock);
    };

    const onMove = (e: PointerEvent) => scene?.point((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
    const onResize = () => scene?.resize();
    const watch = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));

    const stop = () => {
      gone = true;
      cancelAnimationFrame(frame);
      watch.disconnect();
      removeEventListener("pointermove", onMove);
      removeEventListener("resize", onResize);
      surface.removeEventListener("webglcontextlost", fallBack);
      calm.removeEventListener("change", fallBack);
      scene?.dispose();
      scene = undefined;
    };
    const fallBack = () => {
      stop();
      root.classList.remove("arriving", "left", "through");
      root.style.removeProperty("--p");
      setLive(false);
    };

    import("./openingScene")
      .then(({ createOpening }) => (gone ? undefined : createOpening(surface)))
      .then((made) => {
        if (!made) return;
        if (gone) return made.dispose();
        scene = made;
        skipIntro = introSeen() || scrollY > 40;
        setLive(true);
        requestAnimationFrame(() => {
          scene?.resize();
          frame = requestAnimationFrame(tick);
        });
        watch.observe(root);
        addEventListener("pointermove", onMove, { passive: true });
        addEventListener("resize", onResize);
        surface.addEventListener("webglcontextlost", fallBack);
        calm.addEventListener("change", fallBack);
      })
      .catch(() => {
        // No WebGL: the still version stays.
      });

    return stop;
  }, []);

  return (
    <div className={live ? "opening live" : "opening"} id="top" ref={section}>
      <div className="stage">
        <h1 className="tagline" lang="te">
          {SITE.teluguTagline.split(/ (?=\S+$)/).map((part) => <span key={part}>{part} </span>)}
        </h1>
        {!live && <Mark className="still-mark" />}
        <canvas ref={canvas} aria-hidden="true" />
        <header>
          <a href="#top" aria-label="Pro Pracharam, home">
            <img src="/brand/Readable_Logo_indigo.svg" alt="Pro Pracharam" width={186} height={20} />
          </a>
          <nav aria-label="Main">
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#packages">Packages</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>
        <div className="intro">
          <p>
            <strong>{SITE.tagline}</strong>
            We make ad films, reels, photos, posters and websites for
            businesses, in Telugu and English.
          </p>
          <a className="button" href="#contact">Tell us about your business</a>
        </div>
        <p className="counter" ref={counter} aria-hidden="true" />
      </div>
    </div>
  );
}
