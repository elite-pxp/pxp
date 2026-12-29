# PXP Website Change Log

## 2026-12-30

### Open the December Week 5 session card

- Added one December 29 REMEMBER Week 5 card with the Entering His Rest Day 2: RECEIVE YouTube replay and the supplied Crossing Over study-note PDF. The new public note action opens the provided Drive link; the Superfan archive includes the same video and embedded note preview. Weeks 1–4 and the event calendar are unchanged.
- Visitor-facing locations: Home page → 365 Days of Transformation → December REMEMBER; Superfan Access → Study Notes → December.
- Files: `app-v2.js`, `index.html`, `study-note/study-notes.js`, `study-note/index.html`, `CHANGELOG.md`.
- Validation: JavaScript syntax, scoped diff, video/date/note pairing and cache-busting checks passed. GitHub Pages deployment pending.

## 2026-12-29

### Extend the events calendar through December 2027

- Added a month picker and previous/next calendar navigation for December 2026 through December 2027, opening to the current Atlanta month. Kept December 2026 entries and all three fast-day video popups intact.
- Added 22 verified 2027 dates: U.S. federal and Georgia state holidays, actual and observed weekend holidays, major Christian observances, and National Day of Prayer. The homepage card now rotates nearby events rather than cycling through a full year of distant dates. No unconfirmed ministry program or closure dates were added.
- Holiday sources: U.S. OPM federal holiday schedule, Georgia Governor’s 2027 state holiday memorandum, USCCB 2027 liturgical calendar, and National Day of Prayer Task Force 2027 announcement. Source links are visible in the 2027 calendar.
- Visitor-facing location: Home page → Events → View Calendar → choose month.
- Files: `index.html`, `app-v2.js`, `page-2.css`, `CHANGELOG.md`.
- Validation: all 13 month selections, date and weekday alignment, 22 events and empty months, current-month opening, auto-rotation, preserved video links and close behavior, JavaScript syntax and scoped diff checks passed. GitHub Pages deployment pending.

## 2026-12-29

### Simplify the rotating Events card

- Removed the previous, pause and next controls. The event text still rotates automatically, and clicking the preview or View Calendar opens the full calendar. Rotation pauses on hover or keyboard focus and respects reduced motion.
- Visitor-facing location: Home page → Events card. Existing dates and fast-day video popups are unchanged.
- Files: `index.html`, `app-v2.js`, `page-2.css`, `CHANGELOG.md`.
- Validation: JavaScript syntax, automatic rotation and calendar entry points, preserved video links, and scoped diff checks passed. GitHub Pages deployment pending.

## 2026-12-29

### Rotate event previews and add the three-day fast to the calendar

- The Events card rotates through the dated calendar entries one at a time, starting with the current or next Atlanta-date event. Previous, next and pause controls are included, and reduced-motion visitors start paused.
- Added December 28–30, 2026, for Entering His Rest (REST, RECEIVE, RESPOND). Each marked date and corresponding event-list row opens the matching YouTube player in a second dialog, with a return-to-calendar action and a direct YouTube link. Existing conference, university and holiday entries remain intact.
- Visitor-facing location: Home page → Events card → View Calendar → December 28, 29, or 30.
- Files: `index.html`, `app-v2.js`, `page-2.css`, `CHANGELOG.md`.
- Validation: JavaScript syntax, scoped diff, date-aware rotation, reduced-motion and pause controls, all six fast video triggers, matching video IDs and playback cleanup checks passed. GitHub Pages deployment pending.

## 2026-12-29

### Align the journal signup popup’s accessible title

- Updated the homepage popup heading and embedded form metadata to match the new Entering His Rest Journal banner.
- Visitor-facing location: Home page → automatic journal signup popup (accessible title).
- Files: `index.html`, `CHANGELOG.md`.
- Validation: confirmed updated form loaded on the live homepage; title and form-link consistency and scoped diff checks passed. GitHub Pages deployment pending.

## 2026-12-29

### Replace the Restore Series Journal signup popup form

- Updated the homepage signup popup to the supplied form and synchronized its inline iframe and form identifiers. The popup timing, design, and close controls are unchanged.
- Visitor-facing location: Home page → automatic Restore Series Journal signup popup.
- Files: `index.html`, `CHANGELOG.md`.
- Validation: iframe URL and identifiers, unchanged surrounding markup, and scoped diff checks passed. GitHub Pages deployment pending.

## 2026-12-29

### Add Christmas and New Year to the event calendar

- Marked Christmas Day (December 25, 2026) and New Year’s Day (January 1, 2027) on the calendar grid and event list, with a distinct holiday marker. January 1 is explicitly labeled in the next-month cell. Existing December events remain unchanged.
- Visitor-facing location: Home page → Events → View Calendar.
- Files: `index.html`, `page-2.css`, `CHANGELOG.md`.
- Validation: Calendar date, weekday, marker, event list, stylesheet version and scoped diff checks passed. GitHub Pages deployment pending.

## 2026-12-22

### Open the December Week 4 session card

- Added the December 22 REMEMBER Week 4 YouTube session and linked its supplied study notes in the homepage series and Superfan archive.
- Visitor-facing locations: Home page → 365 Days of Transformation → December REMEMBER; Superfan Access → Study Notes → December.
- Files: `app-v2.js`, `index.html`, `study-note/study-notes.js`, `study-note/index.html`, `CHANGELOG.md`.
- Validation: JavaScript syntax and diff checks passed. Deployment pending.

## 2026-12-15

### Automatically slide through the shop products

- Product cards now advance automatically without changing their image or card dimensions. Visitors can pause or resume, and sliding pauses during interaction, when the tab is hidden, or when reduced motion is preferred.
- Files: `page-3.js`, `shop/index.html`, `page-3.html`, `CHANGELOG.md`.


### Connect December 15 study notes

- Linked the REMEMBER Week 3 document on the homepage and in the Superfan study-notes library.
- The December 15 homepage Preview Study Notes button now opens its supplied document directly. Other public note entries continue to open the community.
- Refreshed both page script versions so visitors receive the update.


### Remove the old thumbnail during homepage loading

- The homepage hero waits for video selection before displaying its preview. It checks the monthly library for a newer dated video and uses the library if the channel snapshot fails.
- Files: `app-v2.js`, `index.html`, `CHANGELOG.md`.
- Deployment pending. Includes the unpublished December 11 carousel changes.

## 2026-12-11

### Show latest, live, and upcoming YouTube videos in the hero

- Updated the homepage hero to support separate slides for the newest upload, a live stream in progress, and the next scheduled live. The video snapshot updater now records these streams independently and retries temporary failures from YouTube’s public feed.
- Visitor-facing location: Home page → featured video carousel.
- Validation and deployment: `node --check` passed for both JavaScript files, and `git diff --check` passed. The scheduled updater currently receives HTTP 403 from the YouTube Data API and HTTP 503 from the public feed. Publishing this change will retry the feed and refresh the latest upload when it responds; active and scheduled live discovery still requires valid YouTube Data API access. Deployment status: pending.
- Files: `app-v2.js`, `index.html`, `scripts/refresh-latest-youtube.mjs`, `CHANGELOG.md`.

## 2026-12-08

### Rename the December series to REMEMBER

- Replaced the visitor-facing December “REVIEW” label with “REMEMBER” in the home-page card, session popup, and Superfan month view. Updated the popup heading and descriptions to fit the new series name.
- Visitor-facing location: Home page → December series card and popup; Superfan Access → Study Notes → December.
- Validation and deployment: JavaScript syntax, December labels and session content, cache-busting references, and diff checks passed. Commit `e8a0558` was pushed; GitHub Pages run `48078278146` succeeded. Live checks confirmed the main popup heading says “REMEMBER: What God Started, He Will Finish” and the Study Notes month tile says REMEMBER.
- Files: `index.html`, `app-v2.js`, `study-note/study-notes.js`, `study-note/index.html`, `CHANGELOG.md`.

## 2026-12-08

### Add the December 8 study-notes link

- Connected the supplied Drive note to the December 8 REMEMBER Week 2 video in the main REVIEW popup and Superfan Study Notes archive. The December 1 video and note remain available.
- Visitor-facing location: Home page → December REVIEW → December 8 Study Notes; Superfan Access → Study Notes → December.
- Validation and deployment: JavaScript syntax, matching video/date/note data, cache-busting references, and diff checks passed. Commit `8f06b33` was pushed; GitHub Pages run `48071476200` succeeded. The live REVIEW popup shows the December 8 study-note action, and the Superfan December archive shows two notes and previews the supplied Drive file.
- Files: `app-v2.js`, `index.html`, `study-note/study-notes.js`, `study-note/index.html`, `CHANGELOG.md`.

## 2026-12-08

### Add the new December video to Study Notes

- Added the December 8 REMEMBER Week 2 video to the December session list, preserving the December 1 video and study note. The new session’s study-note entry is left unset until its matching Drive link is supplied.
- Visitor-facing location: Superfan Access → Study Notes → December.
- Validation and deployment: JavaScript syntax, December video list, session date label, cache-busting reference, and diff checks passed. Commit `d77b2d7` was pushed; GitHub Pages run `48069968331` succeeded, and the live December Study Notes popup was verified with both videos. The new study-note link has not been supplied.
- Files: study-note/study-notes.js, study-note/index.html, CHANGELOG.md.

## 2026-12-08

### Add the December 8 REVIEW session card

- Added the supplied REMEMBER Week 2 live to the December series popup, matching the existing embedded-video card style and preserving the December 1 session.
- Visitor-facing location: Home page → 365 Days of Transformation → December REVIEW → session videos.
- Validation and deployment: JavaScript syntax, card data, cache-busting reference, and diff checks passed. Commit `ce8c190` was pushed; GitHub Pages run `48067042670` succeeded, and the live December popup was verified showing both embedded sessions. Study-note link for this session has not been supplied.
- Files: `app-v2.js`, `index.html`, `CHANGELOG.md`.

## 2026-12-08

### Keep the featured YouTube video fresh when the API key is runner-blocked

- Added a fallback to the channel’s public feed when GitHub Actions cannot use the YouTube API key, so a failed API request no longer leaves the home-page hero stuck on an older video. Feed errors preserve the last successful snapshot. Changes to the refresh script or workflow now trigger an immediate refresh; ordinary snapshot updates do not retrigger it.
- Visitor-facing location: Home page → featured video carousel and embedded player.
- Validation and deployment: mocked API-blocked/feed-success and dual-failure snapshot-preservation checks, JavaScript syntax, workflow YAML parsing, trigger-path review, and diff checks passed. Scheduled workflow run #17 updated the snapshot; push-triggered run #18 completed without a duplicate update. GitHub Pages run #426 succeeded, and the live home-page hero plus public JSON were verified with the new video. Latest code commit: `b119b3f`.
- Files: `.github/workflows/refresh-latest-youtube.yml`, `scripts/refresh-latest-youtube.mjs`, `CHANGELOG.md`.

## 2026-12-02

### Correct the December 1 study-notes file

- Replaced the outdated December 1 Drive file with the supplied file in both the public monthly-series entry and Superfan archive.
- Visitor-facing location: Home page → December REVIEW → December 1 Study Notes; Superfan Access → December → December 1 Study Notes.
- Validation and deployment: JavaScript syntax, link matching, cache-busting references, and diff checks passed; deployment will be initiated by the `main` push.
- Files: `app-v2.js`, `index.html`, `study-note/study-notes.js`, `study-note/index.html`, `CHANGELOG.md`.


## 2026-12-02

### Add the missing November month and a blank study-note preview

- Added November to the Study Notes Library month list and changed the reader to wait for a visitor to select a note. Empty months now show a clear message.
- Visitor-facing location: Home page → Resources Dashboard → Study Notes Library.
- Validation and deployment: JavaScript syntax, empty-state behavior wiring, cache-busting references, and diff checks passed; deployment will be initiated by the `main` push.
- Files: `app-v2.js`, `resources-dashboard-reader.js`, `page-2.css`, `index.html`, `CHANGELOG.md`.


This file is the human-readable history of user-requested website changes. Git remains the complete technical history. New entries are added at the top and use Asia/Manila dates.

## 2026-12-02

### Compact the featured carousel caption

- Reduced the height and padding of the bar beneath featured video and event slides.
- Visitor-facing location: Home page → featured video and event carousel.
- Validation and deployment: caption sizing, cache-busting reference, and diff checks passed; Pages deployment pending push to `main`.
- Files: `page-2.css`, `index.html`, `CHANGELOG.md`.

## 2026-12-02

### Add October 27 study notes

- Connected the supplied Drive study note to the October 27 “GOD IS RESPONDING! ARE YOU READY?” session in the monthly series and Superfan archive.
- Visitor-facing location: Home page → October RESPOND session popup; Superfan Access → October → October 27 study notes.
- Validation and deployment: JavaScript syntax, video-to-note matching, Drive link wiring, cache versions, and diff checks passed; Pages deployment pending push to `main`.
- Files: `app-v2.js`, `index.html`, `study-note/study-notes.js`, `study-note/index.html`, `CHANGELOG.md`.

## 2026-12-02

### Align monthly study-note actions

- Standardized session-card heading space and aligned the study-note preview buttons along each row, across all month popups.
- Visitor-facing location: Home page → 365 Days of Transformation → any monthly series popup.
- Validation and deployment: alignment rules, cache-busting reference, and diff checks passed; Pages deployment pending push to `main`.
- Files: `page-2.css`, `index.html`, `CHANGELOG.md`.

## 2026-12-02

### Add December 1 study notes

- Connected the supplied “Dec 1, 2026” PDF to the December 1 session in both the public monthly-series popup and Superfan Access, including the public “Preview Study Notes” action.
- Visitor-facing location: Home page → December REVIEW session → Preview Study Notes; Superfan Access → December → December 1 Study Notes.
- Validation and deployment: JavaScript syntax, public preview action, video-to-note matching, Drive URL wiring in both views, cache versions, and diff checks passed; deployment pending push to `main`.
- Files: `app-v2.js`, `index.html`, `study-note/study-notes.js`, `study-note/index.html`, `CHANGELOG.md`.

## 2026-12-02

### Open December in Superfan Access

- Enabled the December month with the supplied YouTube video. The video is available in the month popup; the study-note area remains pending its matching Drive link.
- Visitor-facing location: Home page → Superfan Access → December month and session popup.
- Validation and deployment: JavaScript syntax, December video data and empty-note messaging, cache version, and diff checks passed; deployment pending push to `main`.
- Files: `study-note/study-notes.js`, `study-note/index.html`, `CHANGELOG.md`.

## 2026-12-02

### Open the December REVIEW series

- Replaced the December “Coming Soon” card with an active series card and added the supplied December 1 YouTube live as its first embedded video.
- Visitor-facing location: Home page → 365 Days of Transformation carousel → December REVIEW card and series popup.
- Validation and deployment: JavaScript syntax, December card/video wiring, cache version, and diff checks passed; deployment pending push to `main`.
- Files: `app-v2.js`, `index.html`, `CHANGELOG.md`. The matching Google Drive study-note link was not supplied, so no study-note entry was added.

## 2026-12-01

### Feature the next scheduled YouTube live

- Set the supplied “We're Back! | REMEMBER Week 1: Remember the Lord, and Fight” stream as the featured hero video. Updated the 30-minute/manual refresh to prefer the channel's next scheduled live, then fall back to its latest published upload; the API key remains in the GitHub Actions secret and is sent only in a request header.
- Visitor-facing location: Home-page video carousel and its embedded player.
- Validation and deployment: Node syntax, mocked upcoming-live selection and latest-upload fallback, API-key header handling, public JSON validation, current-source key-pattern scan, and diff checks passed. Commits `180c41e`, `74a23cd`, and `9391fa3` pushed; Pages runs #412–#414 succeeded. The live home page and JSON were verified with the supplied video ID, title, thumbnail, and “Upcoming Live” carousel caption. The 30-minute/manual refresh is configured, but its earlier runs failed under the existing website-only API key restriction; automatic discovery of future lives still needs a successful Actions API request. No restriction was changed.
- Files: `scripts/refresh-latest-youtube.mjs`, `data/latest-youtube.json`, `app-v2.js`, `index.html`, `CHANGELOG.md`

## 2026-12-01

### Keep the YouTube API key out of request URLs

- Send the secret API key in the YouTube request header so it is not exposed in URL logs or query strings. The key remains limited to the GitHub Actions secret and is not written into the public video snapshot.
- Visitor-facing location: Home-page video carousel data refresh; no visual change.
- Validation and deployment: Node syntax, mocked header-only request, rewritten-history Gitleaks scan across 372 commits, and diff checks passed. The old key was reported deleted by the user but could not be independently checked in Google Cloud. The cleaned history was force-pushed to all five remote branches; Pages run #410 succeeded and the live home page and public JSON were verified. The 30-minute/manual refresh remains unverified: prior runs returned HTTP 403 with the current website restriction, which was preserved.
- Files: `scripts/refresh-latest-youtube.mjs`, `CHANGELOG.md`; historical copies scrubbed from `page-2.html`, `app-v2.js`, and `index.html`.

## 2026-12-01

### Remove exposed credentials and automate the YouTube snapshot

- Removed the embedded Google API key from the home-page script. Added a 30-minute/manual GitHub Actions refresh that stores only the video ID, title, and publish date in public JSON, keeps the last snapshot on API errors, commits only changed data, and requests one Pages build. Replaced the public client-side admin password gate with the GitHub-authenticated `/admin/` CMS route.
- Visitor-facing location: Home-page video carousel; legacy admin entry on the fasting page and archived home page.
- Validation and deployment: JavaScript syntax, workflow YAML, video filtering, failure preservation, no-op behavior, current-source secret scan, and diff checks passed. Commit `207bf3a` was pushed; Pages run #407 succeeded and the live home page and JSON file were verified. Manual Actions run #1 reached YouTube but returned HTTP 403; this follow-up adds a sanitized error category for diagnosis. No Google key restriction was changed.
- Files: `.github/workflows/refresh-latest-youtube.yml`, `scripts/refresh-latest-youtube.mjs`, `data/latest-youtube.json`, `app-v2.js`, `app.js`, `app-v1.js`, `index.html`, `index-v1.html`, `three-day-fasting-prayer.html`, `service-worker.js`, `CHANGELOG.md`

## 2026-12-01

### Return expired events to calendar-only display

- After The Wealth Room University ends at 2:00 PM Eastern Time on December 11, remove the countdown/status, event details, and hero flyer; keep the event in the calendar and change the Events card action to “View Calendar.”
- Visitor-facing location: Home page hero carousel, Events card, and December calendar.
- Validation and deployment: JavaScript syntax, HTML parsing, event lifecycle assertions, and diff checks passed. Commit `71c2fba` was pushed to `main`; the live site shows the upcoming event and its calendar popup still lists both December events.
- Files: `index.html`, `app-v2.js`, `page-2.css`, `CHANGELOG.md`

## 2026-12-01

### Added a gold accent to the hero action buttons

- Added a slightly thicker gold bottom edge to the Donate, CashApp, and Prayer Request buttons for a more polished finish.
- Visitor-facing location: Home page hero action buttons.
- Validation and deployment: HTML parsing and diff checks passed. Commit `031b70c` was pushed to `main` and deployed; the live hero buttons were visually checked with the thicker gold lower edge.
- Files: `index.html`, `page-2.css`, `CHANGELOG.md`

## 2026-12-01

### Simplified the December calendar layout

- Kept the aligned month grid, marked event dates inside their date cells, and moved full event titles and dates into a clear list below the grid.
- Visitor-facing location: Home page Events card → event popup → full calendar.
- Validation and deployment: HTML parsing and diff checks passed. Commit `c85a97b` was pushed to `main` and deployed; the live popup was visually verified with aligned week rows, date markers, and the two event entries below the grid.
- Files: `index.html`, `page-2.css`, `CHANGELOG.md`

## 2026-12-01

### Removed the hero carousel slide indicators

- Removed the decorative slide dots; the hero carousel continues switching automatically every 30 seconds.
- Visitor-facing location: Featured video and event flyer carousel on the home page.
- Validation and deployment: JavaScript syntax, HTML parsing, and diff checks passed. Commit `8de37a8` was pushed to `main` and deployed; live checks confirmed the dots are gone and the carousel still switches automatically to the event flyer.
- Files: `index.html`, `app-v2.js`, `page-2.css`, `CHANGELOG.md`

## 2026-12-01

### Changed the event popup to a December calendar view

- Replaced the date-and-title list with a December 2026 month grid. The 7M Synergy conference spans December 9–11, and The Wealth Room University remains on December 11.
- Visitor-facing location: Home page Events card → event popup → full calendar.
- Validation and deployment: HTML parsing and diff checks passed. The local-file preview was blocked by browser policy, then the deployed live popup was verified with the December grid and both event entries.
- Files: `index.html`, `page-2.css`, `CHANGELOG.md`

## 2026-12-01

### Added the 7M Synergy conference to the calendar

- Added the conference title and December 9–11, 2026 date range to the full calendar.
- Visitor-facing location: Home page Events card → event popup → full calendar.
- Validation and deployment: HTML parsing and diff checks passed. Commit `e4b0df4` was pushed to `main`; GitHub Pages deployed it, and the live full calendar was verified with the new conference entry and existing Wealth Room entry.
- Files: `index.html`, `CHANGELOG.md`

## 2026-12-01

### Embedded the hero video and linked the flyer to Events

- The YouTube thumbnail now starts an inline player in the hero card without opening a new tab. Clicking the hero event flyer scrolls to Events and opens the existing event popup.
- Visitor-facing location: Featured media carousel and Events section on the home page.
- Validation and deployment: JavaScript syntax, HTML parsing, and diff checks passed. Commit `f108329` was pushed to `main` and deployed through GitHub Pages. Live checks confirmed the video player loads inline after clicking the thumbnail and the flyer opens the event popup; the player showed a waiting-for-stream screen during verification, so active playback was not confirmed.
- Files: `index.html`, `app-v2.js`, `page-2.css`, `CHANGELOG.md`

## 2026-12-01

### Removed the hero carousel pause button

- Removed the visible pause and slide selection controls; the YouTube thumbnail and event flyer continue to rotate automatically, with dots showing the active slide.
- Visitor-facing location: Featured video and event flyer carousel on the home page.
- Validation and deployment: JavaScript syntax, HTML parsing, and diff checks passed. Commit `ef7ec6c` was pushed to `main`, Pages deployed it, and live checks confirmed the controls are gone and the carousel still rotates automatically.
- Files: `index.html`, `app-v2.js`, `page-2.css`, `CHANGELOG.md`

## 2026-12-01

### Aligned the hero carousel thumbnail

- Corrected the 16:9 thumbnail crop to remove the black band and removed the previous/next arrows; the slides continue to rotate automatically.
- Visitor-facing location: Featured video and event flyer carousel on the home page.
- Validation and deployment: JavaScript syntax, HTML parsing, and diff checks passed. Commit `a1fafb7` was pushed to `main`, Pages deployed it, and live checks confirmed the image fills the frame, the arrows are gone, and automatic rotation still advances to the flyer.
- Files: `index.html`, `app-v2.js`, `page-2.css`, `CHANGELOG.md`

## 2026-12-01

### Added a full event calendar link

- Added a simple calendar popup below the event registration link, listing December 11, 2026 and The Wealth Room University. Additional itinerary items can be added when provided.
- Visitor-facing location: The Wealth Room University flyer popup on the home page.
- Validation and deployment: JavaScript syntax, HTML parsing, and diff checks passed. Commit `7d1eee6` was pushed to `main`, GitHub Pages deployed it, and the live flyer and calendar dialogs were verified.
- Files: `index.html`, `app-v2.js`, `page-2.css`, `CHANGELOG.md`

## 2026-12-01

### Added a date-limited hero flyer carousel

- Added an automatically rotating YouTube thumbnail and Wealth Room University flyer, switching every 30 seconds starting immediately. Flyer rotation runs through December 11 and ends at midnight December 12 in Atlanta time (America/New_York).
- Visitor-facing location: Featured media card in the home page hero.
- Validation and deployment: JavaScript syntax, HTML parsing, Atlanta-time cutoff, and diff checks passed. Commits `cc7b3fb` and `6d79a0a` were pushed to `main`; GitHub Pages deployed successfully, and live checks confirmed the flyer loads and the carousel rotates back to the YouTube thumbnail after 30 seconds.
- Files: `index.html`, `app-v2.js`, `page-2.css`, `CHANGELOG.md`

## 2026-11-30

### Updated Wealth Room University event flyer and date

- Replaced the event popup flyer and updated the event card, countdown window, and flyer details to December 11, 2026, 10:00 AM–2:00 PM.
- Visitor-facing locations: Events card and **View Event** popup on the home page.
- Validation and deployment: HTML parsing, JavaScript syntax, and diff checks passed; the update was pushed to `main`, GitHub Pages deployed commit `433c1d7`, and the live Events card and popup were verified with the new flyer loaded.
- Files: `index.html`, `app-v2.js`, `CHANGELOG.md`

## 2026-11-30

### Updated the event registration website

- Linked the event flyer’s registration button to `www.praywitharchbishop.com`.
- Visitor-facing location: The Wealth Room University flyer popup on the main page.
- Validation and deployment: HTML parsing and diff checks passed; Pages deployment succeeded and the live flyer popup links to `https://www.praywitharchbishop.com/`.
- Files: `index.html`, `CHANGELOG.md`

## 2026-11-30

### Highlighted the upcoming Wealth Room University event

- Added a date-aware event badge, subtle one-time highlight, and a **View Event** popup with the supplied flyer and registration link.
- Visitor-facing location: Events card in the home page pathways section.
- Validation and deployment: HTML parsing, JavaScript syntax, and diff checks passed; GitHub Pages deployment succeeded and the live root page’s date-aware card and flyer popup were verified. The image loaded, and the popup displays the supplied event details and registration link.
- Files: `index.html`, `app-v2.js`, `page-2.css`, `CHANGELOG.md`

## 2026-11-30

### Enabled autoplay for the Wealth Resources video

- Start the supplied Short automatically with audio enabled when visitors open the Wealth Resources portrait preview.
- Visitor-facing location: **Shop by Category → Wealth Resources** on the main page.
- Validation and deployment: JavaScript syntax and diff checks passed; pushed to `main` and verified the live embed requests autoplay with sound enabled. Browser autoplay rules may still require a tap, and YouTube blocks public playback while the Short is Private.
- Files: `index.html`, `app-v2.js`, `CHANGELOG.md`

## 2026-11-30

### Added the Wealth Resources video

- Connected the Reel-sized Wealth Resources preview to the supplied YouTube Short; playback stops when the preview closes.
- Visitor-facing location: **Shop by Category → Wealth Resources** on the main page.
- Validation and deployment: HTML parsing, JavaScript syntax, and diff checks passed; pushed to `main` and verified in the live portrait preview. YouTube marks this Short private, so public playback remains blocked until its visibility changes.
- Files: `index.html`, `app-v2.js`, `page-2.css`, `CHANGELOG.md`

## 2026-11-30

### Added a Reel-sized Wealth Resources preview

- Made the Wealth Resources **Coming Soon** card open an accessible, portrait preview ready for its future video link.
- Visitor-facing location: **Shop by Category → Wealth Resources** on the main page.
- Validation and deployment: HTML parsing, JavaScript syntax, and diff checks passed; pushed to `main` and verified on the live page, including the opened and dismissed 9:16 preview.
- Files: `index.html`, `app-v2.js`, `page-2.css`, `CHANGELOG.md`

## 2026-11-30

### Replaced the December REVIEW cover

- Set the December carousel cover to the supplied “Remember What God Started” artwork.
- Visitor-facing location: monthly series carousel on the main page.
- Validation and deployment: HTML parser and diff checks passed; pushed to `main` and verified on the live page. December remains marked Coming Soon until its YouTube/live and matching Google Drive study-note links are supplied.
- Files: `index.html`, `CHANGELOG.md`

## 2026-11-03

### Replaced the November 3 Superfan study-note file

- Replaced the November 3 study-note Google Drive link with the supplied replacement file.
- Visitor-facing location: November session in the Superfan study-note library.
- Validation and deployment: JavaScript syntax validation passed; Google Drive link reachable; deployed and verified in Superfan.
- Files: `study-note/study-notes.js`, `study-note/index.html`, `CHANGELOG.md`

## 2026-11-03

### Added November 3 Superfan study notes

- Connected the November 3 study-note card to its supplied Google Drive preview and download file.
- Visitor-facing location: November session in the Superfan study-note library.
- Validation and deployment: JavaScript syntax validation passed; Google Drive link reachable; deployed and verified in Superfan.
- Files: `study-note/study-notes.js`, `study-note/index.html`, `CHANGELOG.md`

## 2026-11-03

### Replaced the Superfan November session video

- Replaced the November 3 session video in Superfan with the supplied MP4 while preserving its label and pending study-note status.
- Visitor-facing location: November session videos in the Superfan study-note library.
- Validation and deployment: JavaScript syntax and CSS diff validation passed; deployed and verified in Superfan.
- Files: `study-note/study-notes.js`, `study-note/index.html`, `study-note/study-notes.css`, `CHANGELOG.md`

## 2026-11-03

### Replaced the November session video

- Replaced only the November 3 main-series video with the supplied MP4, preserving its existing title, date, and description.
- Visitor-facing location: November monthly-series modal on the main page.
- Validation and deployment: JavaScript syntax and CSS diff validation passed; deployed and verified with a playable MP4 on the main page.
- Files: `app-v2.js`, `page-2.css`, `index.html`, `CHANGELOG.md`

## 2026-11-03

### Updated the December coming-soon cover

- Replaced the December monthly-series card image with the supplied artwork while keeping the card unavailable.
- Visitor-facing location: monthly series carousel on the main page.
- Validation and deployment: HTML diff validation passed; deployed and verified on the main page.
- Files: `index.html`, `CHANGELOG.md`

## 2026-11-03

### Updated the November series cover

- Replaced the November main-series card image with the supplied cover artwork.
- Visitor-facing location: monthly series carousel on the main page.
- Validation and deployment: HTML diff validation passed; deployed and verified on the main page.
- Files: `index.html`, `CHANGELOG.md`

## 2026-11-03

### Opened November with its first live session

- Replaced the November **Coming Soon** main-series card with the November 3 YouTube session, **God is teaching us to trust Him while being still.**
- Opened November in the Superfan library and marked its study note as pending until the matching Google Drive link is supplied.
- Updated cache versions for both visitor-facing pages.
- Validation and deployment: JavaScript syntax validation passed; deployed and verified on the main series and Superfan pages.
- Files: `app-v2.js`, `index.html`, `study-note/study-notes.js`, `study-note/index.html`, `CHANGELOG.md`

## 2026-10-27

### Established permanent edit logging

- Created this human-readable website change log.
- Added repository instructions requiring every future website edit to update this log in the same scoped commit.
- Documented the active weekly video and Superfan study-note update locations.
- Files: `CHANGELOG.md`, `AGENTS.md`

### Added October 27 study notes

- Added the October 27 Superfan study-note entry, **GOD IS RESPONDING! ARE YOU READY?**
- Connected the entry to its Google Drive preview and download file.
- Updated the Superfan script cache version.
- Deployment completed and the live study-note link was verified.
- Files: `study-note/study-notes.js`, `study-note/index.html`
- Commit: `85f55e6`

## 2026-10-26

### Added October 27 RESPOND video

- Replaced the October 27 **Coming Soon** card with the YouTube session **GOD IS RESPONDING! ARE YOU READY?**
- Added the video to the October Superfan session-video row while leaving the study-note count unchanged until its link arrived.
- Updated cache versions for both affected pages.
- Deployment completed and both live video locations were verified.
- Files: `app-v2.js`, `index.html`, `study-note/study-notes.js`, `study-note/index.html`
- Commit: `a60cda8`

## 2026-10-21

### Completed October 20 content

- Added the October 20 RESPOND video and its Superfan entry.
- Connected the October 20 study-note file after it became available.
- Corrected the October 13 Superfan study-note preview link.
- Files: `app-v2.js`, `index.html`, `study-note/study-notes.js`, `study-note/index.html`
- Commits: `70a4242`, `c5352a1`, `4b2f189`

## Logging rules

For every future user-requested website edit, record:

- The local date in Asia/Manila.
- What changed and where visitors see it.
- The affected files.
- The validation and live-deployment result.

Read-only inspections and conversations do not need entries.
