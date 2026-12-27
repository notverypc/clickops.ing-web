# clickops.ing-web

Ben's blog and app site: Jekyll on GitHub Pages (`notverypc/clickops.ing-web`), served at https://clickops.ing.

## Tasks

- Add any tasks for this project to the "🕸️ clickops.ing" project in Things (in the 🕵️‍♂️ Side Hustle area), using the Things tools.
- Feeeds! app tasks go in "🗞️ Feeeds!" instead.

## Commands

- `bin/preview` serves the site at http://localhost:4000 with live reload (Homebrew Ruby 3.3, as GitHub Pages uses).
- A build check (`.github/workflows/build-check.yml`) runs on every PR.
- To preview a PR: `gh pr checkout <n>`, then `bench run bin/preview` so it runs in a Workbench tab Ben can see. To stop it, kill the `jekyll serve` process listening on port 4000 (`lsof -ti tcp:4000 -sTCP:LISTEN`); Workbench can't stop those tabs.

## Pull requests

- Every change goes on a branch and in through a PR. Ben merges, or asks Claude to: use merge commits, `gh pr merge <n> --merge --delete-branch`, after the build check passes.
- Before pushing more to a PR branch, check the PR is still open (`gh pr view <n> --json state`). #38 was merged before a later commit was pushed, and that commit needed its own PR (#39).
- After a merge, wait for the Pages deploy, then check https://clickops.ing itself before saying it's live.

## Layout

- `_data/apps.yml`: one entry per app; the Apps page (`apps.html`, `/apps/`) is built from it.
- `index.html`: the homepage, a grid of coloured tiles. App tiles come from `apps.yml` and posts fill in by themselves. The menu is inside its "Hi, I'm Ben." tile (`home: true` hides the site header).
- `_includes/`: the menu, and the app tile's colours, status and iPhone.
- `assets/fonts/`: Bricolage Grotesque, hosted here so visitors' browsers don't contact Google.
- `<app>/index.html`: each app's page (`distancetracker/`, `feeeds/`); `<app>/privacy.html` for its privacy policy.
- `_posts/`: blog posts; start from `_templates/post-template.md`.
- `assets/images/<app>/`: icons and screenshots.
- `styles.css`: the only stylesheet, light and dark (`html.dark`).
- `_layouts/default.html` adds `?v=<build time>` to the stylesheet link. Keep it: without it browsers show new pages with old styles.

## Apps

| App | Status | Page | Notes |
| --- | --- | --- | --- |
| D!stance | Available on the App Store | `/distancetracker/` | Privacy policy, Help and Contact. App repo `~/SideHustle/DistanceTracker`. |
| Dr!nk | Beta, no TestFlight link yet | `/drink/` | Privacy policy, Help, Contact and screenshots (from the app's `testShowcaseScreenshots` UI tests; see its CLAUDE.md). App repo `~/SideHustle/drink-app`. Display name has a "!"; the page is `/drink/`. |
| Feeeds! | Beta, no TestFlight link yet | `/feeeds/` | Just for Ben for now: no privacy page, help or contact. App repo `~/SideHustle/Feeds`. |

Feeeds! is the display name (three e's and a "!"); the project, repo and bundle ID (`ing.clickops.Feeds`) are "Feeds". When it gets a public TestFlight link, set `testflight_url` and the "Join the beta" buttons appear.

## Adding an app

1. Icon: 256 × 256 PNG at `assets/images/<app>/icon.png`, shrunk from the app's 1024 `AppIcon.png` with `sips -Z 256`.
2. `_data/apps.yml` entry: `name`, `url`, `tagline`, `icon`, `platforms`, `status` (`Beta` | `Coming soon` | `Available`), `testflight_url` (shown only in Beta), `app_store_url` (shown only when Available), optional `privacy_url`. For its tile: `tile` (`tall` | `wide` | `square`), `colour`, optional `colour_dark`, `ink` (text on it, at least 4.5:1), `card_dark` and `card_ink_dark` (the Apps page card and its text in dark mode), optional `blurb`, `screenshot`, `screenshot_dark`, `screenshot_alt`, and for a square tile optional `art` (a bigger icon, converted to sRGB so its background matches `colour`).
3. Page: copy `feeeds/index.html` (simplest) or `drink/index.html` (the fullest: Help, Contact, Privacy, iPhone and watch screenshots). It finds its entry with `site.data.apps | where: "url", page.url`, so the status tag and buttons follow `apps.yml`.
4. An App Store app needs a privacy policy that says exactly what the app reads, stores and sends; update it whenever that changes. Keep it plain and factual, with no jokes ("…including ours, which does not exist" was taken out of Dr!nk's).

## Posts

- `_posts/YYYY-MM-DD-slug.md`; the slug is the address (`/slug/`). Front matter: `title`, `subtitle`, `author: Ben`, `date`, `category` (app posts: `Apps`), `excerpt`. Quote values with a colon.
- The newest post with a `home_image` (and `home_image_alt`) gets the big lilac tile on the homepage; the rest are listed under "More posts". Optional `home_title` replaces the title there.
- The `excerpt` is the homepage and LinkedIn preview text, so it should read as a hook.
- A post can't share a slug with a page: the Feeeds! post is `feeeds-app` because `/feeeds/` is the app page. Name launch posts `<app>-app`.
- Always give images real alt text.

## Screenshots

- Light and dark copies in `<div class="screenshots">`: each `<figure>` has `img.shot-light`, `img.shot-dark` (same alt text) and a `figcaption`; the site shows the one matching its theme. Watch shots: `screenshots watch`. Feature grids: the `bento` classes (see the D!stance on Your Wrist post).
- iPhone shots are 724 px wide (about 724 × 1574): `sips -Z 1574`. Watch shots are 412 × 502.
- Show 9:41 on every shot, watch included (Dr!nk's watch shots show 15:27), and keep version and build numbers out of them, as they go out of date.
- Feeeds! shots come from its showcase demo (`FEEDS_DEMO=1 FEEDS_DEMO_SHOWCASE=1`, made-up feeds) and the `ShowcaseScreenshots` UI test; see the Feeds repo's CLAUDE.md. Run it once light and once dark (`xcrun simctl ui <udid> appearance dark`) with `-parallel-testing-enabled NO`, or it runs on a cloned simulator that ignores the appearance. Set `xcrun simctl status_bar <udid> override --time 9:41` first.
- `simctl openurl` with an app's own link shows an "Open in …?" alert, so drive screenshots with a UI test, not links.

## Design

- Ben is red/green colour blind: never use red or green alone to mean yes/no; pair colour with a word or symbol, and check text contrast (D!stance's activity chips needed black text).
- Everything on a coloured tile follows the theme. Tags, menu links and buttons use `--pill` and `--pill-text`: white in light mode, near-black in dark. Don't colour them from the tile. The light/dark button stays navy in both.
- In dark mode the homepage tiles stay bright, but the Apps page cards go deep (`card_dark`, `card_ink_dark`).
- Check every visual change in light and dark, on the homepage, Apps, an app page and a post, at desktop and phone widths (390 and 320).
- For headless Chrome screenshots, use a new `--user-data-dir` each run, or it can reuse the old stylesheet. Ben looks in Safari and on an iPad, which these don't cover, so say so.
- Intro text puts the apps first, not "vibe coding".
