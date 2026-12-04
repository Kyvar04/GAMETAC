# Security notes

- Never put private keys or provider secrets in browser assets.
- Online score and world simulation are server-owned; client sends only intent.
- WebSocket payloads are limited to 4 KiB; names are length-limited and basic HTML delimiters removed.
- This is not production-hardened: no identity/authentication, origin allowlist, IP/user rate limits, abuse reporting, TLS termination, persistent audit log or DDoS protection.
- Deploy behind HTTPS/WSS, configure allowed origins, apply per-IP and per-room rate limits, validate all messages with a strict schema, and monitor resource use before public release.
