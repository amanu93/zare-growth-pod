# Handoff: put Growth Pods and Build Pods live on zareinnovations.com

Paste this whole file as the first message to a new Claude Code session that has the zareinnovations.com website repository checked out. It is self-contained.

---

## 0. Your job, in one paragraph

Zare Innovations sells two packaged offers: **Growth Pods** (a dedicated sales, marketing and automation team) and **Build Pods** (a fully managed tech team embedded in the client's company). Both already exist as native Next.js pages at `/pods/growth` and `/pods/build` in the `amanu93/zarewebsite` repo, but they are **not live** on zareinnovations.com (both URLs return 404 there). Since those pages were built, the standalone test site (`https://zare-growth-pod.vercel.app/` and `/build-pods/`, repo `amanu93/zare-growth-pod`) received further approved changes. Your job:

1. Find out which repository and branch actually deploy zareinnovations.com, and get the pods pages into it.
2. Port the newer changes listed in section 5 so the Next.js pages match the test site.
3. Integrate the pages into the site (section 6) without touching the homepage content.
4. Add SEO and AEO (answer engine optimisation) as specified in section 7.
5. Verify (section 9) and open a PR following the repo's own workflow.

---

## 1. Rules that apply to everything you write

These come from the CEO (Emanuel) and override your defaults.

- **Never use em dashes**, anywhere: copy, code comments, commit messages, PR bodies, replies. Use a colon, comma, full stop or parentheses.
- Brand tone: plain, confident, specific. No exclamation marks, no emoji in Zare's own copy.
- **Never invent numbers, clients, quotes or features.** Every figure must already be approved (it is in this file or in `src/content/*.ts`) or be sourced. If something seems wrong or missing, flag it, do not fill it in.
- **Sales-expert rule (Growth Pods):** never promise specific meeting, revenue or engagement numbers. Show ranges, and say they are confirmed in discovery after Zare studies the client's market, products or services, and sales so far. Fixed items (weekly touches, founder time, recruitment savings) stay fixed.
- **Leave the homepage as it is.** Do not change homepage copy or sections (it keeps "50%+ cost savings"). Adding structured data or a nav link that the homepage shares through the layout is fine; editing homepage sections is not.
- Growth Pods prices: **Ignite $5,000 / Accelerate $7,500 / Scale from $15,000** per month, plus a **one-time $3,000 executive dashboard licensing fee** at contract signature. Do not change these.
- Build Pods prices: **Starter $4,000 / Core $8,000 / Scale $15,000** per month. Discovery is the first 2 weeks of month one and is included in the fee. Sustain maintenance: $950 to $4,400+ per month. Build Pods prices are marked provisional in the source doc; keep them as they are.
- Booking link everywhere: `https://calendly.com/emanuel-ypgh/30min` (already `consultationLink` in `src/constants`).

### The repo's own CLAUDE.md wins on conventions

Read `CLAUDE.md` in the repo first. Key points (summarised; the file is authoritative):

- Next.js 16 App Router, React 19, TypeScript, Tailwind v4, pnpm. Public site lives in `src/app/(site)`.
- **Copy is data**: all copy in `src/content/*.ts`, not JSX.
- **Tokens only** (no raw hex, no Tailwind default palette). Teal text on light grounds uses `--accent-text`.
- **Primitives**: every band is a `Section` with a `tone`; headings via `Heading`, kickers via `Eyebrow`, facts via `MonoLabel`. No generic `Card` or `Button`. Surfaces from `src/components/content/surface.ts`. Exactly one `surface-highlight` per view.
- **Client marks sit on white plates and keep their own colours.** Never recolour a client logo.
- Banned words: world-class, best-in-class, cutting edge, seamless, leverage, synergy, robust, revolutionary. No "BPO" or "outsourcing" in headlines. (A verbatim client quote that contains "seamless" may stay as a quote; it is the client's words.)
- Assets under `public/clients` and `public/case-studies`, rendered with `next/image`. Do not use `public/our-work`.
- Reveals gated on `html.anim`; respect `prefers-reduced-motion`.
- **No trailers in commits or PR bodies** (no Co-Authored-By, no "Generated with Claude").
- Do not touch `Dockerfile*`, `docker-compose*`, `deploy.sh`, `.github/` without a maintainer's go-ahead. Do not add dependencies.
- Branch from `origin/dev`, rebase before the PR, PR against `dev`, never against `main`.
- Verify with `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build`, and the browser at 1440 and 375.

---

## 2. Step one: find the production repo (do this before writing code)

What we know:

- `amanu93/zarewebsite` has the pods pages on `main` (PR #10, commit `6a3926b`; PR #11, commit `35b0f85`; merge `846e9bd`). That repo has **no `dev` branch**, and pushing to its `main` did **not** make `/pods/*` appear on zareinnovations.com.
- The repo's CLAUDE.md describes a `dev` branch that auto-deploys to a dev server via GitHub Actions and `deploy.sh` (Docker Compose over SSH), with `main` as production promoted by a maintainer. zareinnovations.com runs on Zare's own server behind nginx, not Vercel.

So zareinnovations.com is most likely deployed from a **different repository** (probably an organisation-owned copy) that has `dev`. Do this:

1. Run `git remote -v` and `git branch -r` in your checkout. If you see `origin/dev`, you are in the production repo. If not, stop and ask Emanuel which repository and branch production deploys from, and who runs the deploy.
2. Check whether that repo already has `src/content/pods.ts` and `src/app/(site)/pods/`. If not, bring them over from `amanu93/zarewebsite` (section 4 lists the exact files). Cherry-picking `6a3926b` and `35b0f85` should apply cleanly if the codebases match; otherwise copy the files and adapt.
3. The final deploy (promoting `dev` to `main` and running the server deploy) is a maintainer's step. Your deliverable is a verified PR against `dev`, plus a clear note of what the maintainer must do.

---

## 3. What the two pages are (positioning)

**Growth Pods** (`/pods/growth`), category "Embedded Teams, Business Operations". A dedicated sales, marketing, customer success and automation team that works under the client's direction. Zare employs them (Employer of Record in Ethiopia), provides workstations, IT and HR, and sends one monthly invoice. The model is **outcome-based**: the pod is built around meeting, revenue and engagement targets that are **confirmed in discovery**, shown as ranges, never promised up front.

**Build Pods** (`/pods/build`), category "Technology & AI". The big idea: *before, every build needed a software agency, a quote and a contract per project, and the team left after launch. Now you have your own tech team embedded in your organisation, for a fixed monthly fee, building whatever is on your list.* This is presented as **something new**, not "a team for hire": the team is embedded in the client's organisation, a Zare project manager runs it, Discovery is included, the client owns everything, and after launch the team stays ("we stay along for the ride"). When there is nothing new to build, the client steps down to a Sustain maintenance plan. Every full stack engineer is a forward deployed engineer with AI/ML expertise. Do not mention who is full time or half time.

The two pages are separate pages linked by a **pod switch** in the hero (a two-option toggle, like a light/dark switch: Growth Pods | Build Pods), so a visitor can flip between them. `/pods` redirects to `/pods/growth`.

---

## 4. What already exists in `amanu93/zarewebsite` (port this as the base)

Files (from PRs #10 and #11):

| File | What it holds |
|---|---|
| `src/content/pods.ts` | All copy for both pages: `podPages`, `growth`, `build`, types `PodTier`, `IconItem`, `Step`, `PodLogo`, `PodBattle`. Quotes come from `testimonials.ts` via `byClient()`. |
| `src/app/(site)/pods/_components/pod-parts.tsx` | Shared parts: `PodIcon` (Tabler icons), `PodSwitch`, `PodHero`, `PodSectionHead`, `IconGrid`, `MarkList`, `StepList`, `QuoteGrid`, `LogoStrip`, `BattleChart`, `PodCta`. |
| `src/app/(site)/pods/growth/page.tsx` | Growth Pods page. |
| `src/app/(site)/pods/build/page.tsx` | Build Pods page. Womentor screenshots are pulled from the published `/work` case (`womentor-africa-mentorship-platform`) via `getCase()`, so captions live in `src/content/work.ts`. |
| `src/app/(site)/pods/page.tsx` | Redirect to `/pods/growth`. |
| `src/content/navigation.ts` | "What we do" panel lists Build Pods and Growth Pods (subtitle = page headline). |
| `src/app/sitemap.ts` | `/pods/build` and `/pods/growth` at priority 0.9. |

### Page design, section by section

Both pages use the zareinnovations.com visual language: deep navy hero with the grid and orbit-ring atmosphere, numbered eyebrows, Tabler line icons in teal badges, white and mist bands alternating, mono type for figures.

**Growth Pods** (`/pods/growth`)
1. **Hero** (navy): eyebrow "Embedded Teams · Growth Pods"; H1 "Your own sales and marketing team." with accent line "Without the hiring."; intro; pod switch; three tier tiles (Ignite $5,000, Accelerate $7,500, Scale from $15,000, per month); hero note about outcome ranges confirmed in discovery and the $3,000 dashboard fee; Book a call.
2. **Client logo band** (see 5.1 for the new design).
3. **01 Outcomes** (paper): callout "All figures are ranges, subject to discovery" placed *above* the numbers; outcome rows (ranges); engagement table measured at month 6; footnote.
4. **02 How it works** (mist): "You lead. They execute. We handle everything else." with You and Zare columns.
5. **03 The pods** (paper): three tier cards with roles; Accelerate featured.
6. **04 What's included** (mist): icon grid (talent and employment, physical infrastructure, technical support, account support, executive dashboard, one invoice) plus a not-included note.
7. **05 Getting started** (paper): 7 steps, including Discovery.
8. **06 How we compare** (deep navy): battle chart "Others sell you hours. We build your pod around outcomes." (see 5.2).
9. **07 Clients** (deep, rings): CRDLE and Exelia quotes with logos on white plates.
10. **CTA** then site footer.

**Build Pods** (`/pods/build`)
1. **Hero** (navy): eyebrow "Technology & AI · Build Pods"; H1 "A tech team embedded in your company." with accent "Build whatever you want."; pod switch; tiers Starter $4,000, Core $8,000, Scale $15,000; hero note "Discovery is the first 2 weeks of your first month, included in the monthly fee. After launch, we stay with you."
2. **Client logo band** (5.1).
3. **01 The shift** (paper): "You used to need an agency for every build. Not anymore." Before (agency, project by project, cross marks) versus Now (your own Build Pod, highlighted).
4. **02 What you can build** (mist): internal tools, customer portals and web apps, automations and AI assistants, products for market, integrations, no CTO needed; note on AI making software faster but not easier to build well.
5. **03 How it works** (paper): Discovery, team assembly, two-week cycles, launch, "We stay along for the ride".
6. **04 Clients** (navy): Mastercard Africa Growth Fund (wide), Pickrell, KeySquare quotes.
7. **05 Built by a Zare team** (paper): Womentor Africa screenshots (4), the new feature list (5.4), three facts (Live, 12-person team, 100+ active users), then "More we've built" project cards (no website-only projects).
8. **06 After launch** (deep, rings).
9. **07 Pricing** (paper): three pod cards, plus Discovery and Sustain extras, pricing note.
10. **08 What's included** (mist): Included versus Priced separately.
11. **09 Ownership and terms** (paper).
12. **10 Our commitments** (deep): We commit to / We do not commit to.
13. **11 How we compare** (deep navy): battle chart (5.2).
14. **CTA** then footer.

The live test site is the visual reference for every change in section 5. Open it in a browser: `https://zare-growth-pod.vercel.app/` and `https://zare-growth-pod.vercel.app/build-pods/`. Source: `amanu93/zare-growth-pod`, folder `public/` (`index.html`, `build-pods/index.html`, `styles.css`).

---

## 5. Changes made on the test site since the Next.js pages were built (port all of these)

These shipped on the test site in `amanu93/zare-growth-pod` PRs #17, #18 and #19. They are approved.

### 5.1 Client logo band: all 24 logos, light band

Replace the six-logo strip on **both** pages with the **same full set of 24 client logos**, in this order (matches the "Our Clients" grid on page 2 of the Company Profile 2026):

1. Mastercard Foundation Africa Growth Fund
2. AFIG Funds
3. Joveo
4. KEFI Gold and Copper
5. Tenasol
6. Pickrell Global Technologies
7. Kagool
8. KeySquare Labs
9. Stratech Consulting
10. 10.13 Enterprise
11. USP Transportation
12. HK Financial Advisory
13. Sabbell
14. Gursha Ethiopian Kitchen
15. Just Kids
16. Sunbeam ABA Center
17. 251 Marketing
18. CRDLE
19. AHF
20. Africa Communications Media Group
21. Kazana Group
22. Medrafa
23. Exelia Technologies
24. Signature Residence

- Label (one line, centred, small caps style eyebrow): **"Trusted by 20+ clients across the US, Europe and Africa"**. Use the same label on both pages and `aria-label="Our clients"` on the section.
- Design: a **light band** (mist/surface tone, not navy), with a bottom rule. Each logo sits on a **white plate with a 1px rule border and the site radius**, about 80px tall with 11 to 14px padding, logo contained (`object-contain`, max 100% of the plate). Grid: 8 columns on desktop, 4 at tablet (up to about 900px), 3 on phones (plates about 60px tall, 8px gap). The old dark band with stark white plates looked pasted on; this version blends with the page. It also satisfies the repo rule that client marks sit on white plates in their own colours.
- In code: update `growth.logos` and `build.logos` in `pods.ts` (or one shared `podLogos` constant used by both), and restyle `LogoStrip` in `pod-parts.tsx` to use a light `Section` tone and `logoPlate`. Use `loading="lazy"` except possibly the first row.

**Assets.** Already in `public/clients` in zarewebsite: `africa-growth-fund.svg`, `afig-funds.png`, `joveo.svg`, `KEFI.png`, `tenasol.avif`, `pickrell.png`, `kagol.svg`, `keysquare.png`, `stratech.webp`, `10-13.png`, `usp.webp`, `hk-financial.svg`, `251-logo.png`, `crdle.png`, `acmg.png`, `medrafa.png`, `exelia.png`, `signature-residence.png`.

**New, copy these six** from `amanu93/zare-growth-pod` at `public/assets/clients/` into `public/clients/` (they were extracted from the Company Profile PDF and trimmed; they are low resolution, so ask Emanuel for originals if available):

- `sabbell.png` (200x48)
- `gursha.png` (106x35)
- `just-kids.png` (84x85)
- `sunbeam.png` (78x74)
- `ahf.png` (78x78)
- `kazana.png` (95x69)

Raw URLs (if the repo is accessible): `https://raw.githubusercontent.com/amanu93/zare-growth-pod/main/public/assets/clients/<file>`.

Note: HK Financial Advisory, Signature Residence and USP Transportation were website projects. Emanuel excluded them from the "More we've built" project cards, but they **are** included in the logo band.

### 5.2 Battle charts: monthly and annual cost, sourced footnote, no freelance column

**Remove the freelance column** from both comparison tables (Growth: "Freelance marketplace"; Build: "Freelance developers"). Tables become four columns: row label, Zare pod (highlighted), Outsourcing agency, US in-house. Drop the matching cell from every row. The table min-width can come down (the test site uses 840px inside a horizontal scroll region).

**Cost bars now show the month and the year.** The amount gets a smaller "a month" suffix and the note carries the annual figure.

Growth Pods bars. Label: "What the same five-person sales and marketing team costs".

| Bar | Amount | Note |
|---|---|---|
| Hired in the US | $52,700 a month | $632,400 a year in salaries and benefits |
| Outsourcing agency | $24,000 a month | $288,000 a year at estimated agency rates |
| Zare Growth Pod, Scale (highlight) | from $15,000 a month | from $180,000 a year, all-in, one invoice |

Line under the bars stays: "72% less than hiring in the US. 38% less than a typical outsourcing agency."

Build Pods bars. Label: "What the same team of three engineers, a project manager and QA costs".

| Bar | Amount | Note |
|---|---|---|
| Hired in the US | $74,500 a month | $894,000 a year in salaries and benefits |
| Outsourcing agency | $37,400 a month | $448,800 a year at estimated agency rates |
| Zare Build Pod, Scale (highlight) | $15,000 a month | $180,000 a year, fixed fee, Discovery included |

Line stays: "80% less than hiring in the US. 60% less than a typical outsourcing agency."

Table row "Five-person team, per month":
- Growth: "From $15,000 ($180,000 a year), all-in" / "About $24,000 ($288,000 a year)" / "About $52,700 ($632,400 a year)"
- Build: "$15,000 ($180,000 a year), fixed" / "About $37,400 ($448,800 a year)" / "About $74,500 ($894,000 a year)"

**New footnotes** (replace the first sentences of the old `battle.foot`; keep each page's existing closing sentences about time zones, typical providers and, for Growth, "Pod outcomes are ranges confirmed in discovery, not guarantees", for Build, "Build Pods commit to working software every two weeks, not to fixed dates or business results"):

Growth:
> How we got the numbers. US in-house: the US Bureau of Labor Statistics median salary for each of the five roles (May 2025: a sales representative, a marketing specialist, a customer service representative, a software developer and a systems analyst), plus benefits at the BLS employer cost ratio for private industry (wages are about 70% of total pay, June 2026). These are national medians, before recruiting fees, equipment and office costs; senior hires in major US cities cost more. Outsourcing agency: our estimate, the midpoint of published 2026 agency rates across India, the Philippines, Ukraine and Europe, at 160 hours a month.

Build:
> How we got the numbers. US in-house: the US Bureau of Labor Statistics median salary for each role (May 2025: software developers $135,980, software QA analysts and testers $104,300; project management specialists $100,750, May 2024), plus benefits at the BLS employer cost ratio for private industry (wages are about 70% of total pay, June 2026). That is about $179,000 a year per person. These are national medians, before recruiting fees, equipment and office costs; senior engineers in major US tech cities cost more. Outsourcing agency: our estimate, the midpoint of published 2026 agency rates across India, the Philippines, Ukraine and Europe, at 160 hours a month.

The figures come from the Scale Challenge data in `src/content/scale-challenge.ts` (see its comment block for the method). Sources: BLS OOH Software Developers (`https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm`) and BLS Employer Costs for Employee Compensation, June 2026 (`https://www.bls.gov/news.release/ecec.nr0.htm`). The developer and QA medians were re-checked on 2026-12-04; the other role medians were not re-checked, so do not add new figures without a source.

Make the amount suffix ("a month") a smaller, muted weight next to the bold figure.

### 5.3 Growth Pods: replacement within 5 business days

- Battle tile "We stay along": "A monthly service review, HR and IT support in the background, and **a replacement within 5 business days** if someone leaves."
- Table row "If someone leaves", Zare cell: "**Replacement within 5 business days**".

Search `pods.ts` for "2 business days" and replace both. Leave "2 to 3 screened candidates per role within 10 business days" (time to start) as it is.

### 5.4 Build Pods: Womentor captions and feature list

The screenshot captions live in `src/content/work.ts` (Womentor case `images`), shared with the `/work` case page. Update them there so both pages agree:

- **Matching screenshot.** Alt: "A mentee record in the Womentor admin console, showing matched mentors each scored by a rule-based auto match and an AI match, with the AI reasoning open". Caption: "Two-layer matching: every candidate mentor gets a rule-based, deterministic match score and an AI match score, with the AI's reasoning written out before an administrator confirms."
- **Mentee home screenshot.** Alt: "Mentorship management in Womentor: a mentee's home screen with a passed session awaiting confirmation, its tasks, and the mentorship plan beside it". Caption: "Mentorship management: each pair follows a custom-built plan or a ready-made template, with sessions, goals and tasks before, during and after each meeting tracked in one place."
- The dashboard and community captions stay as they are.

If the case page wording should stay different from the pods page, add an optional caption override in `build.showcase` instead, and say so in the PR.

**New feature list** under the four screenshots, above the three facts. Heading (h3): "One platform for the whole programme". Render as wrapping pill tags (white, 1px rule border, fully rounded, icon in `--accent-text` teal, 15px semibold label), with a final dashed, muted "and more" pill:

| Icon (Tabler) | Label |
|---|---|
| sparkles | Rule-based and AI mentor matching |
| stack / layers | Custom-built or template mentorship plans |
| message | Instant messaging |
| calendar | Integrated calendar and reminders |
| file | Shared resources |
| compass (or school) | Training |
| users | Community feed |
| chart-bar | Programme analytics and exports |
| (none, dashed) | and more |

Add it to `build.showcase` in `pods.ts` (for example `platformFeatures: { title, items: IconItem-like[] , more: 'and more' }`) and render it in `build/page.tsx`. Use a `ul`.

Open item for Emanuel: confirm that ready-made mentorship plan templates are a live feature before this goes to prospects.

---

## 6. Integrating the pages into the existing site

Keep the homepage untouched. Everything else below is in scope.

1. **Header navigation**: already done in `navigation.ts` (Build Pods and Growth Pods in the "What we do" panel). Check it on desktop and in the mobile accordion.
2. **Footer**: add a "Pods" group or two links (Growth Pods, Build Pods) in the footer's offering column, through whatever content file the footer reads. Do not remove the founder marks (the ZARE ticker in the footer).
3. **Pod switch**: the hero toggle links `/pods/growth` and `/pods/build`, with `aria-current="page"` on the active one. Keep it as two links, not a client-side toggle, so both pages stay crawlable.
4. **Cross-links from existing pages** (content files only, no homepage section edits):
   - Womentor case page (`/work/womentor-africa-mentorship-platform`): a short line or link at the end: "Built by a Zare team. Want your own? See Build Pods." pointing to `/pods/build`.
   - `/scale-challenge` results: where the game recommends embedded talent, link to the matching pod (GTM mission to `/pods/growth`, SaaS mission to `/pods/build`) if the component has a CTA slot.
   - `/faq`: add a "Pods" group (section 7.3), linking to both pages.
   - `/contact`: if the form has an interest or service select, add "Growth Pod" and "Build Pod" options. If adding them would change the form's API contract, skip this and flag it.
5. **Redirects**: `/pods` to `/pods/growth` (exists). Optionally add `/growth-pods` to `/pods/growth` and `/build-pods` to `/pods/build` in `next.config.ts` `redirects()`, since the test site used `/build-pods/`.
6. **Retire the test site after launch** (separate, in `amanu93/zare-growth-pod`): once `/pods/*` is live on zareinnovations.com, add `vercel.json` permanent redirects from `zare-growth-pod.vercel.app/` to `https://zareinnovations.com/pods/growth` and `/build-pods/` to `https://zareinnovations.com/pods/build`, so links already sent to prospects keep working. Do not do this before production is live.
7. **Booking**: every "Book a call" uses `consultationLink`.

---

## 7. SEO and AEO

The repo already has: `metadataBase`, default Open Graph and Twitter metadata in `src/app/layout.tsx`; `src/lib/seo.ts` with `organizationJsonLd`, `websiteJsonLd`, `siteNavigationJsonLd`, LocalBusiness records; JSON-LD on the homepage, `/faq`, case pages and job pages; `sitemap.ts` (pods included); `robots.ts` (allow all, disallow admin/api/portal); `public/open-graphs/` images. Build on these; do not add packages.

### 7.1 Metadata per page

| | Growth Pods | Build Pods |
|---|---|---|
| `title` (template adds the site name) | Growth Pods: your own sales and marketing team | Build Pods: a tech team embedded in your company |
| `description` | Keep `growth.metaDescription` (about 155 characters; trim if longer). | Keep `build.metaDescription`. |
| `alternates.canonical` | `${siteUrl}/pods/growth` (exists) | `${siteUrl}/pods/build` (exists) |
| `openGraph` | title, description, url, type `website`, image | same |
| `twitter` | `summary_large_image` | same |

**Open Graph images**: add `opengraph-image.tsx` in each pod route using `next/og` `ImageResponse` (built into Next, no new dependency): navy ground, Zare mark, page eyebrow, H1 and accent line, the three tier prices in mono. 1200x630. Alt text set via `export const alt`.

### 7.2 Structured data (JSON-LD)

Add builders to `src/lib/seo.ts` (one function per page, reading from `pods.ts` so prices cannot drift) and render with a `<script type="application/ld+json">` in each page, like the existing pages do. Give the Organization an `@id` of `${siteUrl}/#organization` if it does not have one, and reference it.

For each pod page emit:

1. **`Service`**: `name` (Growth Pods / Build Pods), `serviceType` ("Dedicated sales and marketing team" / "Embedded software development team"), `description` (meta description), `provider: { '@id': '<siteUrl>/#organization' }`, `areaServed` (United States, Europe, Africa, matching the profile's "clients across the US, Europe, and Africa"), `url`.
2. **`hasOfferCatalog`** on the Service: an `OfferCatalog` with one `Offer` per tier: `name`, `price` (number), `priceCurrency: 'USD'`, `priceSpecification: { '@type': 'UnitPriceSpecification', price, priceCurrency: 'USD', unitText: 'MONTH' }`. For Growth Scale ("from $15,000") use `minPrice: 15000` in a `PriceSpecification`. Add the $3,000 dashboard fee as a separate one-time `Offer` on Growth, and Sustain ($950 minimum) on Build.
3. **`BreadcrumbList`**: Home > Pods > Growth Pods (or Build Pods). `/pods` redirects to `/pods/growth`, so the middle item can point to `/pods/growth`, or use two levels only (Home > Growth Pods). Pick one and be consistent.
4. **`FAQPage`** from the on-page FAQ (7.3). Only mark up questions that are visible on the page.
5. Optionally **`WebPage`** with `about` pointing to the Service and `isPartOf` the WebSite.

Validate every block with the Schema.org validator logic (types and required properties) and make sure prices in JSON-LD equal the prices on the page.

### 7.3 On-page FAQ (the main AEO lever)

Answer engines (Google AI Overviews, ChatGPT search, Perplexity) quote short, direct, self-contained answers. Add a visible FAQ section near the end of each page, before the CTA (a new `Section`, numbered eyebrow "FAQ"), using the same accordion pattern as `/faq` but **open by default or rendered as plain text**, so the answers are in the HTML. Put the Q&A in `pods.ts` (`growth.faq`, `build.faq`) and reuse it for the `FAQPage` JSON-LD and for a "Pods" group on `/faq`.

Rules: answer first, in one or two sentences, then a short detail. Use only facts already in `pods.ts`. The drafts below use only those facts. **Emanuel must approve the final wording.**

**Growth Pods: draft FAQ**

- *What is a Growth Pod?* A Growth Pod is a dedicated sales, marketing, customer success and automation team that works under your direction. Zare employs the team, provides their workstations, IT and HR support, and sends you one monthly invoice.
- *How much does a Growth Pod cost?* Ignite is $5,000 a month, Accelerate $7,500 and Scale from $15,000, plus a one-time $3,000 executive dashboard licensing fee at contract signature.
- *Do you guarantee meetings or revenue?* No fixed numbers are promised up front. Targets are shown as ranges and confirmed in discovery, after we study your market, your products or services and your sales so far.
- *Who directs the team?* You do. Your supervisor brings the team into your tools and sets the work; Zare handles HR, payroll and IT in the background.
- *How quickly can a team start?* We send 2 to 3 screened candidates per role within 10 business days, and you interview and choose who joins.
- *What happens if someone leaves?* We provide a replacement within 5 business days.
- *What time zone does the team work in?* The team is in Addis Ababa, 7 to 8 hours ahead of US Eastern time and 1 to 2 hours from central Europe.
- *How does a Growth Pod compare with hiring in the US?* A comparable five-person team hired in the US costs about $52,700 a month in salaries and benefits, based on BLS medians. A Scale Growth Pod starts at $15,000 a month.

**Build Pods: draft FAQ**

- *What is a Build Pod?* A Build Pod is a fully managed tech team embedded in your company for one fixed monthly fee. It builds whatever is on your list, with a Zare project manager running the team, so you do not need a CTO.
- *How much does a Build Pod cost?* Starter is $4,000 a month, Core $8,000 and Scale $15,000. Discovery is included.
- *How is this different from hiring a software agency?* An agency quotes and contracts each project and moves on after launch. A Build Pod is your own team: priorities can change every two weeks without a new contract, and the same team stays after launch.
- *What is Discovery?* Discovery is the first 2 weeks of your first month, included in the fee. A Zare project manager and a senior engineer map how your business runs and give you a process map, a prioritised roadmap and effort estimates.
- *Who owns the code?* You do: all code, designs, documentation and accounts. We deploy into hosting accounts you own.
- *What happens when there is nothing new to build?* You move down to a Sustain maintenance plan, from $950 a month, and stop paying for a full team.
- *Does the team have AI experience?* Every full stack engineer is a forward deployed engineer with AI/ML expertise.
- *What are the terms?* A 3-month minimum, then the standard 12-month term, billed monthly from the start. (Copy the exact wording from `build.ownership` terms; do not paraphrase beyond it.)
- *What have you built?* For example, Womentor Africa for the Mastercard Foundation Africa Growth Fund: a mentorship platform with rule-based and AI matching, live across multiple African markets, with 100+ active users within the first 2 months of the pilot.

### 7.4 Content and technical SEO checklist

- One `h1` per page (the hero headline); sections are `h2`, cards `h3`. Keep the outline clean.
- Put a one-sentence definition near the top of each page (the hero intro already does this; make sure it says "A Growth Pod is..." / "A Build Pod is..." plainly, or add it as the first sentence of the intro if Emanuel approves).
- All prices, outcome ranges and comparison figures must be HTML text (not images) so they can be quoted. Tables stay real `<table>` elements with `scope` attributes.
- Every image: meaningful `alt` (client logos: the client's name; decorative icons `aria-hidden`).
- Internal links: pods pages link to `/work` cases and `/scale-challenge`; `/faq`, the Womentor case and the footer link back (section 6).
- Performance: hero has no large images; logos are small; keep LCP on the H1. Lazy-load logos below the fold. Check Lighthouse (SEO 100, Accessibility 100, Best Practices 100, Performance as high as the rest of the site).
- `sitemap.ts`: pods already listed; set `lastModified` sensibly.
- Add a **`public/llms.txt`** (plain markdown, per the llms.txt convention) that names Zare Innovations, a one-paragraph summary, and links with one-line descriptions to: `/`, `/pods/growth`, `/pods/build`, `/work`, `/faq`, `/about`, `/contact`. Facts only from the content files. Make sure `robots.ts` does not block AI crawlers (it currently allows all; keep it that way unless Emanuel says otherwise).
- Add a "Prices as of December 2026" style date to each pricing section only if Emanuel agrees; dated facts help answer engines but this is copy, so ask.

---

## 8. Open items to raise with Emanuel (do not decide these yourself)

1. Which repository and branch deploy zareinnovations.com, and who runs the deploy (section 2).
2. Final wording of the FAQ answers (7.3) and whether to add a dated pricing line.
3. Original high-resolution files for the six logos extracted from the PDF (Sabbell, Gursha, Just Kids, Sunbeam ABA Center, AHF, Kazana Group).
4. Confirm ready-made mentorship plan templates are live in Womentor.
5. Permission to show the CRDLE quote and logo (the quote is used verbatim).
6. Battle chart: the agency figures are Zare's estimates and the competitor cells are generalisations; English proficiency is described as "assessed", not "higher", because there is no data. Keep it that way unless he supplies a source.
7. Whether the footer should show his name and email or the general `info@` address.

---

## 9. Verification before the PR

- `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build` all pass (run `pnpm build` once first if `next-env.d.ts` is missing).
- Browser at **1440 and 375** (and spot-check 768 and 320): both pages, the logo band (8 / 4 / 3 columns), battle charts, the new feature pills, the pod switch, the FAQ, the footer links. No horizontal overflow.
- Accessibility: axe (or Lighthouse) with no violations; heading outline h1 to h2 to h3; focus states visible; reduced motion respected.
- View source on each page: JSON-LD present and valid; prices match the page; canonical correct; OG image route returns a 1200x630 PNG.
- `/sitemap.xml`, `/robots.txt` and `/llms.txt` respond.
- Grep your diff for em dashes (Unicode U+2014) and for the banned words. There must be none in new copy.
- Compare each page side by side with `https://zare-growth-pod.vercel.app/` and `/build-pods/`. Content should match, apart from the deliberate additions in sections 6 and 7.

## 10. Deliverables

1. A branch from `origin/dev` with: the pods pages (ported if missing), all section 5 changes, the section 6 integration, and the section 7 SEO/AEO work. Small commits, `type(scope): what changed`, no trailers.
2. A PR against `dev`: bullets naming the files touched, plus a "Needs Emanuel" list (section 8) and the maintainer's deploy step.
3. A short report back to Emanuel: what changed, what you verified and how, what is still open, and the exact step needed to make it live on zareinnovations.com.
