# Dev Boyz Restaurant & Event Center

Demo website. Next.js 15, TypeScript, Tailwind CSS 4, Motion (Framer Motion), Lenis.

## Run it

Needs Node.js 20 or newer.

    npm install
    npm run dev

Open http://localhost:3000. For the fast production version: `npm run build`, then `npm start`.

## Edit it

- **All text, dishes, prices, socials and the owner bio:** `lib/content.ts`
- **Owner photo:** put the picture in `public/owner.jpg`, then set `photo: "/owner.jpg"` under `owner` in `lib/content.ts`
- **Colours:** the `@theme` block in `app/globals.css`
- **Bookings and orders** are demos. Connect them in `components/Booking.tsx` (`submit`) and `components/OrderSheet.tsx` ("Place order")

## Confirm before going live

Prices, social links, the 12.12.12 date, 350 capacity, 60+ dishes and loyalty rules are placeholders.
Photos load from Unsplash, so they need an internet connection.
