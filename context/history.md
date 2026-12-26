# History and handoff notes

Last updated: 31 October 2026. What was built when, with the files involved. Newest work is at the end. Paths are current (after the
7 Oct 2026 split: shared UI in `packages/app-ui/src`, shared main process in `packages/app-core/src`).

- 16 Oct 2026: `scripts\windows\Get tester builds.cmd` collects the CI builds for testers. Every Actions job since 12 Oct fails in seconds with no runner assigned (account-level: minutes/spending limit), so no fresh artifacts exist until that is fixed. Same day: 1.4.0 Windows and Mac test builds committed to `tester-builds/` (about 480 MB in git history; Mac zips split in two parts) (Windows build launched under wine to the sign-in screen; Mac builds not run on a Mac).
- Branch `main` (remote github.com/snipy09/nomadic) holds everything. On 7 Oct 2026 every branch with unmerged work was merged (macOS DMG builds, News on the desktop, first-run tour, account-menu fix, scraper folder) and the repo was split into shared packages + three apps (see architecture.md).
  v1.2.0 (Learn path, Projects page with ~4,100 projects, AI project help) was fast-forwarded into `main` on 5 Oct 2026.
- **v1.1.0 Outreach** (`docs/plans/OUTREACH_PLAN.md`): targets everyone who can refer (recruiter/HR, hiring manager,
  founder, employee, alumni, team inbox). Contacts scraper `packages/scrapers/src/contacts/` (public pages only, no
  LinkedIn scraping or guessed emails, MX check; `npm run scrape:contacts -- --publish` with the service key) writes
  `outreach_contacts` (027, service role only), read via `outreach_list_contacts` / `outreach_report_contact`.
  Desktop: local people/messages store `main/services/outreach-store.ts` (review gate: placeholders, LinkedIn 300
  chars, edits reset review, sent is locked), SMTP send via nodemailer (`packages/email-verifier/src/sender.ts`,
  password stored locally via `writeSecret`, never uploaded, 20/day, a minute apart), Gmail/mailto/LinkedIn open, tracker entry on send; AI drafts
  via ai-proxy kind `outreach_email` (deployed) with per-plan limits `aiOutreachDraftsPerDay`. Renderer
  `features/outreach/` (OutreachView, Composer, PersonForm, DirectoryPanel, SmtpPanel, OutreachComingSoon). The old
  HR scraper, `hr_contacts` reads and Chrome outreach were deleted.
- Videos, reel/brag renders and carousels never go in the repo (`.gitignore` blocks `brag-output*/`, `reel*/`,
  `showreel/`, `instagram-carousel/`, `marketing/` and video/audio files); they live in `Desktop\Nomadic Content`.
  `.claude/` is untracked on purpose, never stage it (local assistant settings and `launch.json`; its notes are folded into build-test-deploy.md).
- Delivered build: `Nomadic-v1.2.0-portable.exe` (v1.2.0 as below; before it 1.1.0) in `C:\Users\sajal\Downloads` and `Desktop\Nomadic Content\App builds\`
  (built from `apps/desktop/dist-electron/Nomadic.1.1.0.exe`; 1.1.0: Outreach as above, shown as "Soon"; 1.0.13: a listing that names no skills is scored
  against the core skills (weight ≥ 0.8) of the role family in its title and shown as an estimate (`~N%`, "est.
  match"; `JobMatch.estimated`, `features/feed/match.ts`); `inferRole` matches whole stemmed words; the Internshala
  scraper no longer writes filler descriptions (empty instead); the Internshala adapter waits for the
  `/application/form/` page and apply reads the form once more before "No Application Form Found". 1.0.12 adds the AI onboarding (seven steps: about →
  links → resume → target → answers → workspace → roadmap; resume/LinkedIn PDF text read locally by
  `services/document-text.ts` with unpdf, external in `build-main.mjs`; drafts for common application questions via
  `services/profile-drafts.ts` → ai-proxy `form_answers`, never auto-saved), the **Answers** page (sidebar tab
  `answers`, `packages/app-ui/src/features/answers/`: common questions from `shared/applicationAnswers.ts` stored in
  `customAnswers` under `__app_<id>` keys, the user's own Q&A, and remembered apply answers that can be edited,
  forgotten or cleared), 5 IPC channels (`readDocumentText`, `draftProfileAnswers`, `listRememberedAnswers`,
  `updateRememberedAnswer`, `clearRememberedAnswers`), the Learn activity heatmap, the job board redesign, the logo
  inside the collapsible sidebar, and apply polish; 1.0.11 fixes new Greenhouse boards (phantom
  "Unlabelled field" inputs behind react-select, preferred name, country questions, yes/no questions no longer read as
  profile facts, upload groups named by their group label, uploads that swap the input for the file name), saves
  Location/Country/Preferred name/Portfolio/Years in `custom_answers_json` under reserved `__profile_*` keys
  (`shared/profileExtras.ts`, no schema change), and clears the previous account's local data when a different account
  signs in on the same computer so onboarding shows (`services/local-owner.ts`, local migration 8 `local_meta`);
  1.0.10 opens apply in the user's real browser; 1.0.9
  fixed the blank window of 1.0.7/1.0.8 via the sandbox fallback; 1.0.8 added hidden-job and follow-up account sync).
  Bump `apps/desktop/package.json` `version` for the next one.
- Apply browser (`packages/automation/src/user-browser.ts`, v1.0.10): apply opens the user's installed Chrome (else
  Edge, else Brave; a default of Chrome/Brave wins, Edge as the Windows default does not beat installed Chrome) via
  Playwright `launchPersistentContext` with `executablePath`, the sandbox on and Playwright's test flags removed
  (extensions, sync, Safe Browsing and the password manager work; no automation banner; `navigator.webdriver` false).
  Chrome 136+ refuses automation of the user's main profile, so it uses its own profile `%APPDATA%\Nomadic\browser_session`
  (`browser_session_edge`/`_brave` for others), kept between runs. Settings → Portal sign-ins opens pages in that same
  window (IPC `open-in-apply-browser` → `AutoApplyEngine.openInBrowser`), so sign-ins carry into applications. One
  session per app run; closing the window clears it and the next apply relaunches. Nothing is downloaded (Chrome for
  Testing / Playwright Chromium are no longer used for apply). (`components/DependenciesView.tsx` was removed 7 Oct 2026.)
  App icon (`apps/desktop/assets/icon.ico`, `logo-icon.png`, `logo.png`) is the site mark from `apps/web/public/logo-icon.svg`.
- Google sign-in: client id/secret are baked into the build from `apps/desktop/.env`; the app opens Google with PKCE
  and a loopback listener on `http://127.0.0.1:42813/callback`; Google accepts the client. If users see "Access
  blocked", the OAuth consent screen is still in Testing (owner action 4 in status-and-roadmap.md). Errors from the callback are shown on the
  sign-in screen as "Google sign-in did not finish: …".
- Apply review: answers the user types are remembered in local SQLite `cached_form_answers` (fingerprint `q_<16 hex>`
  and label keys; `services/form-answers.ts`; matched in `packages/form-engine/src/answerer.ts` `lookupUserAnswer`).
  Messages such as "* Please try again." in the review list come from the portal's own page, not from Nomadic.
- **Learn v2: built** (4 Oct 2026, branch `claude/learn-v2-handoff-046pu4`, version 1.0.14, not packaged: the
  build ran in a Linux container). Plan `docs/plans/LEARN_V2_PLAN.md`; what was built and what is left:
  `docs/plans/LEARN_V2_HANDOFF.md` ("Status"). Engine `packages/learning/src/v2`; main `services/learn-v2.ts`,
  `services/github-check.ts`, local migration 9 (`learn_state`, widened `learning_events`); renderer
  `features/learn/` (LearnView router, IntakeFields, ReviewScreen + AdjustPanel, Today, Week, Roadmap, Topic,
  Progress, `learnModel.ts`, `quizLogic.ts`, `catalog.ts`) and `features/projects/`. v1 PathScreen, GoalSetup,
  GoalFields, LessonScreen and learnLogic are deleted; the v1 goal RPCs (007/012) are unused but still deployed.
  Go-live steps: owner action 0 in status-and-roadmap.md.
- **v1.2.0 Learn path + Projects** (5 Oct 2026, built on `claude/relaxed-bell-eendal` and merged into `main`;
  packaged on the laptop 5 Oct 2026 as `Nomadic-v1.2.0-portable.exe`, smoke-tested over CDP): intake is one question per page (`features/learn/IntakeWizard.tsx`, `intakeSteps.ts`; onboarding's
  roadmap step uses the same pages via `IntakePage`); Learn tabs are Path / Today / Progress (`PathScreen.tsx` from
  engine `buildPath`, `DayScreen.tsx`, `DayTaskList.tsx` with the per-part "What to learn" list via `partSlice`);
  Week and Roadmap-tree screens and `IntakeFields` were deleted; the Topic page shows no resources. Review shows the
  plan week by week. Projects page = sidebar tab `learner-projects` (`features/projects/ProjectsView.tsx`,
  `ProjectLibrary.tsx`, `projectsLogic.ts`); main `services/learn-v2.ts` `projectFor` resolves generated ids for
  saves and repo checks. Generated kinds live in `packages/learning/src/v2/gen/kinds/` (frontend, backend, fullstack,
  mobile, cli, devops, data, ml), listed in `gen/index.ts`; `test/v2-gen.test.ts` builds every project in strict
  mode. AI help per stage: renderer `features/projects/projectHelp.ts` + `ProjectHelpPanel.tsx`, IPC
  `learn-project-help`, main `askProjectHelp` → ai-proxy `project_help`, plan limit `aiProjectHelpPerDay`.
- **v1.2.1 UI declutter** (6 Oct 2026, on `main`, not packaged yet): one sidebar (`components/Sidebar.tsx`: `getNavSections(workspaceMode)`
  = Learn + Jobs groups, `getFooterItems(isAdmin)` = Settings, Help, Admin; plan + Upgrade link in the footer), no Learn/Seek
  switch and no Upgrade button in the top bar (search field on the left, account menu with "Activity log" on the right);
  `PageHeader` and `FilterBar` in `@nomadic/ui` (`components/PageHeader.tsx`) are the page title and the one-row filter bar
  (selects keep their content width): use them on new screens. Job board: no stat cards, tabs All/Jobs/Internships/Best
  matches/Saved/Hidden, simpler cards (source moved to the drawer). Projects: no hero banner, empty type chips hidden.
  Practice: weak-topics column only when there are weak topics. Learn path: today card first, one combined progress card.
- **v1.3.0 Home + modern shell** (6 Oct 2026, on `main`, not packaged yet): **Home** (`features/home/`: `HomeView`,
  `homeLogic.ts` setup checklist by workspace mode, `useLearnSummary.ts` read-only Learn summary) is the landing page after
  sign-in/onboarding and the fallback route; "Get set up" checklist (profile, roadmap, resume, common answers, first
  application; hide stored by `prefs.setHomeChecklistHidden`), today's learning, applications + due follow-ups, best
  matches. No top bar any more (`components/TopBar.tsx` deleted): the sidebar holds logo + collapse, search (Ctrl+K), Home,
  the groups, Settings/Help/Admin and the account menu at the bottom (`UserMenu variant="sidebar"|"compact"`, opens
  upwards, has Activity log and Upgrade plan). Deep links: `handleNavigate(tab, intent)` sets store `tabIntent`
  (`LearnView initialTab`, `ProfileView initialSection`). Keyboard: G then H/L/P/R/J/A/W/S jumps to a page, `[` toggles
  the sidebar (`components/shell/shortcuts.ts`, ignored while typing or with a dialog open); the command palette groups
  results, shows shortcuts and has theme/sidebar/upgrade/sign-out actions. Global focus outline uses the `--nm-focus` token.
- **v1.4.0 Apple design language** (6 Oct 2026, on `main`; built unsigned by Actions run 37414936151, artifact
  `Nomadic-1.4.0-windows-unsigned` with `Nomadic.Setup.1.4.0.exe` and portable `Nomadic.1.4.0.exe`, kept until 20 Oct 2026): new palette in `packages/ui/src/tokens.ts`
  - `styles.css` (kept in sync by `tokens.test.ts`, contrast AA checked), Apple type ramp (15/22/26/34 px, `font-bold`
    for large titles), preset `borderRadius` 6/8/12/16/20, Inter variable with optical sizes (`@fontsource-variable/inter`,
    imported in `packages/app-ui/src/index.css`, served from the app so CSP `font-src 'self'` covers it), macOS source-list sidebar
    (accent glyphs, grey selection, no indicator bar), Apple segmented control and capsule filter tabs, floating inset
    drawers, coloured icon tiles in Settings, soft focus halo, theme follows the system by default. The website keeps
    its own Archivo/4px brand styles (it does not use the preset).
- **Android apply with review** (6 Oct 2026, branch `claude/android-auto-apply`): the Android app will be Capacitor
  (reuses the React renderer); its apply path is built and tested ahead of the app shell (`apps/android` does not exist
  yet). Design, API and limits: `docs/guides/ANDROID_APPLY.md`. Checks: `npm run bench:forms -- --engine=agent` (196/196, Pixel 7,
  CSP without unsafe-eval, no Playwright input), `agent.test.ts`, and `.github/workflows/android-apply.yml` (emulator API
  34/35 fills all 22 fixtures through ApplyBrowserController: 196/196 on Android 14 and 15, 6 Oct 2026). Android code cannot be compiled in assistant containers
  (dl.google.com is blocked): rely on that workflow. Open product decisions for Android: one-device rule
  (`register_device_session` deactivates other devices), Play Billing vs user choice billing for Pro/Max.
- **Android app** (7 Oct 2026, on `main`, `apps/android`, v0.1.0): see docs/guides/MOBILE_APP.md. Saved jobs sync both ways
  (pull on Job board open/focus/Saved tab, throttled 2 min; local migration 11 `saved_jobs.synced_at`). Owner: paste
  032 (applied 7 Oct 2026), then install the CI debug APK.
  On the phone the first tab is **News** (`features/news/`, IPC `get-news`, main `services/news.ts`: company hiring
  snapshots + job-board bursts + hackathons, all sourced) and the old Home dashboard is "Dashboard" under More (tab
  `dashboard`); on the desktop Home stays the dashboard (owner's choice) and News is a secondary page at the end of the Jobs group
  (tab `news`, same `NewsView`; hidden on the phone via `MOBILE_HIDDEN_TABS`). The phone has its own onboarding
  (`MobileOnboarding.tsx`: welcome → about → goal → roadmap), a Tracker button on Jobs, bottom-sheet drawers and
  touch-size controls (mobile Tailwind `ctl-*` = 40/44/48 px). Desktop changes stay out unless the owner asks.
- **Company logos** (7 Oct 2026, desktop + Android, shared renderer): `features/feed/CompanyLogo.tsx` (white plate over the
  monogram; monogram stays when there is no logo, a <32 px placeholder or an error; failed domains are not retried in the
  session) and `features/feed/companyLogoDomain.ts` (domain = curated name → domain list covering every feed company, parity-tested
  against `packages/scrapers/src/feed/companies.ts`, else the base domain of the posting URL unless it is a job board/ATS/form;
  never guessed). Images come from Google's favicon service (`www.google.com/s2/favicons`, no referrer), disclosed in the
  Privacy Policy (LEGAL_VERSION 2026-10-07). Used on job cards and drawer, Home, News, tracker (board, list, drawer,
  follow-ups) and the apply review. Add new hirers to `KNOWN_DOMAINS` there.
- **Desktop scraper folder** (7 Oct 2026, merged into `main`): one folder
  `Desktop\Nomadic Content\Scraper` with every scraper bundled (Node 22 only), `Setup.cmd`, `Start/Stop auto scraping.cmd`
  (scheduled task "Nomadic scrapers": every 30 min + at sign-in, current user, hidden via `bin\run-scheduled.vbs`), `Run ... now.cmd`,
  `Test all sources (dry run).cmd`, `Check status.cmd`; per-scraper intervals in `settings.ini` (news 3 h, jobs 6 h, hackathons
  and companies 12 h, contacts 24 h, discover weekly), state/lock/backoff in `packages/scrapers/src/auto/`, reports per scraper,
  monthly logs. New sources: careers sites + Unstop + Adzuna + discovered ATS boards on the job board, wider Internshala crawl
  (45 listings × 5 pages), 1,000 new jobs per run, 30-day job age; hiring news (`news_items`, News tab "Company news" +
  hiring plans under Hiring, `services/news.ts` `updatesFromArticles`); Hack2skill, MLH and Codeforces contests (badge
  "Contest"). Owner's ask behind it: "top 1000 companies' latest updates (e.g. Google hiring Sept–Dec for these roles)":
  covered by news articles (any company; ~430 named companies get a company tag) plus snapshots for every company with a
  readable or discovered board; there is no single source for hiring windows of 1,000 companies. Live checks: owner action 000.
- **First-run tour** (6 Oct 2026, merged 7 Oct, desktop only, not packaged): after sign-in/onboarding a
  spotlight walkthrough (`features/tour/ProductTour.tsx`, steps by workspace mode in `tourLogic.ts`) points at sidebar
  items marked `data-tour="<tab id>"` (plus `search`). Shown once per account on this computer (`prefs.getTourSeen(email)`);
  What's New waits until it closes. Replay: Help → "Take the tour", or "Take the tour" in the command palette.
- Next most useful work: owner action 000 (scraper folder) and 0 (Learn v2 go-live), then the owner actions in status-and-roadmap.md (consent screen, Resend domain, key rotation),
  then a live end-to-end pass (Google sign-in, reviewed submit, AI feedback), then the code follow-ups there.
- **App split** (7 Oct 2026): `apps/desktop` (Windows), `apps/mac` (new), `apps/android` (was `apps/mobile`) on top of
  `packages/app-core` (Electron main process, IPC contract) and `packages/app-ui` (React screens). Windows-only startup
  (GPU workarounds, sandbox fallback, NSIS/portable) moved into `apps/desktop`; the Mac app has its own entry (sandbox +
  GPU on, macOS menu, keeps running when the last window closes) and DMG packaging. CI builds all three apps on every push.
  Shared build helpers: `packages/app-core/tooling/electron-main.mjs`, `packages/app-ui/tooling/` (first named `build/`,
  which the root `.gitignore` ignores; CI was red on `main` for one push until they were renamed).
  Dead code removed: `ai-pilot-engine`, `semantic-dom-extractor`, `form-command-interpreter`, `question-classifier`,
  `standalone-tester`, `ai-url-auditor`, `test-conn`, `DependenciesView`, the web's unused `src/supabase.ts`; `animejs` dropped.

- 2026-10-08: Website legal owner set to Sajal Kumar Mishra (operating as Nomadic) with contact email/phone in `packages/config/src/legal.ts` (footer, legal pages, terms/refunds) for payment-gateway approval; LEGAL_VERSION bumped to 2026-10-08. Business address still missing.
- 2026-10-08: Removed unowned support@/grievance@nomadic.app everywhere (website, legal text, in-app support, JSON-LD); all point to the owner email until a domain mailbox exists. JSON-LD org name no longer "Nomadic Technologies".
- 2026-10-08: Added website /contact page (operator, email, phone from config), footer link, prerender + sitemap entry.
- 2026-10-08: Zero-cost Mac distribution (no Apple Developer Program): `npm run release:mac` (`apps/mac/scripts/release-mac.mjs` + `validate-mac.mjs` + `mac-release-lib.mjs`) builds ad-hoc signed arm64 + x64 DMGs (a universal build validated but its app hung at start-up on both chips, so it is not shipped) (`Nomadic-<ver>-mac-<arch>.dmg`, ULFO, Applications link) and validates them with macOS tools; the afterPack ad-hoc hook skips the per-arch temp apps of a universal build. `release-mac.yml` builds, smoke-tests arm64 on Apple Silicon and x64 on Intel (both reach the sign-in screen) and optionally publishes to the public `snipy09/nomadic-releases`. Website: `MAC_DOWNLOAD` in `packages/config/src/downloads.ts` (null = coming soon), Download page Mac section (`components/MacDownload.tsx`, chip detection `mac-download.ts`), `/downloads/*` redirect in `apps/web/vercel.json`. Docs: `MAC_RELEASE.md`, `MAC_INSTALL.md`.
- **In-app review** (8 Oct 2026, migration 034, not applied yet): about 20 seconds after the app opens, an account that is at
  least 7 days old and has not reviewed yet is asked for a two-step review (0-10 recommend, best / most frustrating
  thing, then the 10 System Usability Scale statements). "Not now" or closing asks again after 3 days on that device
  (`prefs.getReviewSnoozedUntil`). Server: `app_reviews` (one row per user, cascade on delete) via `app_review_status`
  and `app_review_submit`; IPC `app-review-status` / `app-review-submit` (`main/ipc/review.ts`,
  `main/services/app-review.ts`, registered on desktop, Mac and Android); UI `features/review/` (ReviewDialog,
  reviewLogic, useReviewPrompt), mounted in `App.tsx`. Results: SQL on `app_reviews` (SUS score = sum of odd (a-1)
  and even (5-a) answers, times 2.5).
- 2026-10-18: UPI payments live: 035 and 036 (UPI ID check fix) applied, UPI ID set in `upi_settings`. Public downloads on the website: `/download` has Windows (zip of the unpacked app, `Nomadic-<ver>-windows-x64.zip`, SmartScreen "More info → Run anyway" steps), Mac (one-line installer `curl -fsSL https://nomadicai.vercel.app/install/mac.sh | bash` from `apps/web/public/install/mac.sh`, which picks the chip, checks the SHA-256 and installs into Applications without Gatekeeper prompts; plus the DMGs) and an Android guide (APK not built yet: `ANDROID_DOWNLOAD.version` null). `/downloads/*` redirects (both vercel.json files, tested in `apps/web/src/__tests__/downloads.test.ts`) point at release assets in the public `snipy09/nomadic-releases` (tags `win-v<ver>`, `mac-v<ver>`, `android-v<ver>`); the owner uploads them with `gh release create`. Site CTAs use `components/DownloadCta.tsx`. Desktop version 1.5.0. `.gitattributes` keeps `*.sh` LF.
- 2026-10-18: Android 1.5.0 release APK built on the owner's laptop (Android SDK in `%LOCALAPPDATA%\Android\Sdk`, JDK 21): signed with a new release key kept in `Desktop\Nomadic Content\Android signing` (env `NOMADIC_ANDROID_KEYSTORE` / `NOMADIC_ANDROID_STORE_PASSWORD`; future updates must use the same key). `build.gradle` reads `versionName` from `apps/android/package.json` and defaults `versionCode` to major*10000+minor*100+patch (10500). The site's Android copy (download page, FAQ, SEO) follows `ANDROID_DOWNLOAD.version`, set to 1.5.0 after the owner uploaded `android-v1.5.0` (checksum matched the build); site redeployed. Windows and Mac releases still to upload.
- 2026-10-18: Google OAuth consent screen branding filled in and the app published to production (any Google account can sign in; unverified-app notice remains until verification on an owned domain).
- 2026-10-18: Google sign-in on Android (version 1.5.1): native Credential Manager plugin (`GoogleSignInPlugin.java`, `apps/android/src/host/google.ts`) sends the ID token to the `google-sign-in` Edge Function, which now accepts a comma list of client ids from Vault (`verify.ts` audience array, deployed as version 2). The button shows only when the build has `GOOGLE_ANDROID_WEB_CLIENT_ID`. Back button closes dialogs first (d37abce).
- 2026-10-18: Scraper sources fixed after the first laptop dry run (19 FAILED): Eightfold pcsx API (Microsoft, Qualcomm) and 429 handling, Ashby board-page fallback, Hack2skill API, news and Jobspresso feed URLs, closed-phrase check ignores scripts, Lever 60 s timeout; companies without a polite public listing set to `careers: null` with the reason (Google, Walmart, ServiceNow, Freshworks, Postman, PhonePe, JPMorgan). Full dry run passes; details in scrapers.md (Live status). Folder reinstalled in `Desktop\Nomadic Content\Scraper`.
- 2026-10-18: Branch cleanup: `claude/vigilant-dirac-57vsfi` (OAuth consent screen docs) merged; every other branch deleted locally and on GitHub. Unmerged `claude/sweet-allen-rptho0` (repo tidy into `deploy/` and `packages/scrapers/`) and `gh-pages` kept as tags `archive/*`. README brought up to date (migrations, versions, downloads). `node-path.txt` gitignored.
- 2026-10-18: Scraper launchers started from the repo's source copy (`scripts/scraper-folder`, no bundle) crashed with MODULE_NOT_FOUND. `bin/need-bundle.cmd` (Check status, every Run/Test launcher) and guards in `bin/setup.ps1` / `bin/schedule.ps1` now build and install the real folder via `scripts/windows/install-scraper-folder.ps1` instead; the installer drops a "Nomadic scrapers" task that points at another copy.
- 2026-10-18: Scraper `Setup.cmd` failed with access denied on its own `.env` (locked by an earlier run's `icacls /grant:r %USERNAME%:(R,W)`). `bin/setup.ps1` now resets the file's permissions when it cannot read it and locks it to the current user's SID with full control.
- 2026-10-18: First publishing run failed everywhere with `Invalid API key`: the scraper folder `.env` held a service_role JWT for the old project `jympejesevicwleptfzq`. `scrape auto` now stops at once when a JWT key's `ref` differs from `SUPABASE_URL` (`keyProjectMismatch` in `cli.ts`), and `bin/setup.ps1` asks Supabase whether the saved or pasted key works and asks for a new one when it is rejected. Owner: run Setup.cmd and paste the `nomadic` service key.
- 2026-10-18: Scraper report review fixes: hiring-news filter drops government/police/exam recruitment, executive moves and deal stories; company tags no longer come from common words ("Festive") or from a summary naming several companies or under a college headline; stale feeds ie-jobs and moneycontrol removed and stale feeds flagged. `auto` counts a fresh `boards.json` as discovery and `--force all` skips a discovery that is not due (it ran twice in 30 min). Discovery and careers sites ask a robots-blocked platform (SmartRecruiters) once per run. Palantir dropped. Internshala 1 s apart and stops paging on mostly-seen pages. Defaults: `max_new_per_run` 5000 (backlog 2,800), `careers_pages` 25, with per-company expiry for careers sites read in full; the installer raises the two old defaults in an existing settings.ini. MTS titles and amazon.jobs `university_job` fix entry-level counts. HackerEarth shape change now FAILS loudly.
- 2026-10-19: website download page redesigned (`apps/web/src/pages/Download.tsx`): three platform cards in the hero (version, requirement, download, SHA-256, "Install steps"), the visitor's device marked "Your device" (`apps/web/src/platform.ts`, tests in `__tests__/platform.test.ts`), install steps in one tabbed guide (`#windows` / `#mac` / `#android` open that tab), Mac Terminal command as a copyable terminal block, help band at the end. `MacDownload.tsx` is now the light in-card chip picker; `MacInstallSteps` moved into the page. Step text unchanged.
- 2026-10-19: Windows website zip now holds only `Nomadic.exe` (the portable build), not the unpacked app folder. New `scripts/windows/make-release.ps1` (called by `build-nomadic.ps1`) writes the zip + SHA256SUMS and fails if the zip has anything else; `/download` steps say double-click `Nomadic.exe`.
- 18 Oct 2026: first-month coupons on UPI payments (migration 037, `packages/supabase/migrations/037_billing_coupons.sql`, `baseline/apply_037.sql`, `scripts/rehearse-037.sql`). Upgrade dialog has "Add a coupon code"; a code always takes the UPI route (`UpgradeDialog.tsx`, `UpiPayPanel.tsx`, `upi-payments.ts`, IPC `upi-create-order` takes an optional coupon). Admin Payments shows "First-month coupon" orders. Renewal is the normal price (no auto-renewal; one coupon per account). Live coupon: ₹1 for the first month of Pro or Max, 100 redemptions; code known to the owner only.
- 2026-10-19: Exe-only Windows zip for 1.5.0 made by repacking the uploaded `win-v1.5.0` build (laptop build, app files byte-identical) with `electron-builder --win portable --prepackaged` (SHA-256 `f8120f64…01ac2`); release asset NOT replaced yet (sessions cannot edit releases). All GitHub Actions runs fail in ~2 s with no runner since 19 Oct 08:40 (account billing/spending limit).
- 2026-10-19: Windows one-line installer `apps/web/public/install/windows.ps1` (`irm https://nomadicai.vercel.app/install/windows.ps1 | iex`, path `WINDOWS_INSTALL_SCRIPT_PATH` in `packages/config/src/downloads.ts`): downloads the zip, checks SHA-256, installs `Nomadic.exe` to `%LOCALAPPDATA%\Programs\Nomadic`, adds Start menu + Desktop shortcuts, opens it. Files fetched by PowerShell carry no Mark-of-the-Web, so no SmartScreen box. Keep it ASCII and bump `$Version` with `WINDOWS_DOWNLOAD.version` (test in `downloads.test.ts`). `/install/*` is served as `text/plain` (both vercel.json files). `/download` Windows tab leads with the command, zip steps second.
- 2026-10-19: Website zip and one-liner now use the NSIS installer, not the portable exe: `make-release.ps1` zips only `Nomadic.Setup.<ver>.exe` as `Nomadic Setup.exe`; `windows.ps1` downloads, checks SHA-256 and runs the installer wizard (shortcuts, uninstaller in Installed apps). `win-v1.5.0` zip replaced (SHA-256 `185a2094…6bb04`). Mac already installs from the DMG (`mac.sh`), unchanged.
- 2026-10-27: Migration 034 (in-app review) applied through the connector and verified. Site Android download set to 1.5.1 (`android-v1.5.1` was already uploaded; its `SHA256SUMS` asset is still missing). Mac version bumped to 1.5.0 so the next Release macOS build carries the UPI screen. GitHub Actions runners work again (nightly benchmarks green); `scrape.yml` scheduled runs now skip with a notice while `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY` are unset (a hand-started `run` still fails). `apps/web/src/pages/Services.tsx` pricing cards now render the config plans (it had hard-coded prices and "Autonomous auto-apply" claims that failed `site.test.ts`); its invented comparison table was removed. Database cleanup (`zz_unused`, `hr_contacts`, `billing_upi_create_order_035_retired`) still needs the owner's paste: the connector's DROP confirmation timed out.
- 2026-10-27: Android app workflow's emulator smoke test failed on a FATAL EXCEPTION from the emulator's Gmail app while Nomadic itself booted ("host ready"); `apps/android/scripts/emulator-smoke.sh` now fails only when the crashing process is `com.nomadic.career` and warns for other apps. First runs after the outage: CI and Build macOS green; Release macOS built and smoke-tested 1.5.0 DMGs, publish skipped for the missing `MAC_RELEASES_TOKEN`.
- 28 Oct 2026: `scripts\windows\Test APK on PC.cmd` + `test-apk-on-pc.ps1` run an APK on the laptop: newest local build or the public release APK, AVD `NomadicTest` started (or created), `adb install -r`, app opened. Not run on Windows yet (no PowerShell in the cloud container); the public 1.5.1 APK URL answers 200.
- 28 Oct 2026: Roadmap intake is role-aware: `roleStreams`/`levelStreams`/`intakeStreamLabel` in
  `features/learn/intakeSteps.ts` hide every stream with a zero share in `ROLE_SHARES` (Product Manager and Design are never
  asked about DSA or Core CS on Level, Focus or Review; "Development" reads "Product skills"/"Design skills"). Every lesson
  (topic page and the "What to learn" panel on Today/Day) has "Learn from YouTube" (search URL) and "Learn from ChatGPT"
  (`chatgpt.com/?q=` with a prompt built only from the lesson's catalogue text and the intake, max 1,500 characters, also
  copied to the clipboard because the ChatGPT app can drop it): `features/learn/learnLinks.ts`, `LessonLinks.tsx`, via the
  existing `openExternalUrl` on all three apps. Job cards, the job drawer, Home's job list and news cards show the calendar
  date with the relative age (`postedLabel` → "28 Oct (3d ago)", year when not this year, India time). Android bottom nav
  drops the Tracker tab (opened from Jobs). Merged `claude/optimistic-babbage-rcqidq` (APK test script) and
  `claude/practical-albattani-9ftnap` (coupon option above plans, silent Windows one-liner). Apps bumped to 1.6.0; site
  FAQ mentions the lesson buttons; download versions unchanged until the 1.6.0 files are uploaded.
- 28 Oct 2026: Android bottom nav is News, Learn, Jobs, Dashboard, More (`MOBILE_TABS` in
  `components/shell/MobileShell.tsx`); Dashboard left the More page, which now opens with a profile card (initials, name,
  "Profile, preferences and resumes") that opens Profile. Test: `__tests__/mobileShell.test.tsx`.

## 28 October 2026: payment gateway (PayU) website review fixes

- `/services` rewritten (was off-brand, not prerendered, and contradicted the legal pages: 7-day refund, auto-renew). Now lists the service, plans from config, and the exact use of the payment gateway.
- New pages `/about` and `/shipping`; Refund and Cancellation policy now states durations (30-day plan, errors reported in 7 days, refunded in 5 to 7 working days to the original payment method). Terms say "This website is operated by …, trading as Nomadic". `LEGAL_VERSION` bumped.
- `REGISTERED_ADDRESS` in `packages/config/src/legal.ts` is empty until the owner adds the GST address; it then appears on Contact, footer and every policy page.
- 30 Oct 2026, **onboarding before the tour + Outreach "coming soon" reachable** (desktop and Mac; shared code):
  sign-out now clears the renderer's profile and sign-in resets it before loading, so a new account always gets
  onboarding first. The tour starts on its own only once onboarding is finished (`shouldAutoStartTour` in
  `features/tour/tourLogic.ts`). Clicking "Outreach · Soon" used to bounce to Home: the disabled-tab fallback in
  `App.tsx` now uses `isTabReachable` (`features.ts`, `COMING_SOON_TABS`), so `OutreachComingSoon` shows while the
  `outreach` flag is off. Android still has no Outreach. Tests: `tour.test.tsx`, `outreach.test.tsx`.
- 30 Oct 2026: **Learn UX redesign, phase 1 (structure and way of learning)** on branch
  `claude/learning-module-ux-csww0s`; plan, measurements and research in `docs/plans/LEARN_UX_PLAN.md`. Learn has two
  tabs, Today and Plan, plus a focus-mode lesson player. Removed: the winding path, the day page, the Topic page and
  the Progress tab (`PathScreen`, `DayScreen`, `DayTaskList`, `TopicScreen`, `ProgressScreen`). New: `sessionModel.ts`,
  `LessonPlayer.tsx`, `LessonReference.tsx` (also used by Projects for linked topics), `lessonParts.tsx`,
  `PlanScreen.tsx`, `ReviewSession.tsx`; `TodayScreen.tsx`, `LearnView.tsx`, `ReviewScreen.tsx` ("Your plan is ready"
  with the first week; details under "See everything"), `IntakeWizard.tsx` (six walked pages; optional pages open from
  the summary, a change from the summary returns to it) rewritten. Engine (`packages/learning/src/v2`): `orderModules`
  puts `lang.*` before every other DSA module (language basics used to land on day 7 after problems from day 1);
  `rollForward` / `unfinishedBefore` and `pullNextDay` in `scheduler.ts`; `planStreak` in `progressV2.ts` (rest and
  unused reserve days no longer break the streak). One way to mark a problem solved: `solvedEvent` writes `task_done`
  with quality (the old Topic page "Solved" wrote `problem_attempted`, which ticked nothing). Lesson resume position:
  `prefs.getLessonScreen` / `setLessonScreen`. No stored format, IPC, migration or ai-proxy change. Tests:
  `learnView.test.tsx` (rewritten), `sessionModel.test.ts`, `packages/learning/test/v2-flow.test.ts`. Not done (by
  design): a study-time-of-day field (would change the stored intake) and AI "explain this point". Phase 2 (owner):
  the content itself, which modules to include, sample data for AI roadmaps; the default 12-week full-stack plan has
  about 93 h of time for about 403 h of catalogue, so the intake and review warn and much is left out.
- **31 Oct 2026: Learn v3, a roadmap for any role** (plan `docs/plans/LEARN_V3_PLAN.md`; replaces the Today/Plan/
  lesson-player phase 1 of 30 Oct, whose screens were removed the same day). The student types any role (suggestion
  chips across fields only fill the box), a level and an optional note; ai-proxy `roadmap_plan` with `format: 'tree'`
  returns subjects → modules → topics (each with a YouTube search phrase and a "covers" line) and 5 projects;
  `normaliseRoleRoadmap` cleans it (`packages/learning/src/v3/roleRoadmap.ts`), `catalogRoleRoadmap`
  (`v3/catalogRoadmap.ts`) is the fallback for the 8 built-in role families. Every topic has its own YouTube, ChatGPT
  (`learnLinks.ts` `topicPrompt`, one topic per prompt; the old button covered 6–8 points at once) and Done. The last tab,
  Projects, holds the 5 projects with a readiness bar; one becomes a fully assisted capstone (`format: 'capstone'`:
  milestones → steps with "Done when", YouTube, ChatGPT, Ask Nomadic AI via role-aware `project_help`). No quizzes,
  calendar or streak in Learn. Main: `services/learn-role.ts`, IPC `learn-role-roadmap-generate`,
  `learn-role-roadmap-save`, `learn-capstone-generate`, `learn-capstone-help` (118 channels); `learning-get-state`
  returns `roleRoadmap`; pulled `roadmap` documents are accepted in either format. Stored in the existing `roadmap`
  document (version 3), progress as `task_done` events (`topic:…`, `capstone:…`): no migration. Renderer:
  `LearnView.tsx`, `RoleSetup.tsx` (+ `roleSetupLogic.ts`), `RoadmapView.tsx`, `ProjectsPanel.tsx`, `LearnButtons.tsx`;
  removed: Today/Plan/lesson player/review/intake wizard/quiz form/heatmap/learnModel/quizLogic and the project library
  UI (`ProjectBuild`, `ProjectLibrary`, `ProjectHelpPanel`, `projectHelp`, `projectsLogic`, `CodeBlock`). Projects
  page: "Curated projects are coming" plus a link to the capstone. Onboarding (desktop and phone): role chips across
  fields, the roadmap step is the same role fields and builds the v3 roadmap. Home: next topic with its buttons. Plan
  copy (`plans.ts`) and the website (sample "Quant trader" roadmap, FAQ, Services, About, SEO) describe Learn v3. ai-proxy
  version 5 deployed. Apps 1.7.0. Tests: `v3-role.test.ts`, `ai-proxy-v3.test.ts`, `learn-role.test.ts`,
  `learnView.test.tsx`, `learnLinks.test.ts`, onboarding and Home tests. Checked in the browser preview at 1280 px
  and about 420 px (no overflow, no errors); the AI formats are untested live until a signed-in run.
- 2026-10-31: Learn v3 merged into `main` (`da9f787`, fast-forward). ai-proxy version 5 deployed through the Supabase
  connector; the live files match the repo byte for byte (handler.ts differs only by a trailing newline). The website
  redeployed on Vercel (projects `web` and `nomadic-app`, production READY at `da9f787`). Every GitHub Actions run on
  that commit (CI, Android app, Build macOS, Build Windows, Release macOS) failed in seconds with no runner, a rerun
  too (account billing/spending limit), so no 1.7.0 installers exist yet. Checked in the session instead: typecheck,
  lint, `build:desktop`, `build:mac`, `build:android` and 2,080 tests in 156 files pass on `main`.

## 30 October 2026: Android 1.6.0 on the site

- `ANDROID_DOWNLOAD.version` set to 1.6.0 (release `android-v1.6.0` verified: APK serves 200). Windows stays 1.5.0 and Mac 1.4.0 until their 1.6.0 releases exist. Checksum files still 404 for Android (owner upload pending).
- 2026-10-30: Audience widened from "engineering students" to every job seeker in India (engineers, managers, product/project managers, analysts, designers; freshers to experienced). Updated CLAUDE.md, README, package.json description, `context/` (README, product.md "Audience" section with honest gaps, roadmap follow-ups), `docs/DECISIONS.md` (#5, #10), website copy/SEO (`apps/web`), `ai-proxy` prompts and the ChatGPT lesson prompt. Content and scraper coverage for non-engineering roles is still follow-up work.

## 31 October 2026: Windows and Android 1.7.0 on the site

- Built on the laptop (Actions blocked): win-v1.7.0 and ndroid-v1.7.0 in nomadic-releases with checksum files; downloads.ts Windows/Android and windows.ps1 set to 1.7.0. The 1.6.0 APK turned out debug-signed (CN=Android Debug); 1.7.0 uses the release key (same as 1.5.1). Mac stays 1.6.0 until a Mac build exists.
- ai-proxy v6: every AI call failed with "not available right now" because Gemini answered 404 (`model_not_found`) for `gemini-2.5-flash` (Google now serves 2.5 only to keys that used it before). Default model is now `gemini-3.8-flash` with `thinkingLevel: 'low'`; deployed via the Supabase connector. If it fails too, set the `AI_MODEL` function secret (e.g. `gemini-3.5-flash-lite`) without a code change.

## 2 November 2026: ai-proxy v7, model fallback

- Learn roadmap showed "Nomadic AI could not produce a usable answer": the function logs showed Gemini answering HTTP 503 (overloaded) for `gemini-3.8-flash` on both attempts, 3 s apart. No code bug; the proxy simply had one model.
- ai-proxy v7 (deployed via the Supabase connector): on a fast 503/429/404 the provider moves straight to `gemini-3.6-flash`, then `gemini-flash-lite-latest` (separate capacity), within the same attempt's time budget; no fallback on key errors, bad replies or timeouts. Retry delay after 503/429 is 2 s. The served model is logged and returned as `model`. Override the list with the `AI_FALLBACK_MODELS` function secret (comma list, or `none`).
- ai-proxy v8, same day: the next try failed differently. `gemini-3.8-flash` timed out at 65 s on both attempts, and v7 retried the same slow model. Now a primary timeout makes the handler's retry skip the primary and go to the fallbacks, lite first. Worst case is about 65 s + 2 s + 65 s, under the app's 150 s wait.

## 25 December 2026: Linux AppImage (test build)

- New `apps/linux` (Electron, `id: 'linux'`, `VITE_PLATFORM=linux` → the desktop UI): File/Edit/View/Help menu,
  sandbox kept where user namespaces are allowed and dropped where the kernel restricts them (Ubuntu 24.04
  AppArmor, Debian `unprivileged_userns_clone=0`) or `NOMADIC_DISABLE_SANDBOX=true`; `NOMADIC_DISABLE_GPU=true`.
  `npm run package:linux` → `Nomadic-<ver>-linux-x86_64.AppImage` (unsigned, no publish feed: updates off like Mac).
  Shared changes: `DesktopPlatformId` gains `'linux'` (`packages/app-core/src/main/app.ts`), updates-runtime skips
  Linux (`packages/app-core/src/main/services/updates-runtime.ts`), renderer-config JSDoc + `platform.ts` comment,
  `vitest.config.ts` project `linux`, `ci.yml` matrix `[desktop, mac, linux, android]`.

## 25 December 2026: branches merged to main, Linux app in the docs

- Merged `mini-code/open-beta-revamp` (Beta Signal dark mono + `/beta`), `mini-code/linux-app` and
  `claude/optimistic-thompson-0vucgt` (ai-proxy fallback models and primary-timeout retry) into `main`; the
  `context/history.md` conflict was resolved by keeping both entries in date order. All four are merged into `main`;
  their remote branches still exist until deleted on GitHub (the workspace blocks deleting remote branches).
- Web dev server stays on `host: true` only (no `allowedHosts: true`). The vitest 4 run gets a local `basic` reporter
  (`vitest-basic-reporter.mjs`, aliased in `vitest.config.ts`) and the app-ui jsdom project loads
  `packages/app-ui/src/__tests__/setup.ts` (localStorage/sessionStorage from jsdom under Node 26).
- README now lists the Linux app (`apps/linux`, `npm run dev:linux`, `build:linux`, `package:linux`) and the 1.7.0
  release state. Auto-apply engine tests need a writable `APPDATA` (they create `~/AppData/Roaming/Nomadic`); in a
  read-only home set `APPDATA=$(mktemp -d)`.
