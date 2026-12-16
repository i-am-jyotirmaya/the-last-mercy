# The Last Mercy

## I · The Causeway

Hallow went silent nineteen years ago. Now MERCY-47 hears a second heartbeat.

[Play Part One · The Census](https://i-am-jyotirmaya.github.io/the-last-mercy/part-one/) · [Main menu and demo](https://i-am-jyotirmaya.github.io/the-last-mercy/)

The original demo runs on the outdoor bridge. Story Mode enters the Hallow reclamation works. A new run opens with a 23-second prologue. Existing saves can use Replay prologue without replacing the current run. A second scene introduces the Custodian. Press Space or tap Skip to return to play.

Read Admissions and Burials in either order. Survive each recall, break the seal and evade the Custodian. A decision at the altar ends Part One. See the [chapter outline](CHAPTER.md) for the remaining parts. Expect stylized gore, body horror and flashing light.

Pause to save immediately. Continue restores the most recent autosave. Retry after death returns to the start of the encounter. New run and Play again replace the current slot. Device saves work by default. See [Firebase setup](SAVES.md) to enable cloud saves.

### Play

Use Node.js 22.12+ and npm. Run `npm ci`, then `npm run dev` and open the local address printed by Vite. The game needs WebGL 2. Rotate phones to landscape. To test from a phone on the same trusted network, start Vite with `npm run dev -- --host` and open the network address.

| Action | Desktop | Touch |
| --- | --- | --- |
| Move | W A S D | Left stick |
| Look | Mouse or arrow keys | Swipe the scene |
| Pulsar | Click or Space, hold to repeat | Hold the lightning button and drag to aim |
| Registers / gate / altar | E when prompted | Tap the prompt |
| Pause | P or release mouse capture | Pause button |
| Sound | M or speaker button | Speaker button |

The Pulsar finishes each charge automatically. Aim through the discharge. Walk over a medkit to restore up to 35 health. Excess healing becomes ward, which absorbs damage first. Fallen enemies drop cells worth 15 ward. Open supply crates for 30 ward. Use E or the touch prompt to collect nearby items. The diamond shows the distance to the next interaction. Press F or tap the fullscreen icon to toggle fullscreen. On iPhones without browser fullscreen support, add the game to the Home Screen and launch it there.

### Build and verify

- `npm run build` checks TypeScript and creates a static build in `dist/`. Serve that folder with `npm run preview`.
- `npm run standalone` produces a portable `standalone/index.html` with local art, fonts, scripts and audio embedded. Open it in a desktop browser. Mobile file preview apps may block scripts.
- After building, run `npx playwright install chromium` once, then `npm test`. To use an installed Chromium binary instead, set `CHROMIUM_PATH` to its executable path.
- `npm run format` formats the source and tests.

### Code map

| Module | Responsibility |
| --- | --- |
| src/game.ts | Movement, targeting, charge timing, enemy behaviour and encounter progression. Takes an input snapshot and elapsed seconds. |
| src/census.ts, src/encounters.ts | Story entries, decisions, attack patterns and enemy steering. |
| src/snapshot.ts, src/saves.ts, src/cloud.ts | Save validation, device storage and optional Firebase sync. |
| src/film.ts | Timed shots, camera movement, caption and sound cues. |
| src/factory.ts, src/vat.ts, src/impacts.ts | Machinery, glass vessels, ray intersections, debris and marks. |
| src/scene.ts, src/lighting.ts | Three.js perspective camera, static mesh batches, the lifting door, sprite animation and effects. |
| src/controls.ts | Keyboard, mouse capture, drag fallback and independent touch pointers. |
| src/hud.ts | First-person sprite, vitals, objective marker, interaction and damage feedback. |
| src/audio.ts | A shared music player, Howler stereo effects and mute. |
| src/main.ts | Loading, screen transitions and the frame loop. |

The existing project art and original score supply the WebP sheets and MP3 cues in `src/assets/`. Animation indices are zero-based, left to right, top to bottom. The four enemies share the timing table in `src/clips.json`. The sound sprite in `src/sounds.json` stores offsets and durations in milliseconds, plus individual gains.

Part One introduces the Pulsar. Enemies are animated billboards in a 3D environment. The factory uses solid machinery, vats with transparent glass and independently moving skulls, and a pulsing organic core. The incubator illustrations are inset into the walls. The Joined enters during the second recall. Move clear when it marks the floor.

Break vats for cells, or shatter drums and exposed skulls. A shattered supply crate drops two cells. Walls and doors retain impact decals and stay standing. Saves retain broken objects and the last 48 marks. Existing saves load with clean surfaces.
