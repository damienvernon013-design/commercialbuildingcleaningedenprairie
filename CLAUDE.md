# commercialbuildingcleaningedenprairie.com

Static marketing microsite for a commercial building cleaning business (Eden Prairie, MN), part of a larger multi-domain portfolio. Deployed on Vercel, repo already linked — push to `main` to deploy, no build step, no CLI deploy needed.

## Structure

- Plain HTML/CSS, one shared `styles.css`, no framework, no bundler.
- Each route is `<path>/index.html` (e.g. `/faq/index.html` → `/faq/`).
- `api/submit-lead.js` is the only server-side code — a Vercel serverless function (Node runtime, no framework) that proxies quote-form submissions to the external CRM-QM API, keeping the Bearer token server-side via `CRM_API_TOKEN`.
- `form-handler.js` and `utm.js` are the only client-side JS, loaded on every page via `<script src="/...">` before `</body>`.

## Editing conventions

- Every page repeats the same header/nav/footer markup inline (no templating). When changing shared chrome (nav links, footer, phone number, etc.), it must be edited on all 43 pages — use a scripted find/replace across `find . -name index.html`, don't hand-edit one at a time.
- Phone number `(866) 958-8773` and email `ops@thequotemasters.com` must appear on every page — this is a hard QA rule (see `QA.md`).
- No street address anywhere on the site (deliberate, portfolio-wide policy).
- No testimonials, star ratings, or Review/AggregateRating schema — compliance rule, not an oversight.
- `QA.md` documents the full build QA checklist for this specific site; treat it as the source of truth for content rules, not something to regenerate casually.
- `HANDSOFF.md` documents deploy/runtime specifics (env vars, API integration decisions) — update it when the CRM integration or env config changes.

## CRM integration

- Real CRM-QM API token must never be hardcoded — it lives only in the Vercel `CRM_API_TOKEN` environment variable, referenced via `process.env.CRM_API_TOKEN` in `api/submit-lead.js`.
- The CRM payload's `industry` and `questions` fields are intentionally omitted (no valid IDs were provided for this vertical) — don't guess values for these; ask before adding them.
- `utm_source` is captured client-side (`utm.js`) and passed through to the CRM payload — if adding new UTM-driven behavior, extend `utm.js` rather than duplicating capture logic per-page.

## Testing

- No test suite / CI in this repo — per explicit client instruction, this static site does not get automated tests wired up. Don't add a testing framework unasked.
