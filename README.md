
# Desert Sunset Electrical — Next.js Site (Vercel Ready)

This repository is ready to deploy on **Vercel**.

## Quick Start
1. **Create GitHub repo** (or GitLab/Bitbucket).
2. Upload this project.
3. Go to **vercel.com → Add New → Project → Import from Git**.
4. Framework = **Next.js** (auto-detected). No env vars needed.
5. Click **Deploy**. Done.

## Develop Locally
```bash
npm install
npm run dev
# open http://localhost:3000
```

## Structure
- `app/` — App Router pages (Home, About, Plans, Gallery, Contact)
- `components/` — NavBar + Gallery component
- `public/images/gallery/` — Your privacy-safe photos
- `site.config.ts` — Update business info (phone, email, ROC, insurance)
- `tailwind.config.ts` + `app/globals.css` — Styling

## Update the Gallery
Add/remove images in `public/images/gallery/` and update the list in `app/gallery/page.tsx` (or ask ChatGPT to regenerate it).

© 2025 Desert Sunset Electrical LLC
