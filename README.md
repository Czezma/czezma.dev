# czezma.dev

Personal website for **Aidan Head** (`@Czezma`), featuring my resume, cybersecurity and C++ projects, Fedora Linux homelab documentation, and technical writeups.

> **Transparency note:** This website's frontend code and styling (SvelteKit, TypeScript, CSS) were built with AI assistance. My primary technical focus is Linux administration, networking, cybersecurity, and C++. All of the projects, homelab deployments, certifications, and writeups documented on the site are my own hands-on work.

## Tech Stack

- **Framework:** SvelteKit 3 + Svelte 5 + Vite
- **Hosting:** Cloudflare Workers (`@sveltejs/adapter-cloudflare` + Wrangler)
- **Live Status:** Discord Rich Presence via [Lanyard](https://github.com/Phineas/lanyard)

## Structure

- `src/lib/data/site.ts`: Central config for bio, links, certifications, skills, projects, homelab specs, and resume entries
- `src/lib/data/writeups.ts`: Technical lab notes and writeups
- `src/routes/`: Home (`/`), Projects (`/projects`), Linux Homelab (`/homelab`), Writeups (`/writeups`), Resume (`/resume`), and custom 404 (`+error.svelte`)
- `static/`: Static assets (Tails artwork, favicons, OpenGraph card, homelab screenshots, and web-safe resume PDF)

## Local Development

```bash
npm install
npm run dev
```

## Build & Check

```bash
npm run check
npm run build
```
