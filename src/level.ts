export const fixtures = [
  { x: -4, z: 4.8, index: 2, size: 1.2, radius: 0.36 },
  { x: 4.55, z: 7, index: 11, size: 2.3, radius: 0.21 },
  { x: -4.7, z: 10.2, index: 4, size: 3.5, radius: 0.82 },
  { x: 3.7, z: 11, index: 9, size: 1.2, radius: 0.28 },
  { x: -4.6, z: 25, index: 4, size: 3.4, radius: 0.8 },
  { x: 4.7, z: 39, index: 4, size: 3.5, radius: 0.82 },
  { x: 3.42, z: 4.9, index: 4, size: 2.95, radius: 0.68 },
  { x: -2.4, z: 18.8, index: 2, size: 1.6, radius: 0.5 },
  { x: 3.7, z: 34, index: 2, size: 1.8, radius: 0.57 },
]

// Coordinates use Three's world convention here, including negative Z down the line.
export type Contact = {
  point: number[]
  normal: number[]
  doorLift?: number
}
export type SurfaceHit = Contact & { distance: number; fixture?: number; crate?: number }
export type Scar = Contact & { cell: number; size: number; at: number }
export const scarLimit = 48
