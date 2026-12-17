# clickops.ing-web

Ben's blog and app site: Jekyll on GitHub Pages (`notverypc/clickops.ing-web`), served at https://clickops.ing.

## Tasks

- Add any tasks for this project to the "🕸️ clickops.ing" project in Todoist, using the Todoist connector.
- Feeeds! app tasks go in "📰 Feeeds!" instead.

## Commands

- `bin/preview` serves the site at http://localhost:4000 with live reload (Homebrew Ruby 3.3, as GitHub Pages uses).
- A build check (`.github/workflows/build-check.yml`) runs on every PR.

## Layout

- `_data/apps.yml`: one entry per app; the Apps page (`apps.html`, `/apps/`) is built from it.
- `<app>/index.html`: each app's page (`distancetracker/`, `feeeds/`); `<app>/privacy.html` for its privacy policy.
- `_posts/`: blog posts; start from `_templates/post-template.md`.
- `assets/images/<app>/`: icons and screenshots.
- `styles.css`: the only stylesheet, light and dark (`html.dark`).

## Apps

| App | Status | Page | Notes |
| --- | --- | --- | --- |
| D!stance | Available on the App Store | `/distancetracker/` | Privacy policy, Help and Contact. App repo `~/SideHustle/DistanceTracker`. |
| Dr!nk | Beta, no TestFlight link yet | `/drink/` | Privacy policy, Help, Contact and screenshots (from the app's `testShowcaseScreenshots` UI tests; see its CLAUDE.md). App repo `~/SideHustle/drink-app`. Display name has a "!"; the page is `/drink/`. |
| Feeeds! | Beta, no TestFlight link yet | `/feeeds/` | Just for Ben for now: no privacy page, help or contact. App repo `~/SideHustle/Feeds`. |

Feeeds! is the display name (three e's and a "!"); the project, repo and bundle ID (`ing.clickops.Feeds`) are "Feeds". When it gets a public TestFlight link, set `testflight_url` and the "Join the beta" buttons appear.

## Adding an app

1. Icon: 256 × 256 PNG at `assets/images/<app>/icon.png`, shrunk from the app's 1024 `AppIcon.png` with `sips -Z 256`.
2. `_data/apps.yml` entry: `name`, `url`, `tagline`, `icon`, `platforms`, `status` (`Beta` | `Coming soon` | `Available`), `testflight_url` (shown only in Beta), `app_store_url` (shown only when Available), optional `privacy_url`.
3. Page: copy `feeeds/index.html` (simplest) or `distancetracker/index.html` (with Help, Contact, Privacy). It finds its entry with `site.data.apps | where: "url", page.url`, so the status tag and buttons follow `apps.yml`.
4. An App Store app needs a privacy policy that says exactly what the app reads, stores and sends; update it whenever that changes.

## Posts

- `_posts/YYYY-MM-DD-slug.md`; the slug is the address (`/slug/`). Front matter: `title`, `subtitle`, `author: Ben`, `date`, `category` (app posts: `Apps`), `excerpt`. Quote values with a colon.
- The `excerpt` is the homepage and LinkedIn preview text, so it should read as a hook.
- A post can't share a slug with a page: the Feeeds! post is `feeeds-app` because `/feeeds/` is the app page. Name launch posts `<app>-app`.
- Always give images real alt text.

## Screenshots

- Light and dark copies in `<div class="screenshots">`: each `<figure>` has `img.shot-light`, `img.shot-dark` (same alt text) and a `figcaption`; the site shows the one matching its theme. Watch shots: `screenshots watch`. Feature grids: the `bento` classes (see the D!stance on Your Wrist post).
- iPhone shots are 724 px wide (about 724 × 1574): `sips -Z 1574`.
- Feeeds! shots come from its showcase demo (`FEEDS_DEMO=1 FEEDS_DEMO_SHOWCASE=1`, made-up feeds) and the `ShowcaseScreenshots` UI test; see the Feeds repo's CLAUDE.md. Run it once light and once dark (`xcrun simctl ui <udid> appearance dark`) with `-parallel-testing-enabled NO`, or it runs on a cloned simulator that ignores the appearance. Set `xcrun simctl status_bar <udid> override --time 9:41` first.
- `simctl openurl` with an app's own link shows an "Open in …?" alert, so drive screenshots with a UI test, not links.

## Design

- Ben is red/green colour blind: never use red or green alone to mean yes/no; pair colour with a word or symbol, and check text contrast (D!stance's activity chips needed black text).
