# Deployment guide

## Web / PWA
1. Deploy the project on a Node-capable host with HTTPS.
2. Set `PORT` to the platform-provided port; expose the HTTP and WebSocket endpoint through the same TLS reverse proxy.
3. Verify `/health`, then load the game and test the PWA install prompt.
4. Configure the online server URL if the client is hosted separately (the current client defaults to same host on port 8787; production reverse proxy should route WSS on the public origin/port).

## Android PWA
1. Publish the Web app over HTTPS.
2. Test installability in Chrome on a physical Android device.
3. For a Play Store package, configure Bubblewrap/TWA or Capacitor, Android application ID, signing key, Digital Asset Links (`/.well-known/assetlinks.json`) and Play Console metadata.
4. Build and sign an APK/AAB in an Android SDK environment. Keep signing credentials outside source control.

No APK/AAB is included in this delivery because Android SDK/Gradle and production signing credentials were not available/verified in this environment.

## Local multiplayer
Start `npm start`, open the same host address on two devices, create a room on one and join it on the other. Ensure TCP 8787 is reachable on the LAN. For public internet use, require TLS/WSS and apply the security work listed in `SECURITY.md`.
