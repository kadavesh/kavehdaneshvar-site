# kavehdaneshvar.com

Personal website for Kaveh Daneshvar. Built with React and Vite, hosted on Cloudflare Pages.

## Editing content

All text lives in `src/data.js`: profile, timeline, track record, discoveries, publications, talks, patents, teaching and education. Edit it, commit, and push. Cloudflare rebuilds the site automatically.

**LinkedIn link:** set `profile.linkedin` in `src/data.js`. Until it is set, the page shows a placeholder.

## Run locally

```bash
npm install
npm run dev
```

## Cloudflare Pages settings

- Framework preset: Vite (or None)
- Build command: `npm run build`
- Build output directory: `dist`
