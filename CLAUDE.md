# ABCHOPS website – agent guide

Read this whole file before changing anything. It explains what the project is, how it is built, the rules to follow, and the tasks waiting to be done.

## What this is

An online ordering website for **ABCHOPS**, a UK-based business selling Nigerian small chops (springrolls, samosa, puff-puff, chicken, meat pie, mosa, fish pie, fish roll, egg roll) as single snacks, ready-made packs (cups, gift boxes, cones, foil trays, party boxes), and event catering.

Customers add items to an order, fill in their details, and press **Place order**. The order goes to the owner by email, through Resend. Customers planning events use the **Get an event quote** form, which works the same way. Every form also has a WhatsApp fallback.

The site is built for a client by Opeyemi (GitHub: Berry461). It is hosted on **Netlify** and deploys from the `main` branch on GitHub.

## Tech stack

- Next.js 16 (App Router) with Turbopack, React 19, TypeScript (strict)
- Plain CSS in `src/app/globals.css` (no Tailwind, no CSS-in-JS)
- Font: Montserrat (weights 500–800, body text 500), bundled through `@fontsource/montserrat` static files: chosen by the client in December 2026 to match the logo and look sharper on Windows. Do not switch to `next/font/google` (it fails in offline or sandboxed builds) or to a variable font (renders jagged on Windows).
- Email: `resend` package, server-side only
- Hosting: Netlify (`netlify.toml`, Node 22). Must also run on Vercel without changes.

## Commands

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm run build      # must pass before every commit
```

## Project layout

```
src/
  app/
    page.tsx              home page: hero, menu, packs, order panel, events, footer
    layout.tsx            html shell, font import, CartProvider, theme script, loading screen with logo (once per visit, max 2.5s)
    globals.css           all styles; colour tokens at the top (:root)
    icon.jpg              favicon
    api/order/route.ts    POST: validates order, recalculates prices server-side, emails owner
    api/enquiry/route.ts  POST: validates event quote request, emails owner
  components/
    CartProvider.tsx      client cart state (React context): qty per product, delivery/collection mode, totals
    Header.tsx            sticky header with logo, nav (menu button under 700px), light/dark switch, cart icon with count
    ProductCard.tsx       menu card: photo, name + price, details, QtyButtons (one card per row on phones)
    QtyButtons.tsx        "Add to order" button that becomes a − n + stepper
    SeasonMenu.tsx        seasonal banner and packages section, currently New Year (site.season)
    SeasonPopup.tsx       seasonal packages popup, once per visit after the loading screen (site.season)
    Effects.tsx           scroll-reveal for cards and the "added" toast
    OrderPanel.tsx        order summary, checkout form, confirmation dialog
    EventForm.tsx         event quote form
    SnackArt.tsx          SVG drawings for snacks without a photo yet
  lib/
    site.ts               shop settings: phone, WhatsApp, currency (GBP), delivery fee, bank details, money(), waLink()
    products.ts           menu, packs and event gallery
    email.ts              sendToOwner(), clean(), validPhone() (server-only)
    notify.ts             notifyOwner(): email + WhatsApp (CallMeBot) together (server-only)
public/img/               product and gallery photos (.jpg)
public/video/             cones.mp4 (hero), boxes.mp4 (events gallery) + poster .jpg files
```

## Environment variables

Set in `.env.local` locally and in Netlify under Project configuration → Environment variables. Never commit them.

| Name | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key (`re_...`) |
| `ORDER_EMAIL` | Where orders and enquiries are sent |
| `ORDER_FROM` | Sender, e.g. `ABCHOPS Orders <onboarding@resend.dev>` |
| `CALLMEBOT_APIKEY` | CallMeBot key for the owner's WhatsApp (free; the owner gets it by messaging the CallMeBot bot from their phone) |
| `CALLMEBOT_PHONE` | The owner's WhatsApp number that registered with CallMeBot, e.g. `447711050449` |

Every order and event enquiry is sent to the owner by **email and WhatsApp at the same time** (`notifyOwner()` in `src/lib/notify.ts`). If either one gets through, the customer sees success; failures are logged in Netlify's function logs. Only when both fail does the customer get the error with the WhatsApp link. With neither set up, the browser hands the order to WhatsApp.

They are **not set yet**: the client has not given an email address. Until they are set, the site must still work for demos by handing orders over to WhatsApp (see Task 1).

## Business details

- Currency: GBP (£), locale `en-GB`, UK postcodes. Delivery or collection.
- Footer phone: `+44 7711 050449` (international format, no leading 0)
- WhatsApp: `447711050449`, the same number as the footer phone (confirmed by the client, December 2026). Test messages reach the client's real WhatsApp.
- Prices in `products.ts` are confirmed by the client (December 2026).
- Delivery is £5 within Sunderland (SR1–SR6) and £10 outside, worked out from the postcode by `deliveryFee()` in `site.ts`, on the page and again on the server.
- Seasonal packages (now **New Year**: Big Celebration Pack £70, Party Treat £40, Mini Treat £25, confirmed by the client in January 2027) are the `category: "season"` products in `products.ts`. `site.season.name` sets the title everywhere (banner, nav, section, popup, WhatsApp text) and the section anchor (`#new-year`); `site.season.active` switches them all on or off; `site.season.orderBy` shows the order deadline.
- Bank details in `site.ts` are confirmed by the client (December 2026). The dialog hides them if they ever contain `__` again.
- Brand colours: red `#e3241b`, charcoal `#2b2b2b`, orange `#f39a1e`. The logo is `public/img/logo.jpg` (mascots and wordmark together): always show it whole, never cropped or split.

## Rules

1. **Prices are server-authoritative.** `api/order/route.ts` ignores any price sent by the browser and recalculates from `products.ts`. Keep it that way.
2. Keep the hidden honeypot input (`name="website"`, class `hp`, `readOnly` so browser autofill skips it) on both forms, and the matching check in both API routes. When it is filled, the routes send no email but hand over to WhatsApp, so a real customer never loses an order.
3. Every user-facing failure must offer the WhatsApp fallback link (`waLink(text)` with the order or enquiry pre-filled).
4. Product and settings changes go in `products.ts` and `site.ts`, not hard-coded in components.
5. Do not add photos or video that show identifiable guests, staff or personalised stickers with people's faces or names.
6. Keep pages fast: compress new images to roughly 700–1100px wide JPEGs, and new video to H.264 MP4 around 540px wide with no audio, a few seconds long, under ~1.5 MB.
7. Mobile first: check layouts at 390px wide. Tap targets at least 44px. Inputs at 16px.
8. Run `npm run typecheck` and `npm run build` before committing. Both must pass.
9. **Git:** small, clear commit messages. **Do not add any "Co-Authored-By: Claude" line, "Generated with Claude" text, or any Claude/AI attribution to commits or PRs.**
10. Do not commit `.env*` files, `node_modules`, or `.next`.

---

## Task 1 (do this now): hand orders over to WhatsApp while email is not set up

**Problem:** with no Resend key, `/api/order` and `/api/enquiry` return a 502 error, and the page shows a red "We couldn't send your order online" message. For client demos, it should instead finish smoothly through WhatsApp.

**Required behaviour:**
- If `RESEND_API_KEY` or `ORDER_EMAIL` is missing, both API routes still validate the input, then return success with `via: "whatsapp"` instead of trying to email.
- The order confirmation dialog then says **"One last step"**, explains that tapping the button sends the order on WhatsApp, and the green button reads **"Send order on WhatsApp"**. The pre-filled message starts with `Order <orderNo>`.
- When email is configured, everything behaves as before: "Order received!" and an "Also send on WhatsApp" button.
- The event form shows a green message with a link: "Almost done: tap here to send your request on WhatsApp and we'll reply with a quote."
- The bank details paragraph in the dialog is hidden while `site.bankDetails` still contains `__`.

**Changes:**

1. `src/lib/email.ts`: add above `sendToOwner`:
   ```ts
   /** True once RESEND_API_KEY and ORDER_EMAIL are set. Until then, forms hand over to WhatsApp. */
   export const emailConfigured = () => Boolean(process.env.RESEND_API_KEY && process.env.ORDER_EMAIL);
   ```

2. `src/app/api/order/route.ts`: import `emailConfigured`. After `orderNo` is created and before the `try { await sendToOwner(...)`, add:
   ```ts
   // No email set up yet: the browser sends the order on WhatsApp instead.
   if (!emailConfigured()) return NextResponse.json({ ok: true, orderNo, total, via: "whatsapp" });
   ```

3. `src/app/api/enquiry/route.ts`: import `emailConfigured`. After validation, before sending, add:
   ```ts
   if (!emailConfigured()) return NextResponse.json({ ok: true, via: "whatsapp" });
   ```

4. `src/components/OrderPanel.tsx`:
   - Add `viaWhatsApp: boolean` to the `Done` type.
   - On success: `setDone({ orderNo: data.orderNo, name: f.name, pay: f.pay, text: \`Order ${data.orderNo}\n${text}\`, viaWhatsApp: data.via === "whatsapp" })`.
   - Dialog heading: `{done?.viaWhatsApp ? "One last step" : "Order received!"}`.
   - Dialog text when `viaWhatsApp`: "Thank you, **{name}**. Your order number is **{orderNo}**. Tap the button below to send your order to us on WhatsApp, and we'll confirm it there." Otherwise keep the existing text.
   - Bank paragraph condition: `done.pay === "Bank transfer" && !site.bankDetails.includes("__")`.
   - WhatsApp button label: `{done?.viaWhatsApp ? "Send order on WhatsApp" : "Also send on WhatsApp"}`.

5. `src/components/EventForm.tsx`:
   - Change `ok` state to `useState<React.ReactNode>("")`.
   - On success, if `data.via === "whatsapp"`, set `ok` to: `Almost done:` + link `waLink(text)` with text "tap here to send your request on WhatsApp" + " and we'll reply with a quote." Otherwise keep the existing thanks message.

6. `src/app/globals.css`: add `.eform .ok a{color:#1b7a3a}`.

**Check:** with no `.env.local`, run `npm run build && npm start`, add an item, fill in name, phone, address and postcode, and place an order. You should see "One last step", and the button's link should start with `https://wa.me/447711050449?text=Order%20ABC-`. Submit the event form with a date and guest count, and the green WhatsApp link should appear. Then run typecheck and build, and commit with a message like `Hand orders over to WhatsApp until email is set up` (no AI attribution).

---

## Backlog (only when asked)

- Swap in the client's own photos for mosa, fish pie, fish roll and egg roll when available (current ones were supplied by the client in December 2026). `SnackArt` drawings remain as a fallback for any product without `image`.
- Confirm what the rough, craggy fried balls in `partybox.jpg` are, and add them to the menu if they're sold.
- Lighter hero: load `cones.mp4` only when visible, or offer a poster-only version on slow connections, to save Netlify bandwidth credits.
- Save orders to a database (e.g. Supabase or Neon) and add an `/admin` page behind a login.
- Stripe Checkout for card payments (UK).
- Finer delivery zones by postcode (only Sunderland and outside exist today).
- Customer confirmation emails, once a domain is verified in Resend.