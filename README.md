# The Memorable Trip: website

The public website, built with React and Vite. **This repository is public: never add credentials, customer data or internal documents.**

## Start it on your computer

Needs Node.js 22.12 or newer (`.nvmrc` names the version used for testing).

```
npm ci
npm run dev
```

Open http://localhost:3000. Requests to `/api` go to a backend on http://localhost:8080. Without one, the site shows its built-in content and the forms offer WhatsApp instead.

## Tests

| Command | What it runs |
|---|---|
| `npm test` | Unit and component tests |
| `npx playwright install chromium firefox` | Downloads the test browsers, once |
| `npm run test:e2e` | Browser tests in Chromium, Firefox and two phone sizes |
| `npm run test:e2e -- --project=firefox` | One browser only |
| `npm run build` | Production build in `dist` |
| `npm audit` | Known vulnerabilities |

The tests block every other website, so they cannot send a real message.

**Full-stack test.** Start the backend with a *temporary* database and `FRONTEND_ORIGINS=http://localhost:4173`, then, in PowerShell:

```powershell
$env:E2E_FULL_STACK = "1"; $env:API_PROXY_TARGET = "http://localhost:8080"; npm run test:e2e -- --project=full-stack
```

It saves one test enquiry. Never point it at a real database.

## Settings

| Variable | Purpose |
|---|---|
| `VITE_API_BASE_URL` | Backend address for a production build. Blank uses the same address as the site. On Cloudflare Pages it is required: without it, or with a path or a slash at the end, the build stops |
| `VITE_WHATSAPP_NUMBER` | Replaces the number in the contact details. Normally blank |
| `VITE_ADMIN_ORIGIN` | Address of the admin panel that may show previews at `/preview`. Blank switches previews off |

Anything starting with `VITE_` is visible to every visitor. Never put a secret there.

## Photographs

Each photo and its credit is listed in `src/data/destinationPhotos.js`. Do not remove the credits: the licences require them. To prepare a new photo (needs Python with Pillow):

```
python -I scripts/optimize-photo.py original.jpg name 800 1200 1600 2400
```

## Deployment

Cloudflare Pages builds the `main` branch of this repository. Pushing to `main` publishes the site.

## Publishing travel guides

The home page links to published guides under `/guides/:slug`. On Cloudflare, the build reads the public guide collection and produces HTML and sitemap entries together. Set the existing backend deploy hook for the Pages project on Render only. Never put its URL in the browser or this repository. Confirm that the public guides API returns a JSON array before enabling publication.

After an edit, check that the Pages build finishes and that the article appears in the sitemap. Withdrawal requires a successful rebuild to retire cached HTML. If the API is unavailable, retry the build once it recovers. Run npm run check:seo after a build to validate the generated pages.

When consent is granted, page_view includes content_group, and enquiry_start records the first change to a contact or planner form. Use generate_lead for API-confirmed submissions. Do not count a contact link click as a saved enquiry.

## Corrected content that the admin panel does not have yet

The live texts come from the admin panel, which was first filled from `src/data`. When a built-in text is corrected, the panel still holds the old one. `src/data/contentRevisions.js` shows the corrected text only while the published field is exactly the old wording, so edits made in the panel always win. Guides work the same way by date: `guideRevisions.js` and `guideBodies.js` apply until the guide is next saved in the panel. Delete an entry once the panel has the new text. Search titles, descriptions and planning sections are in `src/data/pageSeo.js`.

To check a build with published content, set `PRERENDER_API` to the API address, run `npm run build`, then `npm run check:seo`.

## Enquiries while the API wakes up

The form waits up to 90 seconds in total. Quick failures (502, 503, 504 or a refused connection) are repeated with the same `Idempotency-Key`; an attempt that timed out is not. The backend must therefore treat that key as unique.
