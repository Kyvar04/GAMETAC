# Changelog

## 0.1.0 — Initial vertical slice
- Added original Rift arena concept, title screen and responsive HUD.
- Added solo arena loop, waves, enemies, shooting, dashing, temporal echoes and fragment pickups.
- Added mobile joystick and touch actions.
- Added WebSocket room server for up to four cross-platform players.
- Added PWA manifest, service worker and SVG identity assets.
- Added initial automated simulation tests and production documentation.
- Replaced external WebSocket dependency with a small native Node.js RFC 6455 transport so the prototype runs without npm runtime dependencies.
- Added static web asset serving and automated two-client WebSocket smoke coverage.
