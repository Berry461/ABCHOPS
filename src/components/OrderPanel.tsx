"use client";

import { useEffect, useRef, useState } from "react";
import { money, site, waLink } from "@/lib/site";
import { useCart } from "./CartProvider";

/** "2026-12-24" + "14:30" → "Thursday 24 December, 2:30pm"; blank date → "ASAP". */
function formatWhen(date?: string, time?: string) {
  if (!date) return time ? `As soon as possible, around ${formatTime(time)}` : "ASAP";
  const d = new Date(`${date}T12:00:00`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  return time ? `${d}, ${formatTime(time)}` : d;
}
const formatTime = (t: string) =>
  new Date(`2000-01-01T${t}`).toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit", hour12: true }).replace(" ", "");

type Done = { orderNo: string; name: string; pay: string; text: string; viaWhatsApp: boolean };

export function OrderPanel() {
  const cart = useCart();
  const [err, setErr] = useState<React.ReactNode>("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<Done | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const isDelivery = cart.mode === "Delivery";
  const [today, setToday] = useState<string>();
  // Set after load (not during the build) so the calendar can't offer past days.
  useEffect(() => setToday(new Date().toLocaleDateString("en-CA")), []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr("");
    const form = e.currentTarget;
    const f = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (f.date && today && f.date < today) return setErr("Please pick today or a later date.");
    f.when = formatWhen(f.date, f.time);
    if (!cart.lines.length) return setErr("Add at least one snack or pack to your order.");
    if (!f.name?.trim()) return setErr("Please enter your name.");
    if ((f.phone ?? "").replace(/\D/g, "").length < 10) return setErr("Please enter a valid phone number.");
    if (isDelivery && (!f.address?.trim() || !f.postcode?.trim()))
      return setErr("Please enter your delivery address and postcode.");
    if (cart.delivery === null) return setErr("Please enter a full UK postcode, e.g. SR1 3AA.");

    const text = [
      "New order",
      ...cart.lines.map((l) => `${l.qty} x ${l.name} = ${money(l.line)}`),
      isDelivery ? `Delivery: ${money(cart.delivery)}` : "Collection",
      `TOTAL: ${money(cart.total)}`,
      `Name: ${f.name}`,
      `Phone: ${f.phone}`,
      isDelivery ? `Address: ${f.address}, ${f.postcode}` : "",
      `When: ${f.when}`,
      `Payment: ${f.pay}`,
      f.notes ? `Notes: ${f.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    setSending(true);
    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, mode: cart.mode, items: cart.lines.map((l) => ({ id: l.id, qty: l.qty })) }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error);
      setDone({
        orderNo: data.orderNo,
        name: f.name,
        pay: f.pay,
        text: `Order ${data.orderNo}\n${text}`,
        viaWhatsApp: data.via === "whatsapp",
      });
      dialog.current?.showModal();
      cart.clear();
      form.reset();
    } catch (x) {
      setErr(
        <>
          {(x as Error).message || "We couldn't send your order online."} Please{" "}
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
    <aside className="order" id="order" aria-labelledby="orderT">
      <h2 id="orderT">Your order</h2>
      <ul className="lines">
        {cart.lines.length ? (
          cart.lines.map((l) => (
            <li key={l.id}>
              <span>
                {l.qty} × {l.name}
              </span>
              <span>{money(l.line)}</span>
            </li>
          ))
        ) : (
          <li className="empty">Nothing yet. Tap + on a snack or pack to add it.</li>
        )}
      </ul>
      <div className="tot">
        <span>Subtotal</span>
        <span>{money(cart.subtotal)}</span>
      </div>
      {isDelivery && (
        <div className="tot">
          <span>Delivery</span>
          <span>{cart.delivery === null ? "Enter postcode" : money(cart.delivery)}</span>
        </div>
      )}
      <div className="tot big">
        <span>{cart.delivery === null ? "Total before delivery" : "Total"}</span>
        <span>{money(cart.total)}</span>
      </div>

      <form onSubmit={submit} noValidate>
        {/* Spam trap: bots fill it, people never see it. readOnly stops browser autofill from filling it. */}
        <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" readOnly />
        <label>
          Full name
          <input name="name" autoComplete="name" />
        </label>
        <label>
          Phone / WhatsApp number
          <input name="phone" type="tel" autoComplete="tel" placeholder="07..." />
        </label>
        <div className="seg" role="radiogroup" aria-label="Delivery or collection">
          {(["Delivery", "Collection"] as const).map((m) => (
            <label key={m}>
              <input type="radio" name="modeRadio" checked={cart.mode === m} onChange={() => cart.setMode(m)} /> {m}
            </label>
          ))}
        </div>
        <div className="addr" hidden={!isDelivery}>
          <label>
            Delivery address
            <textarea name="address" autoComplete="street-address" placeholder="House number and street, town" />
          </label>
          <label>
            Postcode
            <input
              name="postcode"
              autoComplete="postal-code"
              value={cart.postcode}
              onChange={(e) => cart.setPostcode(e.target.value)}
            />
          </label>
          <p className="note">
            Delivery is {money(site.delivery.local)} within Sunderland and {money(site.delivery.outside)} outside
            Sunderland.
          </p>
        </div>
        <fieldset className="when">
          <legend>When do you need it?</legend>
          <div className="two">
            <label>
              Date
              <input name="date" type="date" min={today} />
            </label>
            <label>
              Time (optional)
              <input name="time" type="time" step={900} />
            </label>
          </div>
          <p className="note">Leave blank for as soon as possible.</p>
        </fieldset>
        <label>
          Payment
          <select name="pay">
            {site.paymentOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
        <label>
          Notes (optional)
          <textarea name="notes" placeholder="Extra pepper, allergies, party theme…" />
        </label>
        <p className="err" role="alert">
          {err}
        </p>
        <button className="send" type="submit" disabled={sending}>
          {sending ? "Sending…" : "Place order"}
        </button>
      </form>

      <dialog ref={dialog}>
        <h2>{done?.viaWhatsApp ? "One last step" : "Order received!"}</h2>
        {done && (
          <>
            <p>
              Thank you, <b>{done.name}</b>. Your order number is <b>{done.orderNo}</b>.{" "}
              {done.viaWhatsApp
                ? "Tap the button below to send your order to us on WhatsApp, and we'll confirm it there."
                : "We'll call or WhatsApp you shortly to confirm."}
            </p>
            {done.pay === "Bank transfer" && !site.bankDetails.includes("__") && (
              <p>
                Pay by bank transfer to: {site.bankDetails}. Use {done.orderNo} as the reference.
              </p>
            )}
          </>
        )}
        <div className="btns">
          <a className="wa" href={waLink(done?.text)} target="_blank" rel="noopener">
            {done?.viaWhatsApp ? "Send order on WhatsApp" : "Also send on WhatsApp"}
          </a>
          <button className="okb" type="button" onClick={() => dialog.current?.close()}>
            Done
          </button>
        </div>
      </dialog>
    </aside>
  );
}
