import { Vector2 } from 'three'

export const registers = [
  {
    name: 'Admissions',
    pos: new Vector2(-3.55, 13),
    entry:
      'ADMISSIONS   /   47\nIria Vale, bell keeper. Admitted with a second pulse.\nShe asked us to leave it alone.',
  },
  {
    name: 'Burials',
    pos: new Vector2(3.55, 17),
    entry:
      'BURIALS   /   47\nIria Vale. Cause of death: successful treatment.\nWitness signature: MERCY-47.',
  },
]
export type Verdict = 'keep' | 'release'
export const verdicts = {
  keep: 'The stone takes your signature. Iria stops breathing.\nA familiar voice says, “Wake Forty-Eight.”',
  release:
    'You give the pulse back to Iria. Your hands go cold.\nShe opens her eyes. “Why are you wearing my face?”',
}
