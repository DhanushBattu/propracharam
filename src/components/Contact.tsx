"use client";

import { useState } from "react";
import { WhatsAppIcon } from "./SideContact";
import { SERVICE_OPTIONS } from "@/data/services";
import { HELLO, PACKAGE_CHOICES, PHONES, SITE, whatsapp } from "@/data/site";

type Field = "name" | "business" | "message";

export function Contact({ choice, onChoice }: { choice: string; onChoice: (c: string) => void }) {
  const [form, setForm] = useState<Record<Field, string>>({ name: "", business: "", message: "" });
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [brief, setBrief] = useState("");

  const set = (id: Field, value: string) => {
    setForm((f) => ({ ...f, [id]: value }));
    setErrors((e) => ({ ...e, [id]: undefined }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const bad: Partial<Record<Field, string>> = {};
    if (!form.name.trim()) bad.name = "Please add your name.";
    if (!form.message.trim()) bad.message = "Please tell us a little about it.";
    setErrors(bad);
    const first = Object.keys(bad)[0];
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }
    const text = [
      `Hi Pro Pracharam, I'm ${form.name.trim()}${form.business.trim() && ` from ${form.business.trim()}`}.`,
      `I need: ${service}`,
      `Package: ${choice}`,
      "",
      form.message.trim(),
    ].join("\n");
    setBrief(text);
    window.open(whatsapp(text), "_blank", "noopener");
  };

  const error = (id: Field) => errors[id] && <em id={`${id}-error`}>{errors[id]}</em>;
  const aria = (id: Field) => ({
    "aria-invalid": Boolean(errors[id]),
    "aria-describedby": errors[id] ? `${id}-error` : undefined,
  });

  return (
    <section className="contact" id="contact">
      <div className="contact-text">
        <h2>What are you selling?</h2>
        <p>
          No two businesses need the same thing, so we quote for yours. Call or
          message either number and tell us about it.
        </p>
        <ul className="numbers">
          {PHONES.map((n) => (
            <li key={n.full}>
              <a href={`tel:+${n.full}`}>{n.show}</a>
              <a className="chat" href={whatsapp(HELLO, n.full)} target="_blank" rel="noopener" aria-label={`WhatsApp ${n.show}`}>
                <WhatsAppIcon /> WhatsApp
              </a>
            </li>
          ))}
        </ul>
        <div className="insta">
          <img src="/brand/instagram-qr.png" alt={`QR code for ${SITE.instagramHandle} on Instagram`} width={704} height={740} loading="lazy" />
          <p>
            See what we’re making this week.{" "}
            <a href={SITE.instagramUrl} target="_blank" rel="noopener">Follow or DM {SITE.instagramHandle}</a>
          </p>
        </div>
      </div>

      <form onSubmit={submit} noValidate>
        <label htmlFor="name">
          Your name
          <input id="name" autoComplete="name" required value={form.name} onChange={(e) => set("name", e.target.value)} {...aria("name")} />
          {error("name")}
        </label>
        <label htmlFor="business">
          Business name
          <input id="business" autoComplete="organization" value={form.business} onChange={(e) => set("business", e.target.value)} />
        </label>
        <label htmlFor="service">
          What do you need?
          <select id="service" value={service} onChange={(e) => setService(e.target.value)}>
            {SERVICE_OPTIONS.map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
        <label htmlFor="package">
          Package
          <select id="package" value={choice} onChange={(e) => onChoice(e.target.value)}>
            {PACKAGE_CHOICES.map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
        <label htmlFor="message" className="full">
          What do you want to promote?
          <textarea id="message" rows={5} required value={form.message} onChange={(e) => set("message", e.target.value)} {...aria("message")} />
          {error("message")}
        </label>
        <div className="full send">
          <button className="button" type="submit">Send on WhatsApp</button>
          <span>Opens WhatsApp with this typed in. Prefer email? <a href={`mailto:${SITE.email}`}>{SITE.email}</a></span>
        </div>
        {brief && (
          <div className="full brief" role="status">
            <p>
              Press send in WhatsApp to finish. If it didn’t open,{" "}
              <a href={whatsapp(brief)} target="_blank" rel="noopener">open it here</a> or{" "}
              <a href={`mailto:${SITE.email}?subject=${encodeURIComponent("Enquiry from the website")}&body=${encodeURIComponent(brief)}`}>send it by email</a>.
            </p>
            <pre>{brief}</pre>
          </div>
        )}
      </form>
    </section>
  );
}
