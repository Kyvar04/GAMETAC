# Asset inventory

| Asset | Path | Format | Use | Status |
|---|---|---|---|---|
| Application icon | `assets/icons/icon.svg` | SVG | PWA icon / app identity | Present |
| Primary wordmark | `assets/branding/logo.svg` | SVG | Branding / title treatment reference | Present |
| Arena background | Procedural in `src/app.js` | Canvas 2D | Grid, radial light and boundary | Implemented in code |
| Player character | Procedural in `src/app.js` | Canvas 2D | Angular cyan/varying player ship | Implemented in code |
| Standard enemy | Procedural in `src/app.js` | Canvas 2D | Coral Drifter | Implemented in code |
| Heavy enemy | Procedural in `src/app.js` | Canvas 2D | Violet heavy Drifter | Implemented in code |
| Temporal echo | Procedural in `src/app.js` | Canvas 2D | Violet echo ring | Implemented in code |
| Projectile / shard | Procedural in `src/app.js` | Canvas 2D | Combat and pickup feedback | Implemented in code |
| Music / sound effects | — | — | Audio layer | Not implemented in 0.1.0 |

No external sprite or audio file is referenced by the runtime. Google Fonts are progressive enhancement only; system fallbacks are defined in CSS.
