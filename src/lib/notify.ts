import "server-only";
import { emailConfigured, sendToOwner } from "@/lib/email";

/** True once CALLMEBOT_APIKEY and CALLMEBOT_PHONE are set (the owner's WhatsApp, international digits, e.g. 447711050449). */
export const whatsappConfigured = () => Boolean(process.env.CALLMEBOT_APIKEY && process.env.CALLMEBOT_PHONE);

/** Sends a message to the owner's own WhatsApp through CallMeBot. Throws if sending fails. */
export async function sendWhatsAppToOwner(text: string) {
  const key = process.env.CALLMEBOT_APIKEY;
  const phone = process.env.CALLMEBOT_PHONE?.replace(/\D/g, "");
  if (!key || !phone) throw new Error("WhatsApp is not configured: set CALLMEBOT_APIKEY and CALLMEBOT_PHONE");

  const url = `https://api.callmebot.com/whatsapp.php?phone=${phone}&apikey=${encodeURIComponent(key)}&text=${encodeURIComponent(text)}`;
  // Give up after 4 seconds so a slow CallMeBot never holds up checkout; the email still goes.
  const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(4000) });
  const body = await res.text();
  // CallMeBot echoes the message, then says "Message queued" or the reason it failed, so read its words.
  const said = body.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  if (!res.ok || !/queued|message sent/i.test(said)) throw new Error(`CallMeBot ${res.status}: ${said.slice(-200)}`);
}

/** Can the server deliver to the owner by itself (email and/or WhatsApp)? */
export const anyChannelConfigured = () => emailConfigured() || whatsappConfigured();

/**
 * Sends the same order or enquiry to the owner by email and WhatsApp at once.
 * Returns how many channels delivered it; each failure is logged.
 */
export async function notifyOwner(label: string, subject: string, rows: [string, string][]) {
  const jobs: Promise<unknown>[] = [];
  const names: string[] = [];
  if (emailConfigured()) {
    jobs.push(sendToOwner(subject, rows));
    names.push("email");
  }
  if (whatsappConfigured()) {
    jobs.push(sendWhatsAppToOwner(`*${subject}*\n\n${rows.map(([k, v]) => `*${k}:* ${v}`).join("\n")}`));
    names.push("WhatsApp");
  }
  const results = await Promise.allSettled(jobs);
  let delivered = 0;
  results.forEach((r, i) => {
    if (r.status === "fulfilled") delivered++;
    else console.error(`${label}: ${names[i]} failed`, r.reason);
  });
  return delivered;
}
