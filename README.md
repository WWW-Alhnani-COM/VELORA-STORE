# VELORA — Perfume House

A premium, bilingual fragrance-commerce experience built for discovering distinctive scents.

## Brand direction
- Identity: VELORA — Perfume House.
- Palette: Charcoal `#11100F`, warm ivory `#F5F1E9`, champagne gold `#C5A46D`, muted stone `#8A8175`.
- Tone: refined, editorial, calm and product-led.
- Languages: Arabic and English, including RTL layout.
- Catalog: fragrance categories and products are managed through the store API and admin workspace.

## Architecture
- `frontend`: Next.js App Router, React, TypeScript, Tailwind CSS and Motion.
- `backend`: ASP.NET Core 10 Web API, modular-monolith solution structure.
- `database`: PostgreSQL on Neon.
- `docs`: architecture, API conventions, security and delivery plan.

## Product experience
- Responsive storefront, catalog search, product details, favorites, cart and account flows.
- Product and category content remains API-driven.
- The initial migration supplies 20 illustrative VELORA fragrance records with example USD prices and zero stock; verify product details, prices, images and inventory in the admin workspace before opening sales.
- Payment provider integration remains configurable and is not changed by this visual rebrand.
- Set `NEXT_PUBLIC_API_BASE_URL` to the VELORA API deployment URL before deploying the frontend. Do not point it to the Sport Store API.
- Hosting target: Render.
- Encrypted PostgreSQL backup workflow: see [Database backup and restore](docs/DATABASE_BACKUPS.md).

## Local development
See [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md). The .NET SDK 10 and Node.js 22+ are required.

## Frontend
```bash
cd frontend
npm install
npm run dev
```
