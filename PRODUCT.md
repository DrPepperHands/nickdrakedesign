# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** Local Wichita and regional small-to-midsize business owners whose website is underperforming, outdated, or invisible on Google and AI search (ChatGPT, Perplexity, Google AI Overviews), looking for a straightforward audit, fix, or rebuild without agency overhead.
- **Secondary:** Hiring managers, creative directors, and agencies evaluating Nick Drake's background, resume/CV, and case studies for senior creative or contract engagements.

## Product Purpose

Nick Drake Design (`youlookcool.org`) is the studio website and portfolio for Nick Drake, a Wichita, Kansas–based creative director and senior web designer. It helps prospective business clients understand their options, compare transparent pricing, inspect real local work, and start an audit or website project directly with Nick, while giving hiring managers and partners a clean path to review his resume and archive.

Success means qualified local/regional leads requesting a consultation, SEO + AEO audit, or website project via `/contact`, direct email, or phone, and prospective partners/employers easily verifying capabilities via `/portfolio` and `/resume`.

## Positioning

Combines five commitments that traditional local agencies rarely offer together:
- **Transparent public pricing** with zero agency markup or mandatory retainers.
- **100% client ownership** of domain, hosting, code, and CMS assets.
- **Condition-based scoping** (Optimize, Refactor, or Rebuild) so clients only pay for the level of work their current site actually requires.
- **Search & AI Visibility Audits (SEO + AEO)** that diagnose discovery blockers on Google and AI answer engines, backed by a $250 audit-to-rebuild credit.
- **Direct senior execution** with Nick Drake in Wichita—no junior handoffs.

## Operating Context

- Clients evaluate the site while comparing local agencies, freelancers, or DIY builders, often arriving via Google search, local referrals, social/bio links (`/links`), or Behance.
- Primary conversion flows are the `/contact` project inquiry form (Netlify Forms), direct email (`hello@youlookcool.org`), and phone (`(316) 670-3842`).
- Hiring managers and partners inspect `/portfolio`, individual case studies (`/portfolio/[slug]`), and the print-ready `/resume` page.
- Site content (pages, services, pricing tables, case studies, resume, links) is authored and updated in Sanity Studio (`studio/`) and published statically to Netlify.

## Capabilities and Constraints

- **Site architecture:** Astro static site (`src/pages/`) backed by Sanity CMS (`src/lib/queries.ts`, `studio/schemaTypes/`) and deployed on Netlify (`netlify.toml`) with Netlify Forms (`public/__forms.html`) for project inquiries.
- **Core routes:** `/` (broadsheet overview), `/about`, `/services`, `/pricing`, `/portfolio`, `/portfolio/[slug]`, `/resume` (with print layout and optional PDF download), `/links` (bio link hub), and `/contact`.
- **Current service catalog (Sanity-managed):**
  - Search & AI Visibility Audits (SEO + AEO): Local Visibility Audit, SEO + AEO Growth Audit (primary offer), Implementation Consultation, Audit Presentation, with $250 redesign credit.
  - Website Design & Development: Optimize, Refactor, Rebuild (fast-track flagship).
  - Secondary creative capabilities (branding/logos, SEO/marketing) and optional Monthly Website Care plans.
- **Open / flexible:** Pricing tiers, package details, and secondary offerings are CMS-managed in Sanity and may evolve over time.

## Brand Commitments

- **Name & domain:** Nick Drake Design · `youlookcool.org` · Established 2015.
- **Location & roots:** Wichita, Kansas (Old Town).
- **Identity assets:** NDD monogram (`src/components/NddMonogram.astro`).
- **Voice & tone:** Candid, scrappy, plain-spoken, and anti-jargon ("Wichita's scrappiest design shop.", "Kick-a** creative. Smart-a** strategy. No agency BS."). Straight talk on scope, cost, and timeline.

## Evidence on Hand

- **Recent Wichita case studies (in Sanity / `/portfolio`):** Studium Architecture, B. Young Salon, and Unique Maintenance Auto Body Shop.
- **Legacy archive:** Behance (`https://www.behance.net/ndd`), including Block Real Estate, Camden on the Lake Resort, G7 Ranches, and Community Care Network of Kansas.
- **Credentials:** Experience, tools, and background managed on `/resume`.
- **Absences not to fabricate:** Do not invent client testimonials, unverified ROI/traffic percentages, awards, or additional case studies beyond what exists in Sanity or is explicitly provided by Nick.

## Product Principles

1. **Straight talk over agency theater:** Keep copy, scope, exclusions, and pricing plain and verifiable; never hide costs or pad deliverables.
2. **Right-size the work to the site:** Diagnose before rebuilding, and preserve the Optimize / Refactor / Rebuild progression so clients aren't upsold unnecessarily.
3. **Client ownership is non-negotiable:** Every recommendation and deliverable respects 100% client ownership of domains, code, hosting, and CMS assets.
4. **Proof comes from real local work:** Ground credibility in actual Wichita case studies, real credentials, and concrete deliverables rather than generic claims.
5. **Dual-audience clarity without clutter:** Lead with client acquisition (audits, web design, pricing, contact) while keeping `/portfolio` and `/resume` effortless for hiring managers and agency partners to evaluate.
