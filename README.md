# kavehdaneshvar.com

Personal website for Kaveh Daneshvar. Built with React and Vite, hosted on Cloudflare Pages.

## Editing content

All text lives in `src/data.js`: profile, about, experience, publications, talks, patents, teaching and education. Edit it, commit, and push. Cloudflare rebuilds the site automatically.

## Run locally

```bash
npm install
npm run dev
```

The contact form needs the Cloudflare function, so it only sends from the deployed site (or with `npx wrangler pages dev dist` after `npm run build`).

## Cloudflare Pages settings

- Framework preset: Vite (or None)
- Build command: `npm run build`
- Build output directory: `dist`
- The `functions/` folder is picked up automatically and serves `/api/contact`.

## Contact form

The form sends email through [Resend](https://resend.com) (free tier). In Cloudflare Pages, go to Settings, then Variables and Secrets, and add:

| Name | Value |
| --- | --- |
| `RESEND_API_KEY` | Your Resend API key (add as a secret) |
| `CONTACT_TO` | The email address that should receive messages |
| `CONTACT_FROM` | Optional. A sender on a domain verified in Resend, such as `Website <hello@kavehdaneshvar.com>` |

Without `CONTACT_FROM`, Resend's test sender is used, which only delivers to the email address on your Resend account. Redeploy after adding variables.
