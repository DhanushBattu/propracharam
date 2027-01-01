"use client";

import { useEffect, useRef, useState } from "react";
import { POSTERS, REELS, type Reel } from "@/data/work";

export function Work() {
  const reels = useRef<HTMLDivElement>(null);
  const player = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Reel | null>(null);

  // The silent loops play only while they are on screen.
  useEffect(() => {
    const row = reels.current;
    if (!row || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const watch = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          const video = target as HTMLVideoElement;
          if (isIntersecting) video.play().catch(() => undefined);
          else video.pause();
        }
      },
      { threshold: 0.25 },
    );
    row.querySelectorAll("video").forEach((v) => watch.observe(v));
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    player.current?.showModal();
    reels.current?.querySelectorAll("video").forEach((v) => v.pause());
  }, [open]);

  const closed = () => {
    setOpen(null);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    reels.current?.querySelectorAll("video").forEach((v) => {
      const box = v.getBoundingClientRect();
      if (box.bottom > 0 && box.top < innerHeight) v.play().catch(() => undefined);
    });
  };

  return (
    <section className="work" id="work">
      <div className="reels" ref={reels}>
        <div className="work-text">
          <h2>Some of what we’ve made</h2>
          <p>Tap a reel to watch it with sound.</p>
        </div>
        {REELS.map((reel) => (
          <button type="button" key={reel.video} onClick={() => setOpen(reel)} aria-label={`Play ${reel.name}, ${reel.what}, with sound`}>
            <video src={reel.loop} poster={reel.cover} muted loop playsInline preload="none" tabIndex={-1} aria-hidden="true" />
            <span><strong>{reel.name}</strong> {reel.what}</span>
          </button>
        ))}
      </div>

      <div className="made-posters">
        {POSTERS.map((p) => (
          <figure key={p.image} style={{ flexGrow: p.width / p.height }}>
            <img src={p.image} alt={p.alt} width={p.width} height={p.height} loading="lazy" />
            <figcaption>{p.name}</figcaption>
          </figure>
        ))}
      </div>

      <dialog ref={player} onClose={closed} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()} aria-label={open?.name}>
        {open && (
          <>
            <video src={open.video} poster={open.cover} controls autoPlay playsInline />
            <button type="button" onClick={() => player.current?.close()}>Close</button>
          </>
        )}
      </dialog>
    </section>
  );
}
