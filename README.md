# Proof: café website demo (Next.js + TypeScript)

A demo website for **Proof**, a fictional bakery and café, built as a portfolio piece.

- **Tabbed menu** with prices and dietary tags, plus arrow-key support
- **Online table booking:** choose a day, a free time slot, the party size and seating. Validated, with clear
  errors, a booking reference and a cancel option.
- **Live opening hours:** "Open now" status and today's row highlighted, worked out in the visitor's browser
- Responsive, light and dark themes, keyboard focus and reduced-motion support

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

## Project layout

```
app/
  layout.tsx       fonts (next/font: Anybody + Instrument Sans) and <html>
  page.tsx         puts the sections in order
  globals.css      colours, type and all section styles
components/        Header, Hero (+ Poster, OpenNow), About, Menu, Book (+ BookingForm), Visit (+ HoursTable), Footer
lib/
  menu.ts          menu data and types
  hours.ts         opening hours and time helpers
  booking.ts       booking types, slots, availability and demo storage
```

Only the parts that need the visitor's clock or input are client components: `Menu`, `BookingForm`, `OpenNow`
and `HoursTable`.

## Bookings

This is a demo: bookings are saved in the visitor's browser (`localStorage`), and some slots are marked as taken so
you can see the availability working. To take real bookings, replace the code under the "Demo only" comment in
`components/BookingForm.tsx` with a `fetch` to an API route that saves to a database. That also means dropping
`output: "export"` and hosting on Vercel.

## Deploy

`npm run build` writes a static site to `out/`. For GitHub Pages under `https://<user>.github.io/<repo>/`, build
with `NEXT_PUBLIC_BASE_PATH=/<repo>`.

---

Proof is not a real business. The address, phone number (from Ofcom's range reserved for fiction) and email are
made up.
