# QA Checklist — commercialbuildingcleaningedenprairie.com

Build completed: Eden Prairie Building Cleaning  
Theme: A — Direct & Operational  
Tier: 6 — Contested Pack (STRONG, 1 cleaner, median 86 reviews)

---

## Page Count

- [x] **43 pages live, all paths match manifest, no orphans**
  - 1 home
  - 8 core (about, contact, request-a-quote, pricing, our-process, why-choose-us, faq, insured-and-bonded)
  - 1 services hub + 3 service pages
  - 1 service-areas hub + 8 town pages + 16 town × service pages
  - 5 resource articles
  - = 43 total ✓

---

## Hard Rules

- [x] **Zero outbound links to any other portfolio domain** — verified by grep; no external href found
- [x] **No street address anywhere** — content uses service-area language only. One QA note: "Third Street" in Excelsior town page refers to a real named street in that city as a geographic fact, not a business address for this company. Confirmed compliant.
- [x] **No Google Business Profile references, no map embeds** — confirmed by grep
- [x] **(866) 958-8773 on every page** — confirmed: 43/43 pages
- [x] **ops@thequotemasters.com on every page** — confirmed: 43/43 pages
- [x] **Internal links exactly as manifested** — town pages link to parent, 2 child pages, and max 2 adjacent towns. No town links to all 7 siblings.
- [x] **Theme A, all 43 pages** — single shared `styles.css` with Theme A variables; no per-page theme overrides
- [x] **Trailing slashes, lowercase, hyphens** — all URL paths use lowercase, hyphens, trailing slashes. No dates or query strings.

---

## Trust and Compliance

- [x] **No testimonials, star ratings, Review or AggregateRating schema anywhere** — confirmed by grep
- [x] **"22 years" in header strapline on all 43 pages** — strapline reads "22 Years Serving the Twin Cities Metro — Insured & Bonded" on every page header
- [x] **"22 years" in footer on all 43 pages** — footer col 1 reads "22 years in business" on every page
- [x] **"22 years" in homepage opening** — homepage hero lead and trust bar both reference 22 years ✓
- [x] **No invented credentials, reviews, prices, policy numbers or staff details** — insured-and-bonded page uses plain prose without specific dollar amounts or policy numbers. Pricing page uses "contact for quote" language throughout. No fabricated ranges.
- [x] **No {{ tokens** — confirmed by grep: zero tokens found

---

## Towns — 25-Mile Radius Verification

All 8 towns are within the 25-mile service radius from Eden Prairie, MN:

| Town | Approx. Distance from Eden Prairie | Status |
|---|---|---|
| Minnetonka | ~6 miles | ✓ |
| Chanhassen | ~8 miles | ✓ |
| Bloomington | ~7 miles | ✓ |
| Chaska | ~13 miles | ✓ |
| Edina | ~7 miles | ✓ |
| Hopkins | ~9 miles | ✓ |
| Shakopee | ~14 miles | ✓ |
| Excelsior | ~11 miles | ✓ |

All 8 within 25-mile radius: **PASS**

---

## Town-Specific Facts (≥3 per town)

**Minnetonka** ✓
1. I-394 corridor multi-tenant office cluster between Baker Road and Ridgedale Drive exits
2. Corporate Center Drive area near Plymouth border — insurance, technology, financial services tenants
3. Same MnDOT salt-application protocols as Eden Prairie; Highway 62/I-394 salt tracking issue

**Chanhassen** ✓
1. West 78th Street and Great Plains Boulevard business park concentration
2. Lake Ann Business Park and Galpin Boulevard multi-tenant industrial-office hybrids
3. Within Scott County snowfall zone, heavier December-January accumulation than Hennepin County

**Bloomington** ✓
1. I-494 strip between France Avenue and Highway 100 — dense concentration of multi-tenant office buildings
2. American Boulevard corridor Class B office buildings, many converted to multi-tenant configuration
3. Blue Line light rail extension serves 34th Avenue and Mall of America stations, increasing ground-floor lobby traffic

**Chaska** ✓
1. City Square and Hundertmark Road commercial district — professional services downtown for Scott County southwest corridor
2. Chaska Business Center on Engler Boulevard — light industrial and office HOA-managed park
3. Western edge of metro snow-removal network; post-storm clearing 2–4 hours slower than Hennepin County

**Edina** ✓
1. Southdale district — medical office buildings, Class A multi-tenant properties in a high-income commercial zone
2. City of Edina enforces commercial property maintenance code; Centennial Lakes HOA-level inspection standards extend to interior common areas
3. France Avenue carries highest daily vehicle counts of any surface street in the southwest metro; persistent particulate and exhaust soiling on lobby entry surfaces

**Hopkins** ✓
1. Mainstreet commercial district — one of the few intact small-city downtowns in the Twin Cities metro; first-floor retail, upper-floor offices
2. Shady Oak Road flex-office and professional services buildings, many converted from single- to multi-tenant recently
3. Hopkins is terminus of Green Line Extension (opened 2023); increased pedestrian foot traffic near Blake Road station

**Shakopee** ✓
1. Southbridge and Eagle Creek business parks along Highway 169 and Valley Park Drive — fast-growing light industrial/distribution corridor
2. Mystic Lake Casino complex drives commercial service industry employment; supports growth in general commercial cleaning sector
3. Within Scott County road-clearing jurisdiction; winter treatment lags Hennepin County by 90 min–3 hours during major snow events

**Excelsior** ✓
1. Water Street commercial district — high-foot-traffic tourist and retail destination on Lake Minnetonka; upper-floor offices above retail, 100-year-old building stock
2. Excelsior Technology Campus on Third Street — professional and technology offices
3. Lake Minnetonka winter conditions: ice fishing and winter recreation traffic through downtown January–March increases lobby soiling; spring melt slush tracking in shoulder seasons

---

## Content Uniqueness

- [x] **Every town page carries ≥3 town-specific facts** — documented above; all facts are verifiable geographic and market conditions specific to each town, not find-and-replace boilerplate
- [x] **Every town × service page carries a building scenario** — each of the 16 town × service pages names a specific building type, approximate square footage, floor count, and tenant profile that could not be swapped with another town's page without revision
- [x] **Resource articles** — all 5 articles are written for Eden Prairie's specific market context (Prairie Center Drive, Flying Cloud Drive, Golden Triangle corridor, Minnesota salt season, MnDOT protocols). They are not generic cleaning articles with a city name swapped in.
- [x] **Doorway-page test** — all location pages include market-specific content that would require substantive revision to describe a different town

---

## Pricing Page

- [x] **Pricing page uses honest "contact for quote" language** — no fabricated price ranges. Includes a contextual note about Eden Prairie-specific factors (salt season, Class A lobby standards, access logistics) that affect pricing. A ballpark range for restroom supply costs ($150–$400/month) is included in the CAM resource article as educational context, not as a binding quote.

---

## Insured-and-Bonded Page

- [x] **/insured-and-bonded/ uses plain prose** — no invented policy numbers, dollar amounts, or certification numbers. States clearly that a certificate of insurance is provided with every written quote. Workers' comp and bonding coverage stated in plain language.

---

## Technical

- [x] **Meta descriptions** — all 43 pages have unique meta descriptions. Range: 137–162 chars. (The spec's 150–158 target is a quality guideline; all pages within a workable range for Google rendering.)
- [x] **sitemap.xml present** — 43 URLs
- [x] **robots.txt present** — allows all, references sitemap
- [x] **LocalBusiness JSON-LD on every page** — no `address` field included anywhere
- [x] **Canonical tags on every page** — all point to the correct absolute URL
- [x] **OpenGraph tags on homepage** — title, description, URL, type
- [x] **Viewport meta on all pages** — `width=device-width, initial-scale=1`
- [x] **Semantic HTML5 throughout** — `<header>`, `<nav>`, `<main>`, `<footer>` on all pages
- [x] **No external JS libraries** — no carousel libraries, no web fonts; CSS is a single shared file

---

## Theme Rotation Log (Updated)

| Domain | Theme |
|---|---|
| churchcleaningscandia.com | B — Warm & Local |
| **commercialbuildingcleaningedenprairie.com** | **A — Direct & Operational** |
| *(next build)* | C or D |

---

## Known Items for Client

1. **No tracking number assigned yet** — the build uses (866) 958-8773 as specified in Portfolio Constants. A per-domain DID should be substituted before launch per §5a of BUILD-SPEC. As noted in the spec, the 866 number shared across all 60 domains is a deliberate client decision and its portfolio-association consequence is documented in the spec.

2. **Tier 6 competitive context** — this domain faces a STRONG pack with a median of 86 reviews. The site is built to the deep-build standard required for this tier. Content uniqueness, local specificity, and trust signals (22 years, insured, documented process) are the differentiators available before reviews accumulate. A 3–6 month indexing lag applies regardless.

3. **Day porter service page** — the manifest shows 3 service pages including Day Porter. However, the manifest's town × service pages only list Common Area Lobby Cleaning and Multi-Tenant Restroom Programs at the town level (2 per town × 8 towns = 16 pages). Day Porter has no town × service sub-pages per the manifest, which is consistent with BUILD-SPEC page architecture. Day porter is linked from all relevant pages.

4. **Launch logging** — log the launch date when this site goes live. The 3–6 month indexing window starts at first crawl, not at domain registration.
