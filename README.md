# AutoPrime Rentals & Motors

A static-first, full-stack-ready automotive website for car rentals, cars for sale, and auto equipment or consumables.

The visual direction follows `DESIGN-tesla.md`: minimal, photography-first, full-viewport sections, calm typography, flat surfaces, no decorative shadows, no gradients, and one Electric Blue CTA accent.

## Tech Stack

- Next.js 15.5.19 with App Router
- TypeScript
- Tailwind CSS
- Local shadcn-style UI primitives
- lucide-react icons
- Future PostgreSQL database with Prisma
- Future Supabase database, auth, and image storage
- Future Auth.js or Supabase Auth
- Future Resend email notifications
- Future PayMongo payments for the Philippines
- Future Vercel deployment

Next is pinned to 15.5.19 because this machine currently runs Node 18.19.1. The latest Next 16 line requires Node 20.9 or newer.

## Pages Included

- Home
- Car Rentals
- Rental Car Detail
- Cars for Sale
- Car for Sale Detail
- Auto Products
- Product Detail
- About
- Contact
- FAQ

## Mock Data

All business content is currently loaded from files in `src/data`.

- `rentalCars.ts`: rental vehicles
- `saleCars.ts`: vehicles for sale
- `products.ts`: equipment and consumables
- `branches.ts`: branch placeholders
- `faqs.ts`: common customer questions
- `testimonials.ts`: mock testimonials

Images use remote demo photography from free stock sources. Replace them with brand-owned, logo-safe photography before production.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verification

```bash
npm run lint
npm run build
```

## Placeholder APIs

The first version includes mock POST routes:

- `POST /api/contact`
- `POST /api/rental-inquiries`
- `POST /api/sale-inquiries`
- `POST /api/product-inquiries`

Each route reads JSON, validates required fields, and returns a mock success response.

Future backend routes to add:

- `GET /api/rentals`
- `GET /api/rentals/:id`
- `POST /api/rental-inquiries`
- `GET /api/cars-for-sale`
- `GET /api/cars-for-sale/:id`
- `POST /api/sale-inquiries`
- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/product-inquiries`
- `POST /api/contact`

## Future Database Plan

The planned database tables are:

- users
- vehicles
- vehicle_images
- rental_bookings
- sale_inquiries
- products
- product_categories
- product_orders
- product_order_items
- contact_inquiries
- branches
- admins
- payments
- inventory_logs

`prisma/schema.prisma.placeholder` documents the planned schema direction without enabling a database yet.

## Future Integrations

- Supabase: database, auth, and file/image storage
- Prisma: typed database access
- Auth.js or Supabase Auth: customer and admin authentication
- PayMongo: card, e-wallet, and local payment flows
- Resend: customer confirmations and admin notifications
- Vercel: hosting, environment variables, and deployment previews

## Replacing Images

Place production images in `public/images/cars`, `public/images/products`, and `public/images/banners`, then update the image fields in `src/data`. Use photos with no visible brand marks, no readable license plates, and strong composition for full-bleed sections.
