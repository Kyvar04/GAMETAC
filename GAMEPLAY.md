# Gameplay specification

## Player state
Position, velocity, health (100), facing angle, fire timer, dash duration/cooldown, echo cooldown, recent movement trail, alive flag and per-run score.

## Combat
Energy shots travel in a straight line and deal 25 damage. Standard Drifters have 50 health; heavy Drifters have 100 health and deal more contact damage. Enemies pursue a living player, but can be distracted by a temporal echo.

## Abilities
- Dash: short burst, 2.1-second cooldown.
- Echo: 8-second cooldown; replays the recorded trail for about three seconds. On expiry, damages nearby enemies.

## Run outcome
A run ends when every player is down. Results show fragments/score, wave and kills. Best solo score is saved locally.

## Difficulty
Spawn allowance scales with wave; enemy movement speed rises gradually. Heavy enemies become possible after wave two. Further balancing requires playtesting telemetry.
