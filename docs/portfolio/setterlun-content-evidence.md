# Setterlun portfolio content evidence

Audited 2026-09-14 against the local `skool` working tree with HEAD `45a9143d`. The tree contains existing unrelated changes; the four catalog/route files were checked for unstaged differences and had none. The source audit was read only. Subsequent screenshot work added only ignored local capture fixtures and a local Git exclusion; no tracked production source was edited. This ledger supports product-scope and contribution statements, not current deployment, provider health, authenticated acceptance, customer outcomes, or sole authorship. No live services were called. Catalog metadata contains no customer records or credentials.

## Catalog and product structure

The companion `setterlun-catalog-evidence.json` was extracted from TypeScript declarations and contains exact names, descriptions, employee metrics, groups, and routes. It contains **49 default AI Agents in 9 categories, 11 AI Employee roles, and 7 AI Infrastructure modules**. These are distinct counts: a default agent definition is not evidence of an independently autonomous employee or an active customer deployment.

| Layer | Source | Supported public description |
|---|---|---|
| AI Infrastructure | `src/lib/aiInfrastructure.ts:54`, `AI_INFRASTRUCTURE_GROUPS`, `AI_INFRASTRUCTURE_MODULES` | Foundations: AI Brain, AI CEO, Knowledge Base. Strategy & Build: AI Strategist, AI Agents. AI Workforce: AI Employees, AI Sales Manager. Shared readiness and access checks guide activation. |
| AI Brain and Knowledge Base | `src/lib/aiBrainIntake.ts`, `src/lib/aiBrainWorkspace.ts`, `src/lib/aiBrainSources.ts:137`, `src/pages/KnowledgeBasePage.tsx` | Business intake and source inventory connect Business Profile, AI Brain, Files / Docs, Course Transcripts, Call Notes, AI Agent Outputs, and DFY Playbook. Source quality and gaps are modeled. |
| AI Strategist / Studio | `api/ai-strategist-run.ts`, `api/_lib/strategistTools.ts:44`, `api/_lib/strategistWorkLifecycle.ts`, `src/components/aiStrategist/StrategistStudio.tsx` | Context-grounded strategy with knowledge queries, business-profile queries, image generation, landing-page creation, and widget creation. Saved work, version actions, activity, library organization and handoffs support continued work. |
| AI Agents | `src/lib/aiAgents.ts:90`, `src/pages/AIAgentRunnerPage.tsx`, `api/ai-agent-run.ts` | A categorized catalog for repeatable planning, copy, content, sales, operations and team deliverables, with agent runs and saved assets. |
| AI Employees | `src/lib/aiEmployees.ts`, `src/lib/aiEmployeesSupabase.ts`, `api/ai-employee-report.ts`, `supabase/functions/_shared/aiEmployeeReportContext.ts` | Eleven role-specific weekly reporting workflows, selected KPIs, reporting due states, health summaries, notes and connector-backed context where configured. Do not imply each role autonomously operates its external system. |
| AI CEO | `src/lib/aiCeo.ts:27`, `src/lib/aiCeo.ts:100`, `src/lib/aiCeo.ts:192`, `src/pages/AICeoPage.tsx` | Configurable weekly KPI entries, derived business metrics and AI advice. Default KPIs cover revenue, cash, leads, booked/taken calls, closes, ad spend and hours. |
| AI Sales Manager / Charles | `src/App.tsx:289`, `src/lib/salesManagerData.ts`, `src/pages/salesManager/`, `supabase/ai_sales_manager_schema.sql`, `supabase/functions/charles-autopilot/` | Sales chat, responsibilities, instructions, CRM data, sales process, offer and industry knowledge, call reporting and grading, EOD reports and dashboard, appointments, integrations, team and owner dashboard. Scheduled modes exist in source; execution was not observed. |
| AI Coach Jake | `src/App.tsx:304`, `api/ai-coach-jake.ts`, `api/ai-voice.ts`, `api/elevenlabs-advisor-session.ts`, `api/daily-run.ts` | AI coaching with text/voice entry points and Daily Run connections. Keep this distinct from the seven-module Infrastructure catalog. |
| AI Ads | `src/App.tsx:278`, `src/pages/AIAdsPage.tsx`, `src/lib/aiEmployeeMetaTools.ts`, `api/meta-oauth.ts` | A dedicated AI Ads workspace associated with employee access, with Meta-connected media tooling. Source integration is not proof of ad publishing or improved campaign performance. |

## Exact catalog summary

The nine AI Agent categories are **Offer + Positioning (6), Outbound (7), Inbound / Paid Media (7), Content (6), Appointment Hygiene / Pre-Sell (7), Sales (5), Operations (5), Team (4), Strategy (2)**. Exact 49 tool names and descriptions are in the JSON, preserving distinctions such as Offer Builder versus Purple Ocean Offer Generator and AI-generated image concepts versus externally published ads.

The eleven employee titles are **AI Sales Manager, AI Pipeline Manager, AI Sales Trainer, AI Media Buyer, AI Content Manager, AI Fulfillment Manager, AI Customer Success Manager, AI Outbound Manager, AI Operations Manager, AI Inbox Manager, AI Calendar Manager**. The role catalog's AI Sales Manager is a weekly reporting role; Charles also has a separate multi-page sales-management product workspace. Avoid counting these as unrelated products simply because the label appears twice.

## Wider platform workflows

| Area | Source evidence | Supported scope |
|---|---|---|
| Member platform | `src/App.tsx:213-285`, `src/contexts/AuthContext.tsx`, `src/lib/permissions.ts`, `src/lib/programEntitlements.ts` | Account access and onboarding, role/tier/program gates, member Home, community, wins, messages, polls, directories and applications. Route presence establishes a surface; it does not certify every action in production. |
| Learning | `src/App.tsx:234-237`, `src/pages/classroom/`, `src/pages/RoadmapPage.tsx` | Classroom, lessons, course pathways and roadmap navigation. |
| Coaching operations | `src/lib/coachingWorkspace.ts`, `src/lib/coachingWorkspaceData.ts`, `src/lib/coachingActionsData.ts`, `src/lib/coachingCallsData.ts`, `src/lib/coachingKpisData.ts`, `src/lib/coachingAccountabilityData.ts`, `src/lib/coachManagementData.ts` | Client workspaces, action boards, calls, KPI records, accountability and coach-management workflows. |
| Calendar | `src/pages/CalendarPage.tsx`, `src/lib/calendarAccessData.ts`, `src/lib/calendarEngagementData.ts`, `api/calendar-subscription.ts`, `api/calendar-feed.ts`, `supabase/functions/_shared/coachingCalendar.ts` | Calendar browsing, scoped access, personalized engagement, subscriptions and coaching-calendar provider adapters. |
| Rewards | `src/pages/AdventurePage.tsx`, `src/lib/rewardExperience.ts`, `src/lib/rewardsCollection.ts`, commit `823a0655` | Challenges, XP/reward collection, reward notifications and Campus Passport customization. No retention or engagement lift was measured in this audit. |
| Resources | `src/App.tsx:242`, `src/App.tsx:260-265`, `src/App.tsx:309` | Toolkit, Resources, Documents, Weekly Digest, Market Report, Community Pulse and Inspiration Library surfaces. |
| DFY delivery | `src/lib/dfy.ts:126`, `src/lib/dfy.ts:272`, `src/lib/dfy.ts:485`, `src/pages/DFYWorkspacePage.tsx`, `src/pages/DFYProjectPage.tsx` | Project intake, strategy, build, review and launch stages, templates, steps, deliverables, revision/approval states, notes, calls, progress and member access. |
| Administration | `src/pages/admin/MissionControlPage.tsx:191`, `src/lib/adminAccess.ts` | Courses, member spotlight, agents/students, DFY delivery, roles/program access, intake forms, coaches, toolkit, community/channels/members, applications, revenue review, requests, bugs, bounties, jobs, challenges, events and audit log. Static readiness labels in admin code are not current release evidence. |
| 2D World | `src/world/WorldRouter.tsx`, `src/world/pages/WorldEntry.tsx`, `src/world/pages/TowerLobby.tsx`, `src/world/pages/TowerFloor.tsx`, `src/world/pages/Overworld.tsx`, `src/world/components/SpriteWorld.tsx`, `src/lib/roadmapFloorRoutes.ts` | Spatial campus navigation and curriculum-linked tower floors, with overlays into platform workspaces. Character/profile synchronization and separate 3D/v1 routes also exist. Do not equate source routes with verified multiplayer, physical-device media receipt or a finished Unity release. |

## Integration evidence and precise boundaries

| Provider | Source | What source supports |
|---|---|---|
| Supabase | `src/lib/supabase.ts`, `supabase/`, `src/contexts/AuthContext.tsx` | Authentication, Postgres data/RLS schema, storage, edge functions and domain data access. |
| OpenAI and Z.ai / GLM | `api/_lib/aiProvider.ts:109` | Selectable chat and image provider adapters. Model configuration and code do not establish paid usage, latency, quality or availability. |
| ElevenLabs and OpenAI voice | `api/ai-voice.ts:24`, `api/ai-voice.ts:115`, `api/elevenlabs-advisor-session.ts:220` | Text-to-speech and ElevenLabs conversation-token flow. |
| LiveKit | `api/livekit-token.ts`, `api/_lib/worldMediaToken.ts`, `api/_lib/verifyWorldMediaAccess.ts` | Authorized room-token issuance for voice/world media. No real multi-device media test performed. |
| GoHighLevel | `src/lib/aiEmployees.ts`, `supabase/functions/ghl-proxy/index.ts`, `supabase/functions/ghl-call-webhook/index.ts`, `supabase/functions/ghl-appointment-webhook/index.ts`, `supabase/functions/_shared/coachingCalendar.ts:542` | CRM and sales reporting, webhook ingestion, and coaching-calendar adapters. Employee connectors cover sales, pipeline, customer success and outbound. |
| Meta | `api/meta-oauth.ts`, `src/lib/aiEmployees.ts`, `supabase/functions/_shared/aiEmployeeConnectors.ts` | Ads account performance context for AI Media Buyer; Facebook Page audience context for AI Content Manager. The displayed label includes Instagram, but the catalog summary specifically describes Facebook Page audience size: do not promise Instagram publishing. |
| Fathom | `src/lib/aiEmployees.ts`, `supabase/functions/fathom-webhook/index.ts`, `supabase/functions/_shared/aiEmployeeConnectors.ts:360` | Meeting/call information, weekly meeting volume and recorded call time for sales-trainer context. |
| Slack | `supabase/functions/slack-oauth/index.ts`, `supabase/functions/slack-events/index.ts`, `supabase/functions/ai-employee-slack/index.ts`, `supabase/functions/coaching-slack-delivery/index.ts` | OAuth/events, notifications and employee/coaching delivery adapters. |
| Google Calendar | `supabase/functions/_shared/coachingCalendar.ts:434`, `:480`, `:1123`, `supabase/functions/coaching-calendar-oauth/index.ts` | Calendar list, availability and event adapters with coaching-calendar connection flows. |
| Mailgun | `api/send-password-reset.ts`, `supabase/functions/_shared/coachingAccountabilityEmail.ts` | Branded password-reset and coaching-accountability email integration code. |

Provider names are evidence of implemented adapters, not proof every provider is deployed, configured, authorized or exercised. No source-supported basis was established for Stripe, Twilio or Outlook claims in this audit.

## Elijah contribution evidence

Git author identity `Elijah De Los Santos` appears on `8930bc95` and merge `af1ae01e`; the former uses the GitHub noreply identity for `ElaiElaiElai1113`. This links the visible author aliases without publishing email addresses. Git history contains multiple other human/agent author identities, including mugiwaraio55, VanneDelaRosa, fulfillment-commits and Claude. Commit counts are not effort measurements or ownership percentages.

| Commit | Author | Observed scope |
|---|---|---|
| `8930bc95` | Elijah De Los Santos | `style: simplify core member workflows`; changed Roadmap, Settings, Classroom and related source tests/docs. |
| `7570b88e` | ElaiElaiElai1113 | `feat: improve AI Studio progressive UX`; changed Studio, work library/version actions, activity, handoffs, AI Infrastructure, employee/agent pages, API lifecycle and related tests. |
| `af2548f6` | ElaiElaiElai1113 | `feat: derive AI activation readiness`; Infrastructure readiness logic and tests. |
| `fcb18513` | ElaiElaiElai1113 | `feat: secure calendar subscriptions and redesign calendar`; calendar API, components and validation coverage. |
| `612918f6` | ElaiElaiElai1113 | `Restore and simplify coach operating system` (history evidence; do not assign all coaching authorship). |
| `796049d5` | ElaiElaiElai1113 | `Restore office world as World v2` (history evidence; do not assign all world authorship). |
| `823a0655` | ElaiElaiElai1113 | `feat: complete member rewards and Campus Passport`; source and evidence package contribution. Commit title does not replace current acceptance checks. |
| `9adb9bab` | ElaiElaiElai1113 | `fix: align classroom covers with their courses`. |

Recommended public contribution wording: **“Contributed across product UI, AI workspaces, coaching operations and platform workflows. My work included simplifying member journeys, connecting AI Studio tools and saved work, improving calendar access and subscriptions, and extending rewards and Campus Passport experiences.”**

Recommended positioning: **“Setterlun — an AI-enabled business education and coaching platform. A connected member experience brings learning, business context, specialized AI workflows, coaching delivery and a gamified campus into one workspace.”**

Useful public architecture detail: **“React and TypeScript frontend, Supabase-backed data and access, Vercel API routes, and provider integrations for AI, CRM, calendars, voice and team communications.”**

Do not claim sole creation, autonomous business execution, revenue uplift, increased retention, customer scale, production readiness or complete live integration coverage from this source audit.


## Final screenshot coverage

All entries below are rendered-demo evidence. Detailed source claims above remain subject to the exact limitations in the QA report and ignored manifest.

| ID | View | Group | Route | Capture limitation |
|---|---|---|---|---|
| S01 | Home dashboard | Platform | / | Local demonstration data; no live workflow acceptance inferred. |
| S06 | AI suite directory | AI | /ai-infrastructure | Local demonstration data; no live workflow acceptance inferred. |
| S10 | Saved Work and artifact preview | AI | /ai-strategist?tab=work | Synthetic data-hook fixture; no generation, persistence or write action exercised. |
| S14 | AI Employee roster | AI | /ai-employees | Built-in synthetic employee data; role definitions do not establish autonomous execution. |
| S02 | Classroom discovery | Platform | /classroom | Built-in demonstration catalog; course playback not exercised. |
| S03 | Lesson workspace | Platform | /classroom/lesson/demo-first-start | Generic demo lesson only. No client lesson video or proprietary training material captured. |
| S04 | Roadmap progression | Platform | /roadmap | Local demonstration data; no live workflow acceptance inferred. |
| S05 | Community discussion | Platform | /community | Local seeded community data; no real member messages. |
| S07 | AI Brain context | AI | /ai-brain | Sources/library are additional AI Brain views; detailed ingestion was not exercised. |
| S08 | AI Strategist conversation | AI | /ai-strategist | Seeded illustrative response; no model request. |
| S09 | AI Studio creation brief | AI | /ai-strategist?tab=studio | Live generation intentionally unavailable in demo mode. |
| S11 | Contextual Jake coaching | AI | /ai-coach-jake | Seeded text only; live voice and speech-provider execution not exercised. |
| S12 | AI Agent directory | AI | /ai-agents | Local fixture supplies source catalog; availability labels are demonstration state. |
| S13 | Offer Builder result review | AI | /ai-agents/offer-builder | Deterministic history fixture; no live run or saved mutation performed. |
| S15 | AI Ads workspace | AI | /ai-ads | Meta is disconnected. Draft creation, account performance and ad publication are not demonstrated. |
| S16 | AI CEO and weekly KPIs | Operations | /ai-ceo | Synthetic KPI history; no actual financial or commercial outcomes. Briefing generation not exercised. |
| S17 | Charles sales conversation | Operations | /ai-sales-manager | Local response fixture; no live AI, CRM or messaging requests. |
| S18 | Owner reporting dashboard | Operations | /ai-sales-manager/dashboard | All values are fixtures. Live as-of text is part of the actual UI, not live evidence. |
| S19 | Coaching client management | Operations | /client-management | Reserved example addresses and fictional coaches; no invitations or customer records changed. |
| S20 | 2D campus | World | /world/overworld | Local rendering only. Presence and media remain unavailable; no Unity release or multiplayer claim. |
| S21 | Mobile Home | Mobile | / | Local demonstration data; no live workflow acceptance inferred. |
| S22 | Mobile saved Work | Mobile | /ai-strategist?tab=work | Synthetic data-hook fixture; no generated or persisted provider result. |
