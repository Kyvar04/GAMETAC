# Test plan

## Automated
Run `npm test` for initialization, bounds, player membership, simulation progression and hostile numeric input. Run `npm run check` for JavaScript syntax.

## Manual browser matrix
- Desktop Chromium: menu, solo, movement, aiming, firing, dash, echo, pause, restart and results.
- Android Chrome: install PWA, touch joystick, dash/echo, orientation changes, background/resume.
- Two browser clients: create room, join same code, observe both players, enemy synchronization and leave handling.

## Performance targets (targets, not measured claims)
- Aim for 60 FPS on mainstream mobile devices; maintain at least 30 FPS on modest devices.
- Snapshot cadence target ~30 Hz.
- Keep initial app shell small; avoid large raster assets.

## Known unverified areas
Physical Android installation, APK/AAB compilation, mobile device thermal/memory behavior, long-duration multiplayer, packet loss/reconnection, concurrent room load and public internet security require external environment testing.
