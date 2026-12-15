# The Last Mercy

## I · The Causeway

Hallow went silent nineteen years ago. Now MERCY-47 hears a second heartbeat.

A short, replayable first-person demo. Clear the bridge, break the seal at the gate, evade the Custodian’s pulses and listen at the altar. The story ends there for this build. Expect stylized gore, body horror and flashing light.

### Play

Use Node.js 22.12+ and npm. Run `npm ci`, then `npm run dev` and open the local address printed by Vite. The game needs WebGL 2. Rotate phones to landscape. To test from a phone on the same trusted network, start Vite with `npm run dev -- --host` and open the network address.

| Action | Desktop | Touch |
| --- | --- | --- |
| Move | W A S D | Left stick |
| Look | Mouse or arrow keys | Swipe the scene |
| Pulsar | Click or Space, hold to repeat | Hold the lightning button and drag to aim |
| Gate / altar | E when prompted | Tap the prompt |
| Pause | P or release mouse capture | Pause button |
| Sound | M or title speaker | Title speaker |

The Pulsar finishes each charge automatically. Aim through the discharge. Walk over a medkit when injured to regain up to 35 health. The diamond shows the distance to the next interaction. Fullscreen is optional and depends on browser support.

### Build and verify

- `npm run build` checks TypeScript and creates a static build in `dist/`. Serve that folder with `npm run preview`.
- `npm run standalone` produces a portable `standalone/index.html` with local art, fonts, scripts and audio embedded. Open it in a desktop browser. Mobile file preview apps may block scripts.
- After building, run `npx playwright install chromium` once, then `npm test`. To use an installed Chromium binary instead, set `CHROMIUM_PATH` to its executable path.
- `npm run format` formats the source and tests.

### Code map

| Module | Responsibility |
| --- | --- |
| src/game.ts | Movement, targeting, charge timing, enemy behaviour and encounter progression. Takes an input snapshot and elapsed seconds. |
| src/scene.ts | Three.js perspective camera, static mesh batches, the lifting door, sprite animation and effects. |
| src/controls.ts | Keyboard, mouse capture, drag fallback and independent touch pointers. |
| src/hud.ts | First-person sprite, vitals, objective marker, interaction and damage feedback. |
| src/audio.ts | Howler music transitions, stereo effects and mute. |
| src/main.ts | Loading, screen transitions and the frame loop. |

The existing project art and original score supply the WebP sheets and MP3 cues in `src/assets/`. Animation indices are zero-based, left to right, top to bottom. The three enemies share the timing table in `src/clips.json`. The sound sprite in `src/sounds.json` stores offsets and durations in milliseconds, plus individual gains.

This is a style test with one route and one weapon. Enemies are animated billboards in a 3D environment. The player collides with the bridge bounds, gate and enemies. Decorative props have no collision. Campaign progression and other weapons are outside this demo.
