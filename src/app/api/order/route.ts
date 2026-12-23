import { NextResponse } from "next/server";
import { clean, validPhone } from "@/lib/email";
import { anyChannelConfigured, notifyOwner } from "@/lib/notify";
import { productById } from "@/lib/products";
import { deliveryFee, money, site } from "@/lib/site";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const name = clean(body.name, 100);
  const phone = clean(body.phone, 30);
  const mode = body.mode === "Collection" ? "Collection" : "Delivery";
  const address = clean(body.address, 300);
  const postcode = clean(body.postcode, 12).toUpperCase();
  const when = clean(body.when, 100) || "ASAP";
  const pay = site.paymentOptions.includes(body.pay as never) ? String(body.pay) : site.paymentOptions[0];
  const notes = clean(body.notes, 1000);

  // Prices are taken from the server's menu, never from the browser.
  const raw = Array.isArray(body.items) ? body.items : [];
  const items = raw
    .map((i: { id?: unknown; qty?: unknown }) => {
      const p = productById.get(String(i?.id));
      const qty = Math.min(500, Math.max(0, Math.floor(Number(i?.qty) || 0)));
      return p && qty > 0 ? { ...p, qty, line: p.price * qty } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  if (!items.length) return NextResponse.json({ error: "Your order is empty." }, { status: 400 });
  if (!name) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (!validPhone(phone)) return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 });
  if (mode === "Delivery" && (!address || !postcode))
    return NextResponse.json({ error: "Please enter your delivery address and postcode." }, { status: 400 });

  const delivery = mode === "Delivery" ? deliveryFee(postcode) : 0;
  if (delivery === null) return NextResponse.json({ error: "Please enter a full UK postcode." }, { status: 400 });

  const subtotal = items.reduce((a, i) => a + i.line, 0);
  const total = subtotal + delivery;
  const orderNo = "ABC-" + Date.now().toString(36).toUpperCase().slice(-6);

  // The hidden "website" spam trap is filled: no email. A real customer (e.g. one whose browser autofilled it)
  // still finishes on WhatsApp; bots don't.
  if (clean(body.website)) {
    console.warn(`Order ${orderNo}: spam trap filled, handed to WhatsApp instead of email`);
    return NextResponse.json({ ok: true, orderNo, total, via: "whatsapp" });
  }

  // Nothing set up yet: the browser sends the order on WhatsApp instead.
  if (!anyChannelConfigured()) return NextResponse.json({ ok: true, orderNo, total, via: "whatsapp" });

  // Sent to the owner by email and WhatsApp at once; one getting through is enough.
  const delivered = await notifyOwner(`Order ${orderNo}`, `New ABCHOPS order ${orderNo} – ${money(total)}`, [
    ["Order number", orderNo],
    ["Items", items.map((i) => `${i.qty} × ${i.name} = ${money(i.line)}`).join("\n")],
    ["Subtotal", money(subtotal)],
    ["Delivery", mode === "Delivery" ? money(delivery) : "Collection"],
    ["Total", money(total)],
    ["Customer", name],
    ["Phone", phone],
    ["Address", mode === "Delivery" ? `${address}, ${postcode}` : "-"],
    ["When", when],
    ["Payment", pay],
    ["Notes", notes || "-"],
  ]);
  if (!delivered) return NextResponse.json({ error: "We couldn't send your order online." }, { status: 502 });

  return NextResponse.json({ ok: true, orderNo, total });
}
