# CalCome Task State

Last Updated: 2026-12-31
Current Calculator Count: 100
Target Calculator Count: 100
Remaining to Target: 0

## Current selected task

- [ ] SEO-027 OPEN — Evaluate the released changes when new search evidence is ready
  - Evidence-gated follow-up, not immediate implementation permission. Wait for complete Search Console coverage of 2026-10-31 through at least 2026-11-13, preferably through 2026-11-27, adjusted if production release is delayed.
  - Compare the three changed calculators and new guides against matched available pre-release windows, preserving query visibility and sample-size limits. The owner resumes manually; no automatic monitor was created.
  - Before coverage reaches the gate, do not create a branch, PR, repeated audit or speculative change. Record the evidence wait in the run result; do not manufacture work to keep the queue busy.

## Guide observation window

SEO-023's release baseline is 2026-10-30: five topics, ten localized guide routes, and 224 total canonical sitemap URLs. Review the new guides over 2026-11-13 through 2026-11-27 (14–28 days), using the actual production release as the start if delayed. No traffic or ranking outcome is claimed. Established-page analysis may proceed immediately. No automatic monitoring or retry schedule was created.

## Operational waits

- [ ] OPS-INDEX-001 EXTERNAL_WAIT — Finish individual indexing requests
  - Six of eighteen desired URLs were confirmed submitted on 2026-10-30; twelve remain after Google's explicit daily-quota rejection.
  - reCAPTCHA works in the fresh Chrome tab; no browser/security settings were changed. Fix validations and sitemap resubmission were already accepted.
  - Resume only remaining eligible URLs when quota permits and the owner resumes this work. The owner declined an automatic retry schedule.
  - Exact remaining paths and acceptance criteria are in `TASK_QUEUE.md`. Request acceptance and actual Google index inclusion are separate states.

- [ ] OPS-ADS-001 EXTERNAL_WAIT — Verify AdSense activation
  - Last account-evidence verification recorded: 2026-08-29. Fresh authoritative approval/site status and the intended publisher ID remain the resume condition; the old record is not proof of current account status.
  - This account wait does not block guide or search-performance work.

## Recently completed

- [x] SEO-037 DONE — Owner-requested minimum wage salary check guide from Search Console evidence
  - Search Console (2026-10-01 to 2026-12-29): "최저임금 계산기" 10 impressions at position 6.5 and "최저 임금 계산기" 20 at 56.6, both with 0 clicks, landing on `/ko/employment/minimum-wage`, which does not cover which pay items count.
  - Added the bilingual guide `minimum-wage-salary-check`, its comparison table on the calculator page and links both ways; it adds two canonical sitemap URLs. Sources: Minimum Wage Commission, MOEL simulator, and the current Act and Decree read on 2026-12-31. Examples are checked against the minimum-wage and hourly-wage engines. SEO-036 is reserved by draft PR 442.
  - The calculators still use the 2026 rate; the guide says so and needs an edit when they move to 2027. Calculation logic is unchanged; no ranking or traffic gain is claimed. SEO-027 remains the sole OPEN task.

- [x] SEO-035 DONE — Owner-requested rent conversion cap guide from Search Console evidence
  - Search Console (2026-09-23 to 2026-12-22): "전월세 전환율" 13 impressions at position 16.5, "전월세 전환 계산기" 8 at 17.1 and "전월세 전환율 계산기" 6 at 20.5, all with 0 clicks, landing on `/ko/finance/rent-conversion-rate`, which does not cover the statutory cap.
  - Added the bilingual guide `rent-conversion-rate-cap`, its comparison table on the calculator page and links both ways; it adds two canonical sitemap URLs. Sources: the current Act and Decree, Bank of Korea, MOLIT/MOJ and Korea Real Estate Board pages read on 2026-12-24. Examples are checked against both calculator engines.
  - The 5.25% cap follows the base rate and needs a manual update when it changes. Calculation logic is unchanged; no ranking or traffic gain is claimed. SEO-027 remains the sole OPEN task.

- [x] SEO-034 DONE — Owner-requested part-time monthly pay guide from Search Console evidence
  - Search Console (2026-09-23 to 2026-12-21): "알바 월급 계산기" 56 impressions at position 17.5 with 0 clicks, landing on `/ko/employment/part-time-monthly-pay`, which excludes weekly holiday pay.
  - Added the bilingual guide `part-time-pay-with-holiday-pay`, its comparison table on the calculator page and links both ways; the canonical sitemap grows from 236 to 238 URLs. Sources: MOEL and NTS pages read for this change. Examples are checked against both calculator engines.
  - Calculation logic is unchanged. No ranking or traffic gain is claimed. SEO-027 remains the sole OPEN task.

- [x] SEO-033 DONE — Owner-requested operating margin guide from Search Console evidence
  - Search Console (2026-09-22 to 2026-12-21): "영업이익률 계산" 45 impressions at position 11.0 and "영업이익 계산" 26 at 8.4, both with 0 clicks, landing on `/ko/finance/operating-profit`.
  - Added the bilingual guide `operating-margin-calculation`, its comparison table on the calculator page and links both ways; the canonical sitemap grows from 234 to 236 URLs. Sources: SEC, FSC and the official summary of Bank of Korea 2025 statistics, read on 2026-12-23. Examples are checked against the calculator engine.
  - Guides published after the last fleet review now show their own check date; older guides keep 2026-11-02. No ranking or traffic gain is claimed. SEO-027 remains the sole OPEN task.

- [x] SEO-032 DONE — Owner-requested source verification and improvements without external expert review
  - Added truthful bilingual CalCome operator/content responsibility and email contact. Scoped source applicability across all 100 calculator identities and published 12 reproducible reference checks without claiming professional certification.
  - Corrected confirmed take-home deduction/credit cap defects and annual child-credit eligibility wording; added three bilingual cost-comparison guides, bringing the sitemap to 234 canonical URLs. Preserved existing calculator identities and routes.
  - Scope, sources and acceptance: `docs/SEO_032_SOURCE_VERIFICATION.md`; exact-head preflight and live deployment evidence accompany the implementation PR. SEO-027 remains the sole OPEN evidence-gated task; no monitoring or indexing retry is created.

- [x] SEO-031 DONE — Owner-requested Astra/Sol review and source-backed payroll comparison
  - Added a bilingual same-person comparison of the take-home estimate and monthly withholding table, with explicit family-count conventions, tax-only assumptions and reproducible results; connected both calculators and guide indexes.
  - Annotated guide sources by supported claim and disclosed AI assistance without claiming expert certification. Preserved formulas and 100 calculator identities; canonical sitemap now has 228 URLs.
  - Review decisions, source limits and acceptance: `docs/SEO_031_EVIDENCE_AND_PAYROLL_COMPARISON.md`. For revised pages, SEO-027 uses complete November 3–16 coverage, preferably through November 30, adjusted to actual release. No monitoring or indexing retry is created.

- [x] SEO-030 DONE — Owner-requested SEO/GEO clarity and editorial improvements
  - Corrected all ten affected branded titles and English home/search/card copy. Published bilingual verification/corrections policy, expanded truthful responsibility/development information and connected it across the site.
  - Added five bilingual comparison tables, linked four calculator identities and aligned guide bylines, sources and structured provenance. Preserved formulas and the 100-calculator inventory; canonical sitemap now has 226 URLs.
  - Sources, scope and release checks: `docs/SEO_030_EDITORIAL_AND_COMPARISONS.md`. No ranking/citation uplift or professional qualification is invented. SEO-027 remains the sole OPEN task: for pages revised by this release, wait for complete 2026-11-03–16 coverage (prefer through November 30), adjusted to actual release; retain October windows only for unchanged pages. No monitor or indexing retry was created.

- [x] SEO-029 DONE — Owner-authorized remaining 95 calculator review
  - Reviewed all 95 identities / 190 localized routes after the pilot. Added 91 tailored bilingual worked examples with interpretation, limitations, references and contextual links; retained four adequate existing guides.
  - Repaired stale take-home child credits and the maternity benefit cap using current primary sources and regression cases. Corrected localized breadcrumbs; preserved the 100 calculators, 224 canonical URLs and existing gates.
  - Scope and review matrix: `docs/SEO_029_CALCULATOR_FLEET_REVIEW.md`. The PR/release artifacts record current-head preflight, complete route checks, representative browser verification and usage measurements. SEO-027 remains the sole evidence-gated OPEN task; use this batch's actual release baseline for changed pages. No ranking uplift, automatic rewrite, monitor or indexing retry is claimed.

- [x] SEO-028 DONE — Owner-requested five-calculator usage pilot
  - Separately authorized bounded work on currency conversion, CAGR, work-hours conversion, weekly holiday pay and minimum wage: five additional identities / ten localized routes using GPT-6.1 Sol High.
  - Added reproducible examples, scoped policy/calendar assumptions, verified references, input guidance and contextual links. Formulas, policy rates, the 100-calculator inventory and 224 canonical routes remain unchanged.
  - Scope, source review and acceptance examples: `docs/SEO_028_FIVE_CALCULATOR_PILOT.md`. Validation, release and before/after usage measurements accompany the implementation PR and local pilot report. SEO-027 remains the next evidence-gated review; no automatic fleet continuation is authorized.

- [x] SEO-025 DONE — Dated search review and three bounded calculator improvements
  - Captured current seven-day and 28-day Web performance and preceding-window comparisons from Search Console, ending 2026-10-27. The 28-day window has 11 clicks / 1,779 impressions versus 17 / 1,770 previously; seven days has 3 / 488 versus 4 / 338.
  - Selected Korean operating profit/margin, English part-time monthly pay, and Korean bond YTM, keeping bilingual explanations consistent. Added reproducible examples, assumptions, sources and review dates; repaired the retired margin link and connected YTM guides. Formulas and published URLs remain unchanged.
  - Evidence, exclusions, source verification and the observation gate: `docs/SEO_025_SEARCH_REVIEW_2026-10-30.md`. Current-head checks and release evidence are recorded in the implementation PR. No traffic uplift is claimed.

- [x] SEO-023 DONE — Publish the measured guide batch
  - [PR #427](https://github.com/KapapiDev/calcome/pull/427) includes latest main, preserved SEO-026 and the reconciled queue, and releases five topics / ten localized routes.
  - Added worked examples, explicit assumptions, source links and a visible 2026-10-30 review date; fixed guide index/article language switching and page-specific social metadata.
  - Required current-head preflight, calculator example checks, and local/production route verification are recorded in the PR. Source references and release checks: `docs/features/measured-guide-cluster.md`.

- [x] OPS-QUEUE-001 DONE — Owner-requested queue reconciliation
  - Replaced the historical expansion/audit backlog with current priorities and explicit external waits; preserved original queue/state snapshots under `docs/archive/`.
  - Kept SEO-023 first, moved evidence-backed search work ahead of a standalone AI-search rewrite, and retained the indexing/account facts without creating scheduled work.

- [x] SEO-026 DONE — URL-level Search Console source remediation
  - [PR #428](https://github.com/KapapiDev/calcome/pull/428) merged and deployed; all 214 production canonical URLs passed the live SEO check.
  - Recovered the duplicated English rent-conversion URL, restored language alternates on seven Korean static pages, and repaired absent related-calculator inbound links.
  - Google-side follow-up remains OPS-INDEX-001; healthy redirect/canonical/resource exclusions and intentional 404s remain valid.

- [x] SEO-022 DONE — Measured search snippet improvements
  - English currency conversion, YTM, and Korean CAGR intent improvements merged in PR #426.

- [x] SEO-021 DONE — Search Console exclusion/canonical reconciliation
  - Baseline classification merged in PR #425; subsequent URL-level repairs are SEO-026.

- [x] UX-072 DONE — Home and directory repeat-use/discovery upgrade
  - Bilingual favorites/recent-use entry points and canonical directory recovery are released. Prior UX, accessibility, content/trust, and performance coverage remains part of the executable regression suite.

## Security and execution gates

No new production exploit or application failure is asserted by this queue cleanup. Existing dependency advisories remain classified in `docs/features/search-console-indexing-remediation.md`; a newly confirmed security/calculation/route/data-loss blocker overrides ordinary priorities. Preserve all verification gates.

## State discipline

- Current task scopes and order: `TASK_QUEUE.md`; historical detail: `docs/archive/task-queue-2026-10-30.md` and `docs/archive/task-state-2026-10-30.md`.
- Keep exactly one selected OPEN task and unique task IDs. Reconcile effective IN_REVIEW/IN_PROGRESS states against GitHub before selecting work.
- SEO-025 advances to evidence-gated SEO-027; preserve SEO-023, SEO-026 and the reconciliation. Do not restore old OPEN/BLOCKED labels or standalone SEO-024.
- External waits must not create an automatic retry, block unrelated development, or be reported as completed external outcomes.
