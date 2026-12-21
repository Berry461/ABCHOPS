import { NextResponse } from "next/server";
import { clean, emailConfigured, sendToOwner, validPhone } from "@/lib/email";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const name = clean(body.name, 100);
  const phone = clean(body.phone, 30);
  const date = clean(body.date, 20);
  const guests = Math.floor(Number(body.guests) || 0);
  const type = clean(body.type, 50) || "Other";
  const pack = clean(body.pack, 50) || "Not sure yet";
  const notes = clean(body.notes, 1500);

  if (!name) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (!validPhone(phone)) return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 });
  if (!date || guests < 1) return NextResponse.json({ error: "Please add the event date and number of guests." }, { status: 400 });

  // Spam trap filled: no email; a real person still finishes on WhatsApp (see order route).
  if (clean(body.website)) {
    console.warn("Enquiry: spam trap filled, handed to WhatsApp instead of email");
    return NextResponse.json({ ok: true, via: "whatsapp" });
  }

  // No email set up yet: the browser sends the request on WhatsApp instead.
  if (!emailConfigured()) return NextResponse.json({ ok: true, via: "whatsapp" });

  try {
    await sendToOwner(`ABCHOPS event enquiry – ${type}, ${date}, ${guests} guests`, [
      ["Name", name],
      ["Phone", phone],
      ["Event type", type],
      ["Date", date],
      ["Guests", String(guests)],
      ["Packaging", pack],
      ["Details", notes || "-"],
    ]);
  } catch (e) {
    console.error("Enquiry email failed", e);
    return NextResponse.json({ error: "We couldn't send that online." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
