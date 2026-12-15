import { initializeApp, type FirebaseOptions } from 'firebase/app'
import { getAuth, signInAnonymously } from 'firebase/auth'
import { doc, getFirestore, runTransaction } from 'firebase/firestore/lite'
import { decode, type Slot } from './snapshot'

export async function connect(config: FirebaseOptions) {
  const app = initializeApp(config)
  const auth = getAuth(app)
  await auth.authStateReady()
  const user = auth.currentUser ?? (await signInAnonymously(auth)).user
  const ref = doc(getFirestore(app), 'players', user.uid, 'saves', 'census')
  return (local?: Slot) =>
    runTransaction(ref.firestore, async (tx) => {
      const saved = await tx.get(ref)
      const remote = decode(saved.data()?.payload)
      if (remote && (!local || remote.updatedAt >= local.updatedAt)) return remote
      if (local) tx.set(ref, { payload: JSON.stringify(local) })
      return local
    })
}
