# Backend operations

The backend is a small Node.js process with an in-memory room registry. It requires no database or paid provider. Start with `npm install && npm start`. `GET /health` returns service status and active room count.

Rooms disappear when empty or when the process restarts. For production, add a persistent profile store, authentication, room TTLs, observability, horizontal scaling strategy and a managed TLS reverse proxy. Do not describe this single-process room registry as a globally hosted service.
