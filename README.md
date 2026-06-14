# Discount Pol Website

**Live site:** https://discount-pol.ru


Lightweight catalog website for discounted flooring products. It includes public home, catalog, category and product detail pages plus a protected admin panel for editing products, categories, badges, prices, contacts, page content, images and SEO data.

## Stack

- Next.js App Router
- React and TypeScript
- Vitest smoke tests
- JSON-backed content storage for simple deployments

## Getting started

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. The admin panel is available at `/admin`.

For local development, the admin password falls back to `admin` when `DISCOUNT_POL_ADMIN_PASSWORD` is not set. Production requires both admin environment variables below.

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `DISCOUNT_POL_ADMIN_PASSWORD` | Production | Admin panel password. |
| `DISCOUNT_POL_SESSION_SECRET` | Production | Long random value used to sign admin sessions. |
| `DISCOUNT_POL_DATA_DIR` | Optional | Directory for `content.json` and uploaded images. Defaults to `.data`. |

## Scripts

```bash
npm run dev       # start Next.js development server
npm run build     # create production build
npm run preview   # run built production app
npm test          # run smoke tests
```

Legacy Vite scripts are still available as `npm run vite:dev` and `npm run vite:build`.

## Publishing notes

- Keep `.env*`, `.data/`, `.next/`, `dist/`, local screenshots and Playwright MCP artifacts out of Git.
- Set `DISCOUNT_POL_ADMIN_PASSWORD` and `DISCOUNT_POL_SESSION_SECRET` before running in production.
- Uploaded files and edited content are stored outside the source tree when `DISCOUNT_POL_DATA_DIR` points to a persistent directory.
