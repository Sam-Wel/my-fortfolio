# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` (or `npm start`): Vite dev server on port 3000
- `npm run build`: production build to `build/`
- `npm run preview`: serve the built site locally
- No tests and no TypeScript: plain JavaScript with `.jsx` components.

## What this is

Samuel's public portfolio at samuelwfessehaye.com: **React 18 + React Router v6 + Tailwind CSS v3, built with Vite**. It is a static site with **no database and no login**, on purpose:

- Bete-Qinie's Supabase project is only for the Bete-Qinie app. The dictionary, ቅኔ blog and admin pages that used it were removed from this site (Dec 2026). Don't add a Supabase client or connection back.
- A blog for this site is planned for later; `/blog` is left free for it.
- Samuel's private area (jobs, study, notes, reminders) is a separate app (the hub, grown from `~/Projects/interview-prep`). This site only links to it.
- The resume is not published here. Visitors use the "Request Resume" mailto link, so don't put a resume file in `public/`.

## Layout

- `src/App.jsx`: routes. `/` = `src/components/Home.jsx` (the long one-page portfolio), `/hobby` = `Hobby.jsx`; any other path redirects to `/`.
- `src/components/personal/`: page sections (About, Experience, Projects, Contact, Hobby), `NavBar.jsx`, and `Reveal.jsx` (scroll-in animation).
- `NavBar.jsx` mixes `react-scroll` anchor links (`link: "about"`) with router paths (`path: "/hobby"`) in one `links` array; anchor links go back to `/` first when you're on another page.
- `src/assets/`: images and tech logos.

## Styling

- Tailwind only, no component library. Custom color `bg-dark-blue` (#0D112B) in `src/index.css`.
- Fonts: Poppins (body), Great Vibes (display titles), Raleway (headings).
- Mobile-first; `md:` is the standard breakpoint prefix.
- Functional components with local state only.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`: it builds, then syncs `build/` to S3, and CloudFront serves the bucket. The build needs no secrets or env vars.

- `build/assets/` (hashed JS, CSS and images) is uploaded with a one-year `immutable` Cache-Control and is never deleted, so a page cached before a deploy still finds its scripts.
- Everything else (`index.html` and the files from `public/`) is uploaded with `no-cache` and synced with `--delete`, so files removed from `public/` disappear from the live site.
- Keep both rules. CloudFront keeps files without Cache-Control for 24 hours. In Dec 2026 it served a cached `index.html` whose scripts a deploy had deleted, and the site showed a blank white page.
- To check the live site, render it in a real browser (or headless Chrome). A plain `curl` can get a different cached copy than browsers do.
