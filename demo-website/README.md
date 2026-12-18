# Proof: café website demo (Next.js 16 + TypeScript)

A demo website for **Proof**, a fictional bakery and café, built as a portfolio piece.

- **Tabbed menu** with prices and dietary tags, plus arrow-key support
- **Online table booking:** choose a day, a free time slot, the party size and seating. Validated, with clear
  errors, a booking reference and a cancel option.
- **Live opening hours:** "Open now" status and today's row highlighted, worked out in the visitor's browser
- Responsive, light and dark themes, keyboard focus and reduced-motion support

## Accessibility

Built to WCAG 2.2 AA and checked with axe-core (0 violations in light, dark, phone, error and confirmation states)
and by booking a table with the keyboard alone.

- **Keyboard:** skip links to the main content and the booking form; day and time pickers are real radio buttons
  (arrow keys move between them); visible focus everywhere; focus isn't hidden under the sticky header
- **Screen readers:** errors are linked to their fields (`aria-describedby`) and announced with "Error:"; focus moves
  to the first problem, and to the confirmation after booking; party size and slot changes are announced in a
  polite live region; diet tags are read as "vegetarian", "vegan" and "gluten-free"; the hours table has a caption and
  row headers
- **Vision:** all text passes contrast checks; text sizes are in `rem`, so they follow the browser's text-size
  setting; the page reflows at 400% zoom (320px) without scrolling sideways; extra contrast under
  `prefers-contrast: more`, and the chosen day/time stay visible in Windows high-contrast mode
- **Motion:** animations and smooth scrolling are off with `prefers-reduced-motion`
- **Access in person:** an Access section covers parking, the entrance, the toilet, seating, the hearing loop, quiet
  hours and assistance dogs, and guests can choose access needs when they book

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # ESLint (Next 16 removed `next lint`)
npm run build    # static site in out/
```

Built on Next.js 16.5, React 19.3 and TypeScript 6.0, with 0 known vulnerabilities (`npm audit`) at the time of
writing. Run `npm audit` now and then, and update with `npm install next@latest eslint-config-next@latest`.

## Project layout

```
app/
  layout.tsx       fonts (next/font: Anybody + Instrument Sans) and <html>
  page.tsx         puts the sections in order
  globals.css      colours, type and all section styles
components/        Header, Hero (+ Poster, OpenNow), About, Menu, Book (+ BookingForm), Visit (+ HoursTable), Footer
lib/
  client-stores.ts browser-only values (clock, saved bookings) via useSyncExternalStore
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
