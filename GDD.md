# Game Design Document — Echoes of the Rift

## A. Vision
**Genre:** top-down action roguelite / arena survival. **Platforms:** Web (desktop and mobile browsers), Android via PWA first; native wrapper is a later packaging target. **Players:** 1–4, cooperative online. **Audience:** casual-to-midcore players who enjoy short action runs, readable combat and mastery through movement.

**Pillars**
1. Readable, immediate action: move, aim, shoot, dash.
2. The signature mechanic is the temporal echo: the player's recent movement is replayed as a decoy, redirecting enemies; its expiration creates an area burst.
3. Short escalating runs: waves, fragments, increasingly dangerous enemies.
4. Shared rules and cross-play between browser and Android clients.

**Promise:** every run gives the player a new way to use their own past movement to survive.

## B. World
The Rift is a spatial fracture around a dormant energy core. Creatures called Drifters are drawn to living motion. Rift runners enter the arena to collect fragments and stabilize the signal. The prototype intentionally communicates lore through names, color and visual motifs; campaign chapters and factions are future content, not claimed as implemented.

## C. Gameplay
- Move in eight directions; mouse aim on desktop.
- Hold fire to launch energy shots.
- Dash grants a short burst of high-speed movement with cooldown.
- Echo records up to roughly three seconds of player trail. Deploying it creates a replaying decoy; enemies prefer a nearby echo, and its expiry damages nearby enemies.
- Enemies pursue the nearest living player or a more attractive echo.
- Defeated enemies drop fragments; collecting fragments increases score.
- Waves escalate spawn pressure and enemy speed. Heavy Drifters appear after early waves.
- Defeat condition: all players are down. Solo and online runs are separate.

**Loop:** enter arena → read enemy approach → kite/shoot → dash through danger → deploy echo to redirect a pack → collect fragments → survive next wave → repeat or be defeated.

**Risk/reward:** staying close to enemies improves pickup collection but increases damage risk; using an echo at the right time can group enemies for a burst but consumes a long cooldown.

## D. Content in the vertical slice
- One arena, one player archetype, two enemy weight classes, one fragment pickup, one echo ability.
- Solo mode and online rooms for up to four players.
- No campaign, cosmetics, skill tree, shop, ranked ladder or monetization in this slice.

## E. Systems
- Save: best solo score in browser localStorage.
- Settings: no persistent settings menu yet.
- Progression: run score, kills and escalating waves; no permanent power progression.
- Multiplayer: room code, create/join/leave, up to four players, live snapshots.
- Accessibility: high-contrast cyan/violet distinction, text labels, keyboard and touch alternatives. Color-only communication and remappable controls remain future work.

## F. Non-goals
Not an open world, not a 3D MMO, not a pay-to-win game, not a lobby mockup, and not a campaign-first narrative game. The slice prioritizes the echo mechanic and a playable loop.
