"use client";

import { useEffect, useRef } from "react";
import { MARK_BODY, MARK_LENS, MARK_PATHS, MARK_RECTS, MARK_ROOT } from "./markPaths";

/**
 * The ప్ర lens from public/brand/Brand_Icon.svg, inline so it can take any colour.
 * With `live`, the glint in the lens turns towards the pointer.
 */
export function Mark({ className, live }: { className?: string; live?: boolean }) {
  const svg = useRef<SVGSVGElement>(null);
  const glint = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (!live || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onMove = (e: PointerEvent) => {
      if (!svg.current || !glint.current) return;
      const r = svg.current.getBoundingClientRect();
      const angle = Math.atan2(e.clientY - (r.top + r.height * 0.65), e.clientX - (r.left + r.width * 0.37));
      // The glint is drawn at the upper left, which is -135 degrees.
      const deg = (angle * 180) / Math.PI + 135;
      glint.current.setAttribute("transform", `rotate(${deg.toFixed(1)} 47.592 92.0655)`);
    };
    addEventListener("pointermove", onMove, { passive: true });
    return () => removeEventListener("pointermove", onMove);
  }, [live]);

  return (
    <svg ref={svg} className={className} viewBox="0 0 51 52.8676" fill="currentColor" aria-hidden="true">
      <g transform={MARK_ROOT}>
        <g transform={MARK_LENS}>
          <path d={MARK_PATHS.ring} />
          <path ref={glint} d={MARK_PATHS.glass} />
        </g>
        <g transform={MARK_BODY}>
          <path d={MARK_PATHS.tail} />
          <path d={MARK_PATHS.arc} />
        </g>
        {MARK_RECTS.map((r) => <rect key={r.x} {...r} />)}
        <path d={MARK_PATHS.stroke} />
      </g>
    </svg>
  );
}
