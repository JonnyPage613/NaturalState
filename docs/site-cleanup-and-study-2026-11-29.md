# Natural State site cleanup and DR study release

Prepared November 29, 2026 for Tyler.

Live home: https://white-sandpiper-603604.hostingersite.com/

## What changed

- Replaced the large homepage with seven concise cards, retaining the existing brand and live project files.
- Retired the 26-step tour; walkthrough.html redirects to the homepage. All internal apps remain accessible through the operations introduction and Guides.
- Added first-steps.html with ten saved checklist items and official resource links.
- Added study.html from the supplied November 29 attachment: all 19 outline topics, full cheat sheet and moderate-conductivity table, practical checklists, 14-week plan, 58 questions and supplied answer keys with citations. Answers are hidden by default. Topic/search filters, review marks and optional flashcards work locally without accounts or a paid AI connection.
- Added credentials.html for PE, DR and soil-qualified DR definitions, eligibility and application routes. Tyler's existing degree and oilfield experience are acknowledged; actual licensing is not asserted.
- Removed direct proposal/platform links and the Proposal navigation tab from customer previews.
- Replaced TBD pricing/turnaround with Call for a quote; made the five Engineering service images unique.
- Replaced old logo sprite-sheet requests with existing small Engineering and Siteworks marks. Added /favicon.ico.
- Normalized preparation labels to November 29, 2026 while retaining legal, source-research and event dates. Darkened small copper text labels. Renamed the calculator's tylor properties and DOM ID to tyler and updated its tests.
- Replaced the broken Google Business help URL and APEX address; removed the 1NCE price-list PDF.

## Source and content provenance

Study text comes from the user's attachment 40808c03-4213-4a93-a1c6-03dd6ee7be65/Pasted text.txt. The earlier saved SEPTIC-015 DR study guide was located for continuity; the new pasted text controls study content. No substitute question bank is published. Two editorial notes preserve supplied wording while identifying the degree-route wording difference and the missing greater-than sign at the 75-minute percolation boundary. These points were checked against the official rules earlier in the session.

The 2027 DR and installer calendars were fetched and read successfully during link verification; dates match the supplied request.

## Verification

- Live public HTML/JS/CSS matched the local reviewed release, apart from the robots response described below.
- Seven homepage cards, 58 unique questions and 58 answer toggles; no duplicate IDs.
- 53 internal links/anchors/assets on the requested three pages checked successfully.
- All 23 unique external destinations on study.html and first-steps.html checked: ordinary HTTP success for 18; normal browser verification for five state sites that block automated requests. The installer calendar also returned HTTP 200.
- Phone width 390: homepage, study and checklist fit without page overflow. Answer toggles, topic filter, marked review persistence, flashcards, and checklist persistence verified.
- All 28 business calculator checks passed after the property rename.
- API still requires authorization (401); private review-config and field-model remain inaccessible (404). No customer records or private configuration were deployed or changed.

## Remaining Hostinger exception

The deployed robots.txt file contains User-agent: * / Disallow: /. This was read back in Hostinger's file editor. However, the public /robots.txt response is served by hcdn as User-agent: Googlebot / Disallow: / plus User-agent: * / Allow: /. A CDN cache purge succeeded but did not change that response. The public robots policy is therefore still unresolved on the temporary hostingersite.com address. The page-level and HTTP noindex/nofollow/noarchive controls remain. No claim that the public robots fix is complete.

## Deployment and backup

Started from a fresh readback of live public files. They matched the earlier repository except Hostinger's robots response. Uploaded only the 44 reviewed public files, extracted in the existing public_html directory with overwrite, and moved the temporary archive to recoverable Trash. A final targeted study.js upload makes the flashcards include the same rule-reading notes as the visible answer key. Private backend configuration and other websites were untouched.

GitHub pre-change backup: backup-05-before-study-center-2026-11-29 at 8e3f0c2f058574d2fdef2209352689190f5447c1. Earlier backup tags remain intact. The app/public mirror contains the same reviewed public changes. robots.txt was redeployed even though its repository contents already had the requested policy.

## Every changed repository file

- `app/public/accounting.html`
- `app/public/assets/gis-overview.css`
- `app/public/assets/landing.css`
- `app/public/assets/office-preview.css`
- `app/public/assets/platform-offer.css`
- `app/public/assets/proposal.js`
- `app/public/assets/review-hub.css`
- `app/public/assets/review-nav.js`
- `app/public/assets/review-tour.css`
- `app/public/assets/review-tour.js`
- `app/public/assets/study-data.js`
- `app/public/assets/study.css`
- `app/public/assets/study.js`
- `app/public/assets/style.css`
- `app/public/assets/workflow/field.css`
- `app/public/assets/workflow/workspace.css`
- `app/public/credentials.html`
- `app/public/customers.html`
- `app/public/employees.html`
- `app/public/engineering.html`
- `app/public/favicon.ico`
- `app/public/field.html`
- `app/public/first-steps.html`
- `app/public/gis-plan.html`
- `app/public/index.html`
- `app/public/inventory.html`
- `app/public/operations-intro.html`
- `app/public/planning.html`
- `app/public/platform.html`
- `app/public/projects.html`
- `app/public/proposal.html`
- `app/public/readiness.html`
- `app/public/receptionist.html`
- `app/public/review-complete.html`
- `app/public/review-gate.php`
- `app/public/siteworks.html`
- `app/public/staff.html`
- `app/public/start-here.html`
- `app/public/study.html`
- `app/public/suppliers.html`
- `app/public/system.html`
- `app/public/walkthrough.html`
- `app/public/workspace.html`
- `docs/site-cleanup-and-study-2026-11-29.md`
- `hosting/public_html/accounting.html`
- `hosting/public_html/assets/gis-overview.css`
- `hosting/public_html/assets/landing.css`
- `hosting/public_html/assets/office-preview.css`
- `hosting/public_html/assets/platform-offer.css`
- `hosting/public_html/assets/proposal.js`
- `hosting/public_html/assets/review-hub.css`
- `hosting/public_html/assets/review-nav.js`
- `hosting/public_html/assets/review-tour.css`
- `hosting/public_html/assets/review-tour.js`
- `hosting/public_html/assets/study-data.js`
- `hosting/public_html/assets/study.css`
- `hosting/public_html/assets/study.js`
- `hosting/public_html/assets/style.css`
- `hosting/public_html/assets/workflow/field.css`
- `hosting/public_html/assets/workflow/workspace.css`
- `hosting/public_html/credentials.html`
- `hosting/public_html/customers.html`
- `hosting/public_html/employees.html`
- `hosting/public_html/engineering.html`
- `hosting/public_html/favicon.ico`
- `hosting/public_html/field.html`
- `hosting/public_html/first-steps.html`
- `hosting/public_html/gis-plan.html`
- `hosting/public_html/index.html`
- `hosting/public_html/inventory.html`
- `hosting/public_html/operations-intro.html`
- `hosting/public_html/planning.html`
- `hosting/public_html/platform.html`
- `hosting/public_html/projects.html`
- `hosting/public_html/proposal.html`
- `hosting/public_html/readiness.html`
- `hosting/public_html/receptionist.html`
- `hosting/public_html/review-complete.html`
- `hosting/public_html/review-gate.php`
- `hosting/public_html/siteworks.html`
- `hosting/public_html/staff.html`
- `hosting/public_html/start-here.html`
- `hosting/public_html/study.html`
- `hosting/public_html/suppliers.html`
- `hosting/public_html/system.html`
- `hosting/public_html/walkthrough.html`
- `hosting/public_html/workspace.html`
- `tests/business-model-test.js`

Additional redeployed file with unchanged repository contents: `hosting/public_html/robots.txt`.
