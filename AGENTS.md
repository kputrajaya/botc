# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

"Pocket Grimoire" — a browser-based companion for hosting the tabletop game **Blood on the Clocktower (BOTC)**. No build step; static files served directly via Vercel.

## Development

No build, lint, or test tooling. Edit files directly and open in browser. Deploy via `git push` to Vercel.

To preview locally, serve the directory with any static file server:
```bash
npx serve .
```

`tutorial.html` is the user guide linked from the Grimoire title. It is hand-maintained (no build step, no markdown source) — update it whenever UI labels, controls, or flows change, so it never describes a UI that no longer exists.

## Architecture

**Tech stack:** Alpine.js 3 (reactivity), Pico CSS 2 (styling), custom PubSub SDK over WebSockets (real-time sync), localStorage via Alpine persist plugin.

**Two views:**
- `index.html` — Storyteller Grimoire (read/write)
- `square.html` — Town Square for players (read-only)

Both share `site.js` as a single Alpine.js component (`x-data="botc"`).

**Core data model** (persisted to localStorage):
```
data.set          — active edition (TB, BMR, SV, NGJ, OTI)
data.players[]    — {initial, status, role, group, markers[], addedMarker}
```
`data.prompter` (`{active, message}`, ST night-phase prompts) and `data.sharer` (`{active, show, index}`, role-sharing flow) are component state in `site.js`, deliberately not persisted or synced. `addedMarker` lives on the player but is nulled on init.

**Static game data** in `site.js`:
- `BOTC.roleCounts` — maps player count (5–15) → `[Townsfolk, Outsider, Minion, Demon]`
- `BOTC.sets` — 5 editions, each with `{name, roles{townsfolk[], outsider[], minion[], demon[]}}`
- `BOTC.orders` — `{firstNight[], otherNights[]}` — ordered role action sequences for night phases

**Real-time sync:** Grimoire publishes state changes to `wss://pubsub.h.kvn.pt`; Town Square subscribes. Multi-device play where ST controls one device, players view another. The `k` URL param selects the channel; when absent, the first **Square** click generates a random 10-character key, writes it into the URL via `history.replaceState`, and starts publishing.

**Role sharing flow:** `sharer` is a state machine — ST steps through players sequentially, briefly revealing each player's role on the shared screen.

**Role setup flow:** `submitSetup()` intentionally collects the selected roles group-by-group (Townsfolk, Outsider, Minion, Demon) and assigns them to players in seat order without a final shuffle. This is deliberate: the Storyteller reviews and can manually swap the proposed roles before handing them out. The optional **Shuffle** control (`shuffleRoles()`) swaps roles and markers across seats when the Storyteller wants a random seating assignment. Do not auto-shuffle the initial setup deal.
