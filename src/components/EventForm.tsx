"use client";

import { useState } from "react";
import { waLink } from "@/lib/site";

const types = ["Wedding", "Birthday", "Office / corporate", "Church / community", "Other"];
const packs = ["Cups", "Cones", "Boxes", "Party trays", "Not sure yet"];

export function EventForm() {
  const [err, setErr] = useState<React.ReactNode>("");
  const [ok, setOk] = useState<React.ReactNode>("");
  const [sending, setSending] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr("");
    setOk("");
    const form = e.currentTarget;
    const f = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (!f.name?.trim()) return setErr("Please enter your name.");
    if ((f.phone ?? "").replace(/\D/g, "").length < 10) return setErr("Please enter a valid phone number.");
    if (!f.date || !f.guests) return setErr("Please add the event date and number of guests.");
    const text = `Event enquiry\n${f.type} on ${f.date} for ${f.guests} guests\nPackaging: ${f.pack}\nName: ${f.name}\nPhone: ${f.phone}\n${f.notes ?? ""}`;

    setSending(true);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(f),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error);
      setOk(
        data.via === "whatsapp" ? (
          <>
            Almost done:{" "}
            <a href={waLink(text)} target="_blank" rel="noopener">
              tap here to send your request on WhatsApp
            </a>{" "}
            and we&apos;ll reply with a quote.
          </>
        ) : (
          "Thanks! We've got your request and will send you a quote shortly."
        )
      );
      form.reset();
    } catch (x) {
      setErr(
        <>
          {(x as Error).message || "We couldn't send that online."} Please{" "}
          <a href={waLink(text)} target="_blank" rel="noopener">
            send it on WhatsApp
          </a>{" "}
          instead.
        </>
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="eform" onSubmit={submit} noValidate>
      <h3>Get an event quote</h3>
      {/* Spam trap: bots fill it, people never see it. readOnly stops browser autofill from filling it. */}
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" readOnly />
      <label>
        Your name
        <input name="name" autoComplete="name" />
      </label>
      <label>
        Phone / WhatsApp
        <input name="phone" type="tel" autoComplete="tel" />
      </label>
      <div className="two">
        <label>
          Event date
          <input name="date" type="date" />
        </label>
        <label>
          Guests
          <input name="guests" type="number" min={1} inputMode="numeric" />
        </label>
      </div>
      <label>
        Event type
        <select name="type">
          {types.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label>
        Packaging
        <select name="pack">
          {packs.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label>
        Location and details
        <textarea name="notes" placeholder="Venue/town, custom stickers, dietary needs…" />
      </label>
      <p className="err" role="alert">
        {err}
      </p>
      <p className="ok" role="status">
        {ok}
      </p>
      <button className="send" type="submit" disabled={sending}>
        {sending ? "Sending…" : "Request a quote"}
      </button>
    </form>
  );
}
