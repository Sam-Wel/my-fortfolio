# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm start` — run dev server on port 3000
- `npm run build` — production build to `/build` (Create React App defaults: code splitting, minification)
- `npm test` — launch CRA test runner (interactive watch mode)
- No project-specific ESLint config beyond `react-app` / `react-app/jest` (see package.json)
- No TypeScript — pure JavaScript with `.jsx` (UI components) and `.js` (logic-heavy components, e.g. `Dictionary.js`) extensions

## Architecture

This is a personal portfolio site built with **React 18 + React Router v6 + Tailwind CSS v3 + Supabase**, bootstrapped with Create React App. It has three feature domains living side by side:

1. **Personal portfolio** — `src/components/personal/` (Home, About, Experience, Contact, Hobby) with `react-scroll` smooth scrolling
2. **Dictionary app** — `src/components/dictionary/` — multilingual word search (Ge'ez, Tigrinya, Amharic, English) with a game mode and admin CRUD
3. **Blog / ቅኔ (BeteQnie)** — `src/components/BeteQnie/` — blog post management

All routes are defined in `src/App.js`. Admin/CRUD workflows are reached through `src/components/AdminDashboard.jsx`, which links out to feature-specific add/update/edit routes (e.g. `/add-word` → `AddWord.jsx`, `/add-blog` → `AddBlogPost.jsx`).

### Supabase data layer
- Single client instantiated in `src/util/supabaseClient.js`. **The Supabase URL and anon key are hardcoded there** (not read from `.env.local` despite one existing) — treat this as a known issue, not something to silently "fix" as a drive-by change.
- Components call `.from().select()/.insert()/.upsert()` and `.rpc()` directly — there is no data-access/service layer to route through.
- RPC functions back complex queries, e.g. `get_translations()` used in `src/components/dictionary/Dictionary.js`.
- Key tables: `words` (word_id, word, language_code), `languages` (language_code, language_name), `translationmappings` (word_id → related_word_id cross-references), `sewasew` (contextual examples for Ge'ez words).
- Error handling is inline try/catch with `console.error`; user feedback is via local component state (error/success/loading), not a shared notification system.

### Navigation
- `src/components/personal/NavBar.jsx` mixes React Router paths (e.g. `/dictionary`) and `react-scroll` anchor links (e.g. `home`) in the same `links` array, and detects the current pathname to decide whether to route or scroll.
- When adding a dictionary feature: create the component under `src/components/dictionary/`, add its route in `src/App.js`, and add a nav link in `NavBar.jsx`.

### Styling
- Tailwind only, no component library. Custom color `bg-dark-blue` (#0D112B) defined in `src/index.css`.
- Fonts: Poppins (body), Great Vibes (display titles), Raleway.
- Mobile-first; `md:` is the standard breakpoint prefix.

### State management
Local component state only (`useState`/`useEffect`) — no Redux, no Context API usage anywhere in the app.

## Notes
- `BlogList` route is intentionally commented out in `src/App.js` — check git history/current intent before re-enabling rather than assuming it's dead code to delete.
- Components are functional-only; no class components anywhere in the codebase.
