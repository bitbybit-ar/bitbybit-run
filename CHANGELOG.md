# 📝 Changelog

All notable changes to **BitByBit RUN** are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

> Design and gameplay details live in [`docs/`](docs/README.md). This file is the
> release-facing log — each tagged release maps to a version section below.

## [Unreleased]

### Fixed

- Show the matching simulated ad at the start of each Learn article. The “View the ad” link now jumps to that example without leaving the article.
- Use Nunito Sans for banner and interstitial ad text while keeping the pixel illustrations.

## [1.3.0] — 2026-12-29

### Added

- Connect each of the 17 fake ads to a short, illustrated Learn article in Spanish and English. Explore related lessons through a desktop sidebar or an expandable mobile index. Each article includes a last-updated date, reading time and links to further reading.
- Publish localized metadata, canonical URLs, language alternates, structured data, sitemap entries and 34 article-specific social preview images.
- Document the Spanish editorial review and English translation checks in the [release guide](docs/RELEASE-1.3.0.md).

### Changed

- Update the 17 remaining fake ads with pixel illustrations and use an animated fish reveal on Gotcha pages.

### Removed

- Retire the wallet connection ad and its Gotcha page to keep the lessons focused on Bitcoin culture.

## [1.2.1] — 2026-12-25

### Fixed

- Preserve saved Nostr profile fields when relays return no usable data.
  Report synchronization failures and refresh the account menu on success.
- Hide the install prompt while racing or editing text on mobile.
- Restore the developer tip encoder and localized footer labels.
- Correct Sass font declarations in How to play and retire the unused Polaroid.

### Changed

- Use the shared Nostr avatar for the account menu and Pista reconnect card.
- Show a lost T-Rex on the 404 page and all four runners in localized social previews.
- Credit BitByBit and La Crypta in the compact footer, with links to both
  teams and a Lightning tip button for the developer.
- Show the demo finish in the same postcard scene as multiplayer, with
  Sprinter, a checkered flag, localized time and points.
- Route demo replays through the five-second parody ad, including the R
  shortcut. Keep focus inside the ad and allow Escape once the timer ends.

## [1.2.0] — 2026-12-24

### Added

- Search open races by name or host, refresh the list from Nostr and see
  the host's profile picture and chosen runner alongside available seats.

### Documentation

- Plan the Avenida course and Sierra race indicators, including how to
  separate the simulation from Phaser rendering.

### Fixed

- Keep the whole race visible on phone rotation and move the mobile ad
  below the game during play. Show confirmed finishers at the line even
  when the last position update is missing.

- Nostr login accepts signer-enabled NIP-05 addresses, shows pending approval
  links and clears the local client key on logout. Login signatures must match
  the exact request and account, with more time for mobile approval.

- Sign-in always requests a fresh response. The PWA refreshes its fallback
  and practice pages on each build and lets players retry the original page
  when the server is unreachable.

### Changed

- Keep the same finish scene, Nostr avatars and runner progress bars as live
  standings become final. Show the first finisher above the track.

- Celebrate the winning runner in Postal, with Nostr avatars in the standings
  and an inline Lightning tip form for the other players.

- Show runner cards with Nostr avatars, available lanes and the race title in the lobby. Use a two-column layout on phones.

- Sierra brings race progress, points, time and boost duration into view
  alongside the energy and poison meters. Overlapping multiplayer markers
  spread across the rail. Touch controls leave all four lanes clear.

- Match the roadside signs to How to Play. Pink and mint panels move
  overhead on smaller screens and keep the indicators and pickups clear.

- Race through Avenida with a day or night skyline, four contrasting lanes
  and distance-based curb markings. Switching themes keeps the race running.

- Separate race rules from Phaser drawing and input. Add replay tests for
  movement, pickups, reconnects and finish reporting before the visual update.

- How to play now opens with a four-lane city track, keyboard and touch
  controls, winner zaps and localized FAQs about ranking, zaps and Nostr.

- The global leaderboard features a first-page stadium podium with Nostr
  avatars and keeps all three sortable stats visible on mobile in the table.

- Sign-in uses a pixel-art locker room in both themes. Private key import stays
  visible with its warning. Newly generated keys require backup confirmation.

- How to play now sits beside the leaderboard in the navigation bar.
  The compact footer keeps the BitByBit projects and GitHub together.
- The home page now puts the four runners on a full-width starting line.
  The landscape follows the light and dark themes and continues behind the
  original parody ads.
- The home page offers a direct solo demo and a separate Nostr multiplayer
  entry in English and Spanish. Signed-in players see the race browser first.

## [1.1.0] — 2026-12-21

### Added

- Browser language detection with Spanish fallback and a persistent language choice.
- Daily aggregate counters for referrals, demo play and multiplayer activity.
  Deployment requires migration `0005_game_counters.sql`.
- Two local Nostr identities now race in CI through a WebSocket relay. Tests cover
  login, synchronized starts, movement, results, reconnection and leaving a race.

- **Studio credit in the footer:** "Un proyecto de BitByBit" / "A BitByBit
  project", linking to the BitByBit studio site in the visitor's language.
- **SEO:** `robots.txt` and `sitemap.xml` (every public page in es and en, with
  hreflang alternates). Home, how-to-play, leaderboard and demo get a
  self-referencing canonical, es/en/x-default hreflang and their own title and
  description in both locales.

### Changed

- Migrated the race to Phaser 4.3 and updated Next.js, React, Nostr, database
  dependencies and the Node 24 CI environment.

### Fixed

- Reconnecting during a race restores the character and announces a fresh session
  key so rivals can receive movement again. Presence authors must match the
  claimed identity. Older seat claims cannot replace a newer session.
- Switching languages preserves invitations, login destinations and campaign tags.
- Corrected remote name placement and race timer rounding.

- `og:image`/`twitter:image` pointed at the per-deployment `*.vercel.app` host
  (`metadataBase` came from `VERCEL_URL`); they now use
  `https://run.bitbybit.com.ar` (overridable with `NEXT_PUBLIC_SITE_URL`).
- `/robots.txt` and `/sitemap.xml` returned the 404 page.
- The Spanish OG/Twitter image URL (`/es/opengraph-image`) answered with a 307.
- `/play` and `/offline` are now `noindex`, like `/sign-in`.

## [1.0.0] — 2026-06-24

The first public release of **BitByBit RUN** — the full game, serverless
multiplayer, a global leaderboard, Nostr identity with Lightning zaps, and the
fake-ads scam museum. As an initial release, everything below is part of what
ships in 1.0.0.

### Added

#### Gameplay

- **2.5D runner race** down a perspective athletics track, drawn entirely from
  shapes + emoji (no image assets) for a fast, lightweight load.
- **Energy / poison food loop:** grab good food (⚡) to sprint, dodge junk (🍔)
  or fill the poison bar and get knocked back a chunk of track (bathroom break).
  **Rocket boosters** (🚀) give a timed speed burst.
- **Four animated characters** (Sprinter, Barbie, T-Rex, Bitcoin), each on its
  own lane with a full run-cycle sprite.
- **Keyboard and touch controls** — arrows/WASD on desktop, and on mobile an
  **on-screen gamepad** drawn in-canvas: ◀ ▶ lane buttons under the left thumb
  and a held ⚡ accelerate button under the right, so you can **steer and
  accelerate at once** (multitouch). The pad shows only on touch devices and in
  every mode (demo, practice, multiplayer); the canvas is tuned so taps never
  trigger page scroll or zoom.
- **Per-match seeded tracks:** obstacle/food layout is derived from the match id,
  so every player in a race shares the exact same course.
- **Crowd signs:** funny, localized slogans line the track like roadside
  billboards. The track is a fixed-width anchor and the side margins flex, so on
  wide screens the signs sit beside it; on narrow **portrait** phones (no
  roadside room) each sign instead hangs from an **overhead gantry arch** the
  runner drives under — one at a time, kept in a readable size band.
- **Free demo** (no login) and a **solo practice** mode for warming up. The solo
  finish overlay restarts on a screen **tap** on touch devices ("tap to race
  again") and on the **R** key on desktop.
- **Lane-accurate food pickups:** food resolves strictly against the runner's
  nearest lane, so sliding toward a booster never accidentally eats the junk in
  the lane you're leaving — booster gauntlets stay dodgeable by design.
- **Sound effects** synthesized at runtime via the Web Audio API (no audio
  assets) for every cue — start, eating, lane changes, bathroom break, finish —
  with a persisted 🔊/🔇 mute toggle. Eating a **rocket booster** (🚀) plays a
  short music clip (the one sampled sound). See `docs/GAME-DESIGN.md` → "Audio".
- Light/dark theme and a responsive layout from phone to desktop.

#### Multiplayer (serverless, over Nostr)

- **Lobby flow:** create a race (with an optional race name), share an invite
  link, or join an open race from the browser; pick your runner/lane; the host
  starts (or it auto-starts when full). The host and track are read from the
  host's own presence, so the lobby is stable regardless of seat arrival order.
- **Host-only race start:** the `control` (start) event is verified against the
  match host (signed by the host's identity), so a rogue peer subscribed to the
  channel can't force-start the race for everyone.
- **Realtime racing** at ~5 Hz straight over public Nostr relays — no game
  server — with rivals shown as their **actual animated characters** plus a
  minimap.
- **Per-match session key** signs the high-frequency frames locally, so
  Amber/NIP-46 users get zero prompts mid-race.
- **Reconnect & resume:** a player can re-open the link and rejoin in progress
  (their position resumes from saved progress) without restarting the match.
- **Anti-cheat plausibility checks:** speed, timestamps, finishing position, and
  per-race score are all bounded at the wire boundary, and frames are bound to
  the signer's announced session key.
- **Graceful endings:** everyone runs their own line; finishers wait on an
  **engaging spectator screen** — a live countdown to the result, real-time
  progress bars of the rivals still racing, confetti for the leader, and rotating
  cheers. A runner still on the track gets a countdown banner once a rival
  crosses. Leaving a match is confirmed first and announced to the others.

#### Leaderboard

- **Global ranking** by total wins, then by each player's **personal best**
  (their highest-scoring single race).
- **Sortable columns** — Wins / Best / Races toggle the ranking — with
  pagination, podium styling, and the same table shared by the end-of-match
  results screen.
- Standings persist to **Neon Postgres** when a match finishes — with retry on a
  transient network/5xx blip, so a race you played isn't dropped from the
  ranking by a single failed request.

#### Fake ads (Bitcoin literacy, played for laughs) 🎣

- **A built-in scam museum:** ~18 deliberately fake crypto-spam banners line the
  desktop margins (sticky bottom banner on mobile), reproducing real-world bait
  — "You won 1 BTC!", "Send 1 BTC get 2 back", "Elon giveaway", "50% APY",
  "browser miner" — so players practice _not_ clicking it.
- **Fake "watch an ad to keep playing" interstitial** with a bogus "Skip in 5…"
  countdown that gates the close button — a knowing parody of the mobile-game
  dark pattern.
- **Every click lands on a "Gotcha" page** with a scam-specific punchline and a
  friendly "This was a fake ad. No sats were harmed." disclaimer (`noindex`).
- **Spam respawns when dismissed** (per-session), and clearing the whole pool
  earns a cheeky "You cleared the spam 🧹" reward. Full write-up in
  [docs/GAME-DESIGN.md §10](docs/GAME-DESIGN.md).

#### Identity, auth & Lightning

- **Nostr login** via browser extension (NIP-07), pasted nsec, or NIP-46 bunker,
  using **NIP-98** signed HTTP auth with **durable single-use replay
  protection** — login nonces live in a Postgres `auth_nonces` table, so a
  captured `Authorization` header can't be replayed by landing on a different
  serverless instance.
- **Rolling 7-day session:** the JWT cookie is re-minted on every navigation, so
  an active player never gets logged out — a long match (even waiting in the
  lobby for opponents) can't outlive the session.
- **Signer survives reloads:** extension and NIP-46 (Amber, nsec.app…) signers
  re-attach silently after a reload, so a logged-in user isn't left "logged in
  but unable to sign." The NIP-46 bunker connection is rebuilt from a persisted
  pointer (connection metadata, never the private key).
- **Profile sync** pulls display name, avatar, and Lightning address from the
  user's Nostr kind:0 metadata.
- **⚡ Zap the winner:** tip over Lightning with WebLN, or — with no wallet — a
  **BOLT11 QR + copyable invoice + `lightning:` deep link**, with the amount
  confirmed before payment.

#### Platform

- **English / Spanish** throughout (next-intl), with locale-aware routing.
- **SEO + social previews:** favicon, per-locale Open Graph / Twitter images.
- **Installable PWA:** web app manifest (with launcher shortcuts),
  code-generated app icons (any + maskable), theme-color, and a **mobile-only
  "Install app" prompt** (native install on Android, _Add to Home Screen_ hint
  on iOS) that stays invisible on desktop.
- **Offline practice:** a **Serwist** service worker precaches the single-player
  game (revisioned, at install) so **practice works with no connection from the
  first load**, while multiplayer stays online-only (`/api` is never cached) —
  the races browser disables hosting/joining offline and a banner tells the
  player practice still works. Network-only routes fall back to a localized
  offline page. See [docs/PWA.md](docs/PWA.md).
- **Security:** rate limiting on sensitive API routes and framing/MIME/referrer
  response headers.
- **Automated tests + CI:** Vitest unit suite (Nostr auth, schemas, multiplayer
  state, game logic, leaderboard) plus Neon-backed integration tests — including
  the durable `auth_nonces` replay guard — run on every push/PR alongside lint,
  typecheck, and a Prettier `format:check` (with a `.prettierignore` for build
  output and generated migration metadata). See [docs/TESTING.md](docs/TESTING.md).
- **$0 infrastructure** — Vercel + free public relays + Neon free tier +
  peer-to-peer Lightning.

#### Responsive & mobile UX

- **Phone-fit navbar:** a compact `xs` button size (tighter padding, lighter
  offset shadow), shrunk locale/theme toggle and brand wordmark, and a tightened
  action-cluster gap keep the whole bar on a ~360px screen.
- **Icon-only login on mobile:** the "Entrar" / "Login" navbar button collapses
  to a 👤 icon on phones (full label kept as its accessible name), mirroring the
  🏆 leaderboard button.
- **Single-line install prompt** ("Agregá BitByBit RUN a tu pantalla de inicio" /
  "Add BitByBit RUN to your home screen") with a compact CTA, so the copy never
  gets cut off.
- **Square brand blocks** in the favicon and generated app icons (three squares,
  not three half-height rectangles).
- **Readable food toast on phones:** in portrait the in-canvas food toast drops
  below the overhead crowd signs and wraps long lines onto a second line, so both
  stay fully readable (desktop is unchanged).

[1.2.0]: https://github.com/bitbybit-ar/bitbybit-run/releases/tag/v1.2.0
[1.1.0]: https://github.com/bitbybit-ar/bitbybit-run/releases/tag/v1.1.0
[1.0.0]: https://github.com/bitbybit-ar/bitbybit-run/releases/tag/v1.0.0
