# Julmi Fashion — Next.js E‑commerce Starter

Adidas‑inspired minimal e‑commerce built with Next.js 14 (App Router) + Tailwind.
Includes: home, product listing, product detail, cart (localStorage), checkout stub.

## Quick Start
```bash
npm i
npm run dev
# open http://localhost:3000
```

## Customize Branding
- Edit logo text in `components/Navbar.tsx`
- Colors/spacing in `tailwind.config.ts` and `app/globals.css`
- Dummy products in `data/products.ts` (add images to `public/images`)

## Pages
- `/` Home
- `/products` Listing
- `/products/[slug]` Detail
- `/cart` Cart
- `/checkout` Checkout (demo payment)
- `/search` Search
- `/sale` Sale

## Next Steps
- Replace demo images in `public/images`
- Connect a real DB and CMS (e.g., Prisma + PostgreSQL, or a headless CMS)
- Real payments with Razorpay/Stripe
- Auth (NextAuth) for orders/wishlist
- Add filters, reviews, etc.

> This is a clean base to quickly theme like adidas (black/white, bold type, clean grid, big imagery).
