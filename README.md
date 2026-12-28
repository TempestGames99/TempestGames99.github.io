# Mozma Games website

Served by GitHub Pages at **https://tempestgames99.github.io** from the repository
`TempestGames99/TempestGames99.github.io`. It must stay named `TempestGames99.github.io`
(that is what makes it the root site, which app-ads.txt needs) and public. The studio was
renamed from its first name to **Mozma Games** in October 2026; the address and the Google Play
package names keep the old name, as neither can change, but nothing on the pages shows it.
This README is not published (`_config.yml` excludes it).

Plain HTML and CSS, no build step: edit, commit, push, and Pages republishes in a minute or two.

## What's where

| Path | What it is for |
|---|---|
| `index.html` | The studio page (the "Website" field on every store listing): hero, featured game, a card per game, studio blurb |
| `games/<slug>/` | One folder per game: its page (`index.html`) and all of its pictures |
| `games/_template/` | The game page to copy for a new game. Folders starting with `_` are not published |
| `privacy-policy.html` | One privacy policy for **every** title. Each game has a note under "Game-specific notes" with `id="<slug>"` |
| `terms-of-service.html` | One set of terms for **every** title. Each game has a short note under "Game-specific notes" with `id="<slug>"`, which gives it its own link for Play Console |
| `assets/site.css` | The whole look, shared by every page. Game pages re-colour it with variables, never by editing this file |
| `assets/site.js` | Store buttons, trailer and screenshot viewer, driven entirely by the HTML; also the motion (top bar on scroll, reveal on scroll, snow on a `featured snow` banner), all off for visitors who ask for reduced motion |
| `assets/` (images) | Studio favicon, stacked logo, link-preview picture |
| `mozma-games.webp` | The wide studio logo (top bar and footer) |
| `app-ads.txt` | AdMob's authorised-seller line for publisher `pub-1197327241056126`. Must stay at the site root |

Game folders today: `rise-and-bake`, `wobble-shot-league`, `hazard-pay`, `crash-courier`, `bistro-bash`,
`overload`, `soccer-apocalypse`, `santa-christmas-rebuilt`, `santas-xmas-sleigh-evolve` and `wreckline` (all complete; Bistro Bash's pictures are made by `ArtSource/Tools/make_site.py` in the Bistro Bash
project, OVERLOAD's by `Docs/OVERLOAD/Store/make_store_assets.py` in the Cube Merger project, Soccer Apocalypse's by
`Tools/StoreListing/make_site_assets.py` in the Soccer Apocalypse project, Santa's from the store art that
`Docs/Art/Store/fit_store_art.py` makes in the Santa project).
**Soccer Apocalypse: Zombie Football Survival** (slug `soccer-apocalypse`) is a rebuilt game shipping as 1.1.5 on the
existing Google Play listing (package `com.Tempest.Games.Soccer.Apocalypse.Zombie.Football.Survival`), live since
November 2026: its page and card say "Out now".
**OVERLOAD: The Merge Engine** (slug `overload`) is the game on the Google Play listing that was first published
under another name (package `com.TempestGames.CubeMerge4096ChainMergeGame`). Its privacy and terms notes keep an
empty `id="cube-4096"` anchor inside the OVERLOAD heading, because the build published before 1.0.4 links to that
anchor; the privacy note ends with what those earlier versions did. OVERLOAD is a portrait game: its page puts its
screenshots in 9:16 tiles with a small style block in its own `index.html` (the shared CSS is unchanged). 1.0.4 has
been live on Play since November 2026: its page and card say "Out now".
**Santa's Xmas Sleigh Evolve** (slug `santas-xmas-sleigh-evolve`) is a Christmas launch-and-flight game for Android
(package `com.MozmaGames.santa.xmas.sleigh.evolve.reindeer.evolution.christmas`), on Google Play since
November 2026: its page and card say "Out now". Its pictures come
from `Tools/Textures/make_site_art.py` in the Santa Sledge Evolve project. It is portrait: 9:16 screenshot tiles.
**Santa: Christmas Simulator** (slug `santa-christmas-rebuilt`; first called Santa: A Christmas Rebuilt, which its logo and
its privacy and terms notes still say) is a cosy 3D builder for Android (package
`com.mozma.games.santa.claus.christmas.rebuilt`), on Google Play since November 2026 and the game in the home page's
featured banner. Its banner has
`class="featured snow"`, which adds falling snow (remove `snow` when another game takes the spotlight).
**Wreckline** (slug `wreckline`) is a two-pedal troll physics racer for Android (package `com.MozmaGames.wreckline`), on
Google Play since December 2026. Its pictures were made with Pillow from the Wreckline project's `art/play/generated/` key art,
`src/assets/branding/wreckline-logo.webp` and `store/android/play/` (icon and screenshots). It is the first game whose
privacy note uses Google Play Games Services, described in the policy's section 2 (`id="play-games"`).
**Ankhamon Deck** (slug `ankhamon-deck`) is on Google Play since December 2026 as "Ankhamon: Card Battler Offline" (package
`com.mozma.games.ankhamon`). The site keeps the name Ankhamon Deck, the owner's choice.

**Six new games, not out yet** (slugs `juniper-hill`, `last-whistle`, `tailwick`, `millbend`, `lolas-corner`, `lantern-bay`):
pages, cards, privacy and terms notes added 28 December 2026, all "Coming soon". Pictures come from `StudioPipeline/release/pictures/`
and each project's store screenshots. Juniper Hill has no screenshots yet. When one goes live, add its store link.

## Adding a game

1. **Pick a slug**: the name in lowercase with dashes, e.g. `rise-and-bake`. It becomes the page's
   address (`/games/rise-and-bake/`), so don't change it once the link is out.
2. **Copy** `games/_template/` to `games/<slug>/`.
3. **Add the pictures** (sizes under "Pictures"). Only `icon.webp` is required.
4. **Fill in** `games/<slug>/index.html`: every spot is marked `FILL`; see the next section.
5. **Add a card** to `index.html` under "Our games", newest first: copy an `<a class="card">` block,
   change link, pictures, title, pitch, tags and `--c` (the game's main colour). With a
   `card.webp` use `<div class="art">` (like Rise & Bake); without, `<div class="art from-icon">`
   with the icon twice. Add `<span class="chip status">Coming soon</span>`
   inside `.art` until launch.
6. **Spotlight it** (optional): the "featured" banner on `index.html` shows one game. Change its
   link, `keyart.webp`, `logo.webp`, sentence, eyebrow text and the three colours in its `style`.
7. **Privacy**: add `<h3 id="<slug>">Game name</h3><p>...</p>` under "14. Game-specific notes" in
   `privacy-policy.html`, saying exactly what the game uses (ad network and formats, in-app
   purchases, analytics, or "the game itself collects nothing"). If it uses a service the policy
   doesn't describe yet (another ad network or analytics provider, sign-in, cloud saves,
   multiplayer servers...), add it to the general sections and update the "Effective" date.
   The policy must always match what the games do.
8. **Terms**: add `<h3 id="<slug>">Game name</h3><p>...</p>` under "12. Game-specific notes" in
   `terms-of-service.html`: only what is particular to the game (ads, what it sells). Add its name, linked
   to its note, to the list of games at the top too: Play wants terms that name the app. The general
   sections stay as they are unless the game does something they don't cover (accounts, servers,
   multiplayer, subscriptions, things players create). Then change the "Effective" date. The link
   for the game's Play Console trader confirmation is
   `https://tempestgames99.github.io/terms-of-service.html#<slug>`.
9. **Search engines**: add the page to `sitemap.xml`, and link to it from one or two related games ("More from Mozma
   Games" near the end of their pages). See "For Google Search" below.
10. **Check it locally**, then **commit and push**.

## Filling in a game page

For each game's team. Open `games/<slug>/index.html` beside `games/_template/index.html` and
bring over what's missing. Only title, pitch and icon are required; empty parts hide themselves.

| Part | Where | What to put |
|---|---|---|
| Release state | `<body data-status="...">` | `coming-soon` before launch (empty store buttons read "Coming soon to Google Play", the trailer box reads "Trailer coming soon"); `""` once out (empty bits are hidden) |
| Colours | `<body style="...">` | `--bg` dark page tinted to the game, `--surface`/`--surface-2` two lighter steps, `--accent` main colour, `--accent-2` lighter, `--on-accent` text on the accent, `--glow` accent at ~35%. Optional `--display` heading font, loaded in `<head>` |
| Store links | `<a class="btn store" href="">` in the hero **and** the facts box | The Google Play URL. More stores: copy the button (web example in the template) |
| Trailer | `<div class="trailer" data-youtube="">` | YouTube link or 11-character id; plays muted and looping when scrolled to |
| Hero | `<section class="game-hero">` | With key art: `<img class="bg" src="keyart.webp">`, add `copy-right` if the characters are on the left. Without: `game-hero from-icon` plus `<img class="side-icon" src="icon.webp">` |
| Title | `<h1>`, `<img class="logo">` | With a logo keep `<h1 class="sr">` and the logo; without, delete the logo and drop `class="sr"` |
| Pitch | `<p class="tagline">`, `<meta name="description">` | One or two sentences |
| About | `.about-game` | Headline, `<p class="lead">` hook, one or two paragraphs |
| Features | `<ul class="features">` | 4–8 `<li><strong>Name</strong>One line.</li>`, an even number |
| Facts | `<aside class="facts">` | Genre, platforms, players, controls, release, privacy link `../../privacy-policy.html#<slug>` |
| Screenshots | `<div class="shots">` | `<a href="shots/NN.webp"><img src="shots/NN.webp" alt="Caption"></a>` per shot; first shows big |
| Link preview | `<meta property="og:image">` | Full URL of `share.jpg` |

**When a game goes live:** set `data-status=""`, paste the tagged store link (see below) into both buttons and the
trailer into `data-youtube`, change "Coming soon" (page chips, home card, featured banner) to
"Out now" or remove it, and put the release date in the facts box.

## For Google Search

- `<title>`: the game's Google Play name, then the kind of game people search for, under 60 characters.
  `<meta name="description">`: under 160 characters, true, and saying what kind of game it is.
- `<link rel="canonical">` is the page's own address. The `application/ld+json` block repeats facts shown on the page:
  keep its name, description and store link in step with it, and never put ratings or reviews in it.
- Store buttons carry a tag so Play Console can count installs from this site: add
  `&amp;referrer=utm_source%3Dsite%26utm_medium%3Dweb%26utm_campaign%3Dgamepage` after the app id.
- `sitemap.xml` lists every page; `robots.txt` points to it.
- Check with `python "D:/Personal Projects/Tempest-Playbooks/aso/tools/site_check.py" . --base https://tempestgames99.github.io`.
- `games/rise-and-bake/` was left exactly as it was in December 2026: the game has steady players, so its page changes only
  when the owner says so.

## Pictures

Use `.webp` (`Image.open("in.png").save("out.webp", quality=82, method=6)` with Pillow);
`share.jpg` stays JPEG for link previews.

| File | Size | Notes |
|---|---|---|
| `icon.webp` | 512 × 512 | Required |
| `keyart.webp` | 1600–1920 wide, ~16:9 | Page backdrop and featured banner, no text on it |
| `logo.webp` | ~760 wide | Transparent background |
| `card.webp` | 960 × 540 | Home page card; key art with the logo works well |
| `share.jpg` | 1200 × 630 | Shown when the link is shared |
| `shots/01.webp`... | 1600 × 900 or 1280 × 720 | Landscape, numbered in order, under ~200 KB each |

Keep a game folder under a few MB so pages open instantly on a phone.

## Checking locally

```
python -m http.server 8765
```

Open http://localhost:8765 and check both a wide window and phone width.

## Publishing

```
git add -A
git commit -m "Add <game>"
git push origin main
```

Commit from this folder (it has its own studio git identity), not from a game's repository.
