# Handoff — commercialbuildingcleaningedenprairie.com

## Status: READY TO LAUNCH

Static microsite, 43 pages, deployed via Vercel (repo already connected). No build step — plain HTML/CSS/JS served as-is.

## What's in this build

- 43 static pages (home, 8 core pages, services hub + 3 service pages, service-areas hub + 8 towns + 16 town×service pages, 5 resource articles). See `QA.md` for the full content QA checklist.
- `api/submit-lead.js` — Vercel serverless function that proxies quote-form submissions to the CRM-QM `push_lead` endpoint. Holds the Bearer token server-side via `CRM_API_TOKEN` env var; never exposed to the client.
- `/request-a-quote/` — live form, submits via fetch to `/api/submit-lead`, shows inline success/error state, no page reload.
- `/` homepage quote form — lightweight lead-capture that GETs to `/request-a-quote/` with field values as a query-string handoff (UX funnel only; the actual CRM submission happens on the quote page).
- `utm.js` — sitewide script, captures `utm_source` (and other `utm_*` params) from the landing URL into `sessionStorage`, and propagates `utm_source` onto quote-page links/homepage form so attribution survives navigation.
- `form-handler.js` — quote-form submit handler; reads `utm_source` from the URL or `sessionStorage` and includes it in the CRM payload.

## Required Vercel environment variable

| Variable | Value | Notes |
|---|---|---|
| `CRM_API_TOKEN` | *(the Bearer token from CRM-QM API docs)* | Set in Vercel Project Settings → Environment Variables (Production + Preview). **Not committed to the repo.** |

The site will deploy without this set, but `/api/submit-lead` will return a 500 until it's configured.

## CRM API integration notes

- Endpoint used: `POST https://thequotemasters.com/crm_api/api.php?action=push_lead`
- `industry` and `questions` (question_id/answer_id pairs) are **intentionally omitted** from the payload — no industry code or question/answer ID mapping was provided for this vertical. Sending guessed IDs risked misrouting leads in the CRM. Add these once the correct values are known (see `api/submit-lead.js`).
- `zip` is sent empty since the form doesn't currently collect a ZIP code separately (only "Building City / Area" free text, mapped to `customer.address` / `customer.service_address`).
- `appointments` (preferred time slots) is not collected by the current form and is omitted.
- GetFaq endpoint (`GET ?action=get_lead_faq`) was **not** wired up — the `/faq/` page uses static hand-written content per the QA build, and there was no requirement to make it dynamic. Revisit if the CRM FAQ content should replace the static copy.

## Testing performed

- No automated test suite (static marketing site, per client instruction — "no testing crm").
- Manually reviewed form payload shape against the CRM-QM API doc.
- Grepped full repo for hardcoded secrets, tokens, and placeholder/lorem content — none found.
- Did not exercise the live CRM endpoint end-to-end (would require the real Bearer token in an environment with outbound access); verify first live submission after deploy with `CRM_API_TOKEN` set.

## Known items carried over from QA.md

1. Shared 866 number across the portfolio is a deliberate client decision (not a defect).
2. Tier 6 competitive market — see QA.md for review-count context.
3. Day porter service has no town×service sub-pages by design (per manifest).
4. Log the launch date once live — the 3–6 month SEO indexing window starts at first crawl.

## Deploy

Repo is already connected to Vercel. Push to `main` to deploy — no CLI steps needed on this end.
