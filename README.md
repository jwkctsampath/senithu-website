# Senithu Software Solutions — Marketing site

Premium enterprise marketing site for **Senithu Software Solutions**, built with **Next.js 16**, **Tailwind CSS v4**, and **Framer Motion** (scroll-reveal). Includes service landing pages, SEO metadata, `sitemap.xml`, `robots.txt`, a **Get a quote** form with validation, and an embedded **Google Map** (Kotugoda).

## Scripts

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (.next output for Vercel)
npm run start    # run production server locally
npm run lint
```

## Environment

Copy `.env.example` to `.env.local` and set your public URL (no trailing slash):

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
```

Used for canonical URLs, Open Graph, `sitemap.xml`, and `robots.txt`. In Vercel, add the same variable in **Project → Settings → Environment Variables**.

## Deploy to GitHub + Vercel

1. **GitHub**
   - Create a new repository.
   - From this folder:
     ```bash
     git init
     git add .
     git commit -m "Initial Senithu site"
     git branch -M main
     git remote add origin https://github.com/<you>/<repo>.git
     git push -u origin main
     ```

2. **Vercel**
   - Go to [vercel.com](https://vercel.com) → **Add New Project** → import the GitHub repo.
   - Framework: **Next.js** (auto-detected).
   - Set `NEXT_PUBLIC_SITE_URL` to your production URL (e.g. `https://senithu.lk` or your `*.vercel.app` URL).
   - Deploy. Vercel runs `next build` and serves the app with SSR/API routes.

## Quote form & email

`POST /api/quote` validates submissions and returns JSON. In development, payloads are logged to the server console. To email leads in production, connect this route to [Resend](https://resend.com), [SendGrid](https://sendgrid.com), or your CRM webhook.

## Lighthouse / performance

The UI uses vector **service illustrations** (no large bitmaps) for fast LCP. For a **100 SEO** score, set `NEXT_PUBLIC_SITE_URL`, keep real content in metadata, and run Lighthouse in **Incognito** against your production URL.

## Project structure

- `src/app/` — App Router pages, `sitemap.ts`, `robots.ts`, API route.
- `src/components/` — Header, footer, sections, form, map, motion helpers.
- `src/lib/site-config.ts` — Company copy, services, SEO helpers.

## License

© Senithu Software Solutions. All rights reserved.
