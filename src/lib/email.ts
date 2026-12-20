import "server-only";
import { Resend } from "resend";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** True once RESEND_API_KEY and ORDER_EMAIL are set. Until then, forms hand over to WhatsApp. */
export const emailConfigured = () => Boolean(process.env.RESEND_API_KEY && process.env.ORDER_EMAIL);

/** Sends a simple table email to the shop owner. Throws if not configured or sending fails. */
export async function sendToOwner(subject: string, rows: [string, string][]) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.ORDER_EMAIL;
  const from = process.env.ORDER_FROM || "ABCHOPS Orders <onboarding@resend.dev>";
  if (!key || !to) throw new Error("Email is not configured: set RESEND_API_KEY and ORDER_EMAIL");

  const html = `<h2 style="font-family:sans-serif;color:#e3241b">${esc(subject)}</h2>
<table style="font-family:sans-serif;border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px;border:1px solid #eee;font-weight:bold;vertical-align:top">${esc(k)}</td><td style="padding:6px 12px;border:1px solid #eee;white-space:pre-line">${esc(v)}</td></tr>`
    )
    .join("")}</table>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

  const { error } = await new Resend(key).emails.send({ from, to, subject, html, text });
  if (error) throw new Error(error.message);
}

/** Trims a form value and caps its length. */
export const clean = (v: unknown, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");
export const validPhone = (p: string) => p.replace(/\D/g, "").length >= 10;
