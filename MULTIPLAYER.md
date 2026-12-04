# Multiplayer protocol

- Transport: WebSocket JSON messages.
- Room capacity: four clients.
- `create` / `join`: `{type, room, name}`.
- `joined`: `{type, room, playerId, players}`.
- `input`: `{type:"input", input:{mx,my,angle,shoot,dash,echo}}`.
- `state`: `{type:"state", world}` snapshot broadcast by the server.
- `notice` and `error`: human-readable messages.

The server simulates online movement, firing, enemy AI, damage, drops, score and outcomes. Clients cannot submit score or enemy health. The server clamps movement axes and angle and limits WebSocket payload size. The prototype has no authentication, persistent rooms, reconnect token, matchmaking, authoritative anti-cheat audit, TLS termination or abuse-rate limiter. It is intended for local testing or a trusted private host only.
