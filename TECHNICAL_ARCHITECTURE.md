# Technical architecture

## Stack decision
Canvas 2D + vanilla ES modules + CSS + Node.js + native Node.js HTTP upgrade / WebSocket transport. This is smaller and easier to ship to browsers and Android PWA than a Unity/Godot runtime for this 2D game. The same game simulation module is imported by the browser and Node server.

## Modules
- Core/game rules: `src/game.js` (world state, player input, enemy simulation, collisions, waves, snapshots).
- Client: `src/app.js` (input, Canvas rendering, menu/HUD, PWA registration, WebSocket client).
- Transport/backend: `server/index.js` (room lifecycle, input validation, server tick, broadcast).
- Assets: SVG logo and icon; game entities are drawn procedurally.

## Runtime
Browser runs local simulation for solo. Online clients send input intent; server owns the online world simulation and broadcasts snapshots at approximately 30 Hz. Room state is in-memory in this prototype.

## Platform strategy
Web is the primary runtime. Android uses responsive touch controls and can install the PWA. A Trusted Web Activity or Capacitor wrapper can package the same client after HTTPS deployment. No separate Android gameplay code is needed for the PWA route.

## Configuration
`PORT` (default 8787) and `HOST` (default 0.0.0.0) configure the server. No credentials or third-party API keys are required.
