# واحد كبدة | ONE KEBDA — Next.js

An Arabic-first, right-to-left ordering site for a small Egyptian restaurant, rebuilt in
**Next.js (App Router) + TypeScript** as a portfolio piece. Customers browse the printed
menu, add items (with a bread type or a portion size where it matters), and finish the
order in WhatsApp — no backend, no database, no payments.

The production site this was modelled on is a plain static build; this repo is the same
product written the way I would want to maintain it.

## Demo mode — this build does not place real orders

This is a portfolio build, not the live shop. `DEMO.enabled` in `lib/config.ts` is `true`,
and while it is on:

- the order is still built, validated and formatted exactly as in production, and the finish
  screen shows the message the restaurant would receive, with a copy button;
- the final button does **not** open a WhatsApp chat: `orderDestination()` returns `null`, so
  nothing is sent anywhere and the café's number is never contacted;
- a small banner says it is a demo, and the finish screen repeats it.

The real number stays in `RESTAURANT.whatsapp` in `lib/config.ts`, in one place, so it is
obvious what is switched off. Flipping `DEMO.enabled` to `false` is the only change needed to
turn this back into a live ordering site.

**Nothing you do in the demo reaches the restaurant.**

## Stack

| Concern | Choice | Why |
| --- | --- | --- |
| Framework | Next.js 16 (App Router) | Server components for the static shell, one client island for the order flow |
| Language | TypeScript, `strict` + `noUncheckedIndexedAccess` | The menu is data; the compiler should catch a mistyped price or option |
| Styling | CSS Modules + design tokens in `globals.css` | No utility-class soup, no runtime cost, styles stay next to the component that owns them |
| Fonts | `next/font/google` (Cairo) | Self-hosted at build time, no layout shift, no external request at runtime |
| State | `useReducer` + one context provider | The cart is a small state machine; a reducer keeps every transition explicit and testable |
| Tests | Vitest | Pure cart, validation and message logic is unit-tested without a DOM |

No UI kit, no state library, no CSS framework: every line is here to be read.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm test           # 17 unit tests
npm run typecheck  # tsc --noEmit
```

## Where things live

```
app/
  layout.tsx        <html lang="ar" dir="rtl">, Cairo, metadata/OG
  page.tsx          composes the page: header, menu, cart, sheets
  globals.css       design tokens (colours from the printed menu), shared button styles
components/
  order-provider.tsx   the only client store: cart reducer, persistence, sheets, toast
  header.tsx           logo, address, open/closed badge, calls to action
  open-status.tsx      "مفتوح دلوقتي" computed after mount (server has no local clock)
  category-nav.tsx     sticky chips, active section via IntersectionObserver
  menu-board.tsx       menu cards and item rows
  item-picker.tsx      size / bread sheet with a disabled-until-complete action
  cart-bar.tsx         sticky total bar
  cart-sheet.tsx       cart → checkout → done in one sheet
  checkout-form.tsx    form state and validation wiring
  order-done.tsx       post-hand-off screen
  sheet.tsx            shared bottom sheet: backdrop, Escape, focus, scroll lock
  toast.tsx            aria-live confirmation
lib/
  types.ts          domain types (discriminated union for single/sized items)
  config.ts         restaurant data: numbers, hours, delivery note, currency
  menu.ts           the menu itself, transcribed from the printed menu
  cart.ts           pure functions: add, quantity, totals, grouping, labels
  whatsapp.ts       message builder + wa.me link (pure)
  validate.ts       phone normalisation (Arabic digits, +20) and order validation
  storage.ts        guarded localStorage access
  logo.ts           inlined wordmark (keeps the repo text-only, no extra request)
  *.test.ts         unit tests
```

## Decisions worth noticing

- **Pure core, thin UI.** `lib/cart.ts` and `lib/whatsapp.ts` are plain functions with no
  React and no DOM. The reducer, the unit tests and the components all call the same code,
  so the order message cannot drift from what the cart shows.
- **One store, one motion.** Cart, sheet view, picker target and toasts live in a single
  reducer-backed context. Opening the cart, going to checkout and landing on the "sent"
  screen are view states, not routes, which is what makes the flow feel like one gesture
  on a phone.
- **Typed menu.** Items are a discriminated union (`kind: 'single' | 'sized'`), so a sized
  item without options or a price read from the wrong shape is a compile error. Categories
  can declare `bread: ['فينو', 'بلدي']` and every item in them inherits the question.
- **Accessibility.** The sheets are real dialogs (`role="dialog"`, `aria-modal`, labelled by
  their heading), focus moves into the sheet and Escape closes it, the mode toggle uses
  `aria-pressed`, invalid fields carry `aria-invalid` and are described by their error text,
  the toast is a polite live region, and every icon-only button has a label.
- **RTL by construction.** `dir="rtl"` on `<html>`, logical properties in CSS
  (`margin-inline`, `inset`), and prices isolated with `unicode-bidi` so digits and currency
  never flip.
- **No hydration surprises.** Anything that depends on the browser (saved cart, open/closed
  status, the clock) is read after mount, so the server HTML and the first client render
  always match.
- **Storage that fails quietly.** `lib/storage.ts` guards against SSR, private mode and
  quota errors; a customer can always place an order even when persistence is unavailable.

## Order flow

1. Tap an item. Sandwiches ask for a bread; two-price items ask for a size; both at once for
   a sized sandwich. The add button stays disabled and names what is missing.
2. The sticky bar shows the running total. The cart keeps a separate line per bread, so two
   sandwiches with different bread never merge.
3. Checkout collects name, mobile and address (address is optional for pickup). The phone is
   normalised from Arabic-Indic digits or a `+20` prefix before it is validated.
4. On submit the order is formatted into a WhatsApp message grouped by category with
   continuous numbering, the total, the "delivery not included" note and the customer
   details, then handed to `wa.me`.
5. Name, phone and address are remembered on the device, and the previous order can be
   restored in one tap («اطلب نفس الطلب»). «مسح بياناتي» forgets both.

## Notes

- Menu prices are in EGP and come from the printed menu. Change them in `lib/menu.ts`.
- Restaurant details (phones, hours, delivery note) live in `lib/config.ts`.
- The WhatsApp number is a `wa.me` deep link on purpose: the shop keeps using the number it
  already answers on, and the site needs no API keys or server.
