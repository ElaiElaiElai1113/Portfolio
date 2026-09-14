# Setterlun portfolio local QA — 2026-09-14

## Result and scope

Local candidate implemented at `http://127.0.0.1:4180/projects/setterlun-university`, with a visible Codex browser preview verified and retained. No commit, push, deployment, external upload, live customer mutation, or paid-provider execution was performed. JSON `published` makes the record available to the local application; it is not deployment evidence.

Portfolio starting revision: `e9fb67d64b923d6caafc72b3ce48789d5db243e5`. Setterlun source revision: `45a9143de607cc4d72b82da87f570249d0c5088b`. Existing unrelated dirty files in both repositories were preserved. No tracked Setterlun production source was edited.

22 individually reviewed screenshots: 20 desktop at 1440×1000 and 2 mobile at 390×844. Each has a full WebP and thumbnail, totaling 44 public assets. The case study includes all 49 source-defined agents in nine categories and all 11 employee roles. Four selected previews precede the capability grid. The existing six featured homepage projects and their order remain unchanged.

## Verification

| Check | Result |
|---|---|
| `npm test` | PASS: 16 files, 69 tests |
| `npm run lint` | PASS: zero errors; seven existing react-refresh warnings in Sitemap, theme-provider, badge, button and form |
| `npm run build` | PASS: TypeScript and Vite production bundle |
| Source capture JavaScript syntax | PASS: `node --check` on server.mjs, capture.cjs and responses.cjs |
| Work HTML fixtures | All four accepted by actual source HTML analysis/preview builder; actual Work component rendered selected artifact |
| Record and media contracts | Slug, eleventh record, assets, media references, copied sort order, restricted links, legacy actions and videos covered by tests |
| Detail and archive at 360, 390, 768, 1440 | PASS: real Chromium viewport emulation, no document overflow; settled screenshots visually inspected, including archive search result |
| Filters/progressive loading | PASS at all four widths: six initial gallery entries, twelve after expansion; All, Platform, AI, Operations, World and Mobile selected states |
| Lightbox | PASS at all four widths: filtered order, arrows, focus trap, Escape and initiating-thumbnail focus restoration |
| Image legibility | Fit mode plus intrinsic-size scroll/pan region; keyboard arrows pan when focused in actual-size image region |
| Reduced motion | New gallery scroll uses auto under reduced motion; unit assertion and browser media emulation pass. Existing site entrance transitions remain outside this change |
| Failed images | Full-size network failure displays useful fallback; thumbnail fallback covered by component test |
| Network and loading | Only S01 full cover fetched before opening screenshots. No Setterlun backend/provider requests. Existing Google Fonts CSS/font requests observed |
| Runtime | Zero page errors during the four-width interaction matrix |
| SEO | Correct case-study title, product summary, and reviewed S01 cover. Existing site canonical origin retained; hosted availability and social crawler rendering unverified |
| Visible preview | Loaded title, access note, cover, four previews and complete capabilities verified in Codex browser |

Detailed browser reports and captures are local-only under `skool/.codex/portfolio-capture/2026-09-14/`: `portfolio-qa.json`, `portfolio-seo.json`, `portfolio-*-detail.png`, `portfolio-*-archive-setterlun.png`, and `portfolio-*-lightbox.png`. Early viewport screenshots caught entrance animation before settling; they were replaced with settled captures before visual acceptance.

## Capture isolation and privacy

Programmatic Vite capture server uses `configFile: false`, `envDir: false`, sanitized process-local provider environment, a loopback-only placeholder Supabase URL and a non-credential fixture key. No credentialed API or Edge server was run. The real application components use demo storage, deterministic intercepted responses and an isolated Work data hook. Browser service workers were blocked; external HTTP requests were aborted. Nothing authenticates to the client platform.

The final independent read-only audit visited 25 route/view targets with HTTP interception and WebSocket blocking, recording 157 intercepted requests, including local fixture responses and development sockets. Origins and paths are retained without query strings. Earlier exploratory capture logs are partial because early passes replaced their log; `final-network-audit.json` provides a separate complete final route pass and is not represented as an all-history log.

Raw screenshots, fixture state, debug text, manifest and helper scripts remain outside public assets. The exact capture directory is excluded by the source repository's local `.git/info/exclude`; final `git check-ignore -v` confirms the rule. The final check required adding this explicit local exclusion. No client environment file or authentication rule was changed.

Every final full image was visually reviewed; thumbnails derive from those reviewed pixels. Identities, posts, KPI entries and business briefs are fictional. Initial demo personal identifiers and commercial-win seed text were replaced before final export. No credentials, token URLs, private conversations or proprietary lesson content were intentionally exported. Final hashes and sizes are recorded per derivative in the ignored `manifest.json`.

## Specific evidence gaps

- Brain Sources and Knowledge Library routes were rendered internally; the public image shows the shared Brain interface and those tabs, not separate populated source/library detail views.
- AI Ads shows disconnected setup/review tools. The Script ads action is disabled without account readiness; no connected account, generated script, saved Meta draft, campaign output, publication or spend was exercised.
- Strategist, agent output, Charles chat/dashboard and saved Work are illustrative local fixtures. No model generation, durable server save, live CRM context, call grading, EOD submission or autonomous employee execution was verified.
- Jake voice, LiveKit media, remote multiplayer receipt and provider connectivity were not exercised. The 2D campus capture is local navigation evidence; tower routes are source-supported and internally rendered, without a separate public tower image. No 3D/Unity release claim.
- Lesson image uses generic demonstration onboarding; proprietary course video and course content were not reproduced.
- Calendar/group calls, voice rooms, rewards/challenges/leaderboards, resources, DFY and administration have source-supported narrative coverage, not separate end-to-end screenshot acceptance.
- No hosted, authenticated production, real-device, social crawler or accessibility screen-reader acceptance is claimed. The local responsive and keyboard checks do not establish those states.

## Exact changed-file inventory

The following inventory covers this task's portfolio candidate, excluding pre-existing unrelated `output/` and `tmp/` content. Capture helpers are listed separately below.

- src/data/projects.json
- src/data/projects.test.ts
- src/data/setterlun.test.ts
- src/types/portfolio.ts
- src/services/projects.ts
- src/services/projects.test.ts
- src/lib/projectPresentation.ts
- src/lib/projectPresentation.test.ts
- src/pages/ProjectDetailPage.tsx
- src/pages/ProjectDetailPage.test.tsx
- src/components/projects/ProjectCapabilities.tsx
- src/components/projects/ProjectGallery.tsx
- src/components/projects/ProjectGallery.test.tsx
- docs/portfolio/setterlun-content-evidence.md
- docs/portfolio/setterlun-catalog-evidence.json
- docs/portfolio/setterlun-qa.md
- tmp/setterlun-content.cjs
- tmp/setterlun-export.cjs
- public/assets/projects/setterlun/S01-full.webp
- public/assets/projects/setterlun/S01-thumb.webp
- public/assets/projects/setterlun/S02-full.webp
- public/assets/projects/setterlun/S02-thumb.webp
- public/assets/projects/setterlun/S03-full.webp
- public/assets/projects/setterlun/S03-thumb.webp
- public/assets/projects/setterlun/S04-full.webp
- public/assets/projects/setterlun/S04-thumb.webp
- public/assets/projects/setterlun/S05-full.webp
- public/assets/projects/setterlun/S05-thumb.webp
- public/assets/projects/setterlun/S06-full.webp
- public/assets/projects/setterlun/S06-thumb.webp
- public/assets/projects/setterlun/S07-full.webp
- public/assets/projects/setterlun/S07-thumb.webp
- public/assets/projects/setterlun/S08-full.webp
- public/assets/projects/setterlun/S08-thumb.webp
- public/assets/projects/setterlun/S09-full.webp
- public/assets/projects/setterlun/S09-thumb.webp
- public/assets/projects/setterlun/S10-full.webp
- public/assets/projects/setterlun/S10-thumb.webp
- public/assets/projects/setterlun/S11-full.webp
- public/assets/projects/setterlun/S11-thumb.webp
- public/assets/projects/setterlun/S12-full.webp
- public/assets/projects/setterlun/S12-thumb.webp
- public/assets/projects/setterlun/S13-full.webp
- public/assets/projects/setterlun/S13-thumb.webp
- public/assets/projects/setterlun/S14-full.webp
- public/assets/projects/setterlun/S14-thumb.webp
- public/assets/projects/setterlun/S15-full.webp
- public/assets/projects/setterlun/S15-thumb.webp
- public/assets/projects/setterlun/S16-full.webp
- public/assets/projects/setterlun/S16-thumb.webp
- public/assets/projects/setterlun/S17-full.webp
- public/assets/projects/setterlun/S17-thumb.webp
- public/assets/projects/setterlun/S18-full.webp
- public/assets/projects/setterlun/S18-thumb.webp
- public/assets/projects/setterlun/S19-full.webp
- public/assets/projects/setterlun/S19-thumb.webp
- public/assets/projects/setterlun/S20-full.webp
- public/assets/projects/setterlun/S20-thumb.webp
- public/assets/projects/setterlun/S21-full.webp
- public/assets/projects/setterlun/S21-thumb.webp
- public/assets/projects/setterlun/S22-full.webp
- public/assets/projects/setterlun/S22-thumb.webp


## Source-local capture support

Local-only source metadata change: skool/.git/info/exclude adds the exact capture-directory exclusion. Helpers under skool/.codex/portfolio-capture/2026-09-14/:

- capture.cjs
- extract.cjs
- network-audit.cjs
- portfolio-qa.cjs
- portfolio-visual.cjs
- prepare.cjs
- privacy-refine.cjs
- refine-final.cjs
- refine.cjs
- responses.cjs
- seed.cjs
- server.mjs
- settle.cjs
- studio-work-fixture.ts
- update-harness.cjs

Raw captures, derivative staging, manifests and QA output in the same ignored directory are internal evidence, not application source or public portfolio assets.


Capture-only diagnostic: replacing multiple built-in coach names with the same fictional Demo Coach label produced React duplicate-key warnings in the isolated source demo. Final exported images were individually inspected for rendering; this does not establish general source runtime acceptance. The portfolio viewport matrix itself recorded zero page errors. The isolated source capture server was stopped after export and QA; the portfolio preview remains running.
