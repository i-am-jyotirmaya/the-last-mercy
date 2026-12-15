# Part One saves

The game keeps one resume slot and one retry checkpoint for The Census. A new run replaces the slot. The ending stores the chosen name. There is no advance into Part Two.

- Saves run at phase changes, every 20 seconds of play, on pause, and when the page is hidden. Pausing is the quickest way to save before closing a tab.
- Continue restores the last snapshot, including positions, attacks, projectiles, pickups, health, ward and register order. Retry checkpoint goes back to the start of the encounter. Death cannot replace the save.
- Local storage works without Firebase. If storage is blocked, the menu reports session-only progress. Without the project ID the production build excludes the cloud module.

## Connect your project

1. Register a Firebase web app, enable Anonymous sign-in and create the default Firestore database.
2. Review `firestore.rules`. For a dedicated project publish it with the Firebase CLI using `firebase deploy --only firestore:rules --project YOUR_PROJECT_ID`. For an existing shared database, integrate the path rule with your existing rules first. Deploying this file as-is replaces the active rules.
3. Copy `.env.example` to `.env.local`. Map the web app's apiKey, projectId, appId and authDomain fields to the matching VITE_FIREBASE variables. These values are public client configuration. Keep server credentials out of the client and Git.
4. Run `npm run build` and publish the new contents of `dist/`. The already published device-only build will stay local until rebuilt.
5. Start a game, pause, and check for “Saved · Cloud connected”. Inspect `players/{uid}/saves/census`. To test recovery, remove only the `the-last-mercy:census:v1` localStorage key and reload in that same browser profile. Leave Firebase Auth storage intact.

The anonymous UID identifies one browser profile. A new phone or cleared authentication storage gets a separate identity. Cross-device account linking is outside Part One. Wait for the cloud check before starting a fresh run if restoring a remote slot. Saves use a transaction to prefer the later client timestamp. Network errors leave the local slot intact and retry on reconnect or the next save. A single active tab is recommended.

Firebase references include [anonymous sign-in](https://firebase.google.com/docs/auth/web/anonymous-auth), [transactions](https://firebase.google.com/docs/firestore/manage-data/transactions) and [rules conditions](https://firebase.google.com/docs/firestore/security/rules-conditions).
