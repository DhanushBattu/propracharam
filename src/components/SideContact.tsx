"use client";

import { useEffect, useRef, useState } from "react";
import { HELLO, PHONES, whatsapp } from "@/data/site";

type Way = "whatsapp" | "call";

export const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" fillRule="evenodd" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 1.9a8.1 8.1 0 1 1-4.3 15l-.3-.2-2.7.7.7-2.6-.2-.3A8.1 8.1 0 0 1 12 3.9ZM8.6 7.4c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.3 0 1.400 1 2.700 1.200 2.900.1.2 2 3.100 4.900 4.300 2.400.9 2.900.8 3.400.7.5 0 1.700-.7 1.900-1.300.2-.7.2-1.200.2-1.300-.1-.2-.3-.2-.5-.4l-1.900-.9c-.3-.1-.5-.1-.7.2l-.8 1c-.2.2-.3.2-.6.1-.3-.2-1.200-.5-2.300-1.400-.8-.8-1.400-1.700-1.600-2-.1-.3 0-.4.2-.6l.4-.5.3-.4v-.5L10 7.900c-.2-.5-.5-.5-.7-.5h-.7Z" />
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="M6.600 2.500 9.700 2l2 5-2.300 1.900a13 13 0 0 0 5.700 5.700l1.900-2.300 5 2-.5 3.100c-.3 2-1.800 3.400-3.800 3.300C9.800 20.200 3.800 14.200 3.300 6.300c-.1-2 1.300-3.500 3.300-3.800Z" />
  </svg>
);

const WAYS: { id: Way; label: string; icon: () => React.ReactNode; title: string }[] = [
  { id: "whatsapp", label: "WhatsApp", icon: WhatsAppIcon, title: "Send us a message. Tell us what you sell and what you need, and we’ll work out a quote for you." },
  { id: "call", label: "Call us", icon: PhoneIcon, title: "Easier to talk? Call either number." },
];

/** WhatsApp and call, at the side of every screen. */
export function SideContact() {
  const [way, setWay] = useState<Way | null>(null);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!way) return;
    const away = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setWay(null);
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setWay(null);
      root.current?.querySelector<HTMLElement>(`.side-${way}`)?.focus();
    };
    addEventListener("pointerdown", away);
    addEventListener("keydown", escape);
    return () => {
      removeEventListener("pointerdown", away);
      removeEventListener("keydown", escape);
    };
  }, [way]);

  const shown = WAYS.find((w) => w.id === way);

  return (
    <aside className="side" ref={root} aria-label="Talk to us">
      <div className="side-buttons">
        {WAYS.map((w) => (
          <button key={w.id} type="button" className={`side-${w.id}`} aria-expanded={way === w.id} aria-controls="side-panel" onClick={() => setWay(way === w.id ? null : w.id)}>
            <w.icon />
            <span>{w.label}</span>
          </button>
        ))}
      </div>
      <div className={`side-panel ${way ?? ""}`} id="side-panel" hidden={!shown}>
        {shown && (
          <>
            <p>{shown.title}</p>
            {PHONES.map((n) => (
              <a key={n.full} href={way === "call" ? `tel:+${n.full}` : whatsapp(HELLO, n.full)} {...(way === "whatsapp" && { target: "_blank", rel: "noopener" })}>
                <shown.icon /> {n.show}
              </a>
            ))}
          </>
        )}
      </div>
    </aside>
  );
}
