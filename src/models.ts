import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// Each profile is read bottom to top. Heights and radii are fractions of one atlas cell.
type Profile = [height: number, radius: number][]
const skull: Profile = [
  [0.43, 0],
  [0.44, 0.083],
  [0.475, 0.091],
  [0.51, 0.115],
  [0.535, 0.15],
  [0.58, 0.18],
  [0.65, 0.189],
  [0.72, 0.166],
  [0.77, 0.1],
  [0.79, 0],
]
const profiles: Record<number, Profile> = {
  0: [
    [0.02, 0],
    [0.02, 0.14],
    [0.06, 0.136],
    [0.09, 0.066],
    [0.17, 0.048],
    [0.45, 0.049],
    [0.49, 0.087],
    [0.56, 0.09],
    [0.6, 0.17],
    [0.74, 0.17],
    [0.81, 0.14],
    [0.86, 0.12],
    [0.91, 0.05],
    [0.96, 0],
  ],
  2: [
    [0.07, 0],
    [0.07, 0.29],
    [0.1, 0.3],
    [0.32, 0.28],
    [0.34, 0.3],
    [0.37, 0.29],
    [0.64, 0.28],
    [0.67, 0.3],
    [0.69, 0.28],
    [0.84, 0.28],
    [0.87, 0.3],
    [0.9, 0.29],
    [0.91, 0],
  ],
  4: [
    [0.025, 0],
    [0.025, 0.23],
    [0.08, 0.24],
    [0.16, 0.209],
    [0.2, 0.24],
    [0.24, 0.218],
    [0.26, 0.203],
    [0.75, 0.203],
    [0.77, 0.25],
    [0.81, 0.24],
    [0.87, 0.178],
    [0.935, 0.09],
    [0.958, 0.06],
    [0.96, 0],
  ],
  9: [
    [0.14, 0],
    [0.15, 0.26],
    [0.24, 0.3],
    [0.41, 0.24],
    [0.54, 0.253],
    [0.65, 0.238],
    [0.72, 0.19],
    [0.77, 0.122],
    [0.789, 0],
  ],
  11: [
    [0.01, 0],
    [0.01, 0.035],
    [0.16, 0.035],
    [0.18, 0.05],
    [0.2, 0.035],
    [0.425, 0.035],
    ...skull,
    [0.79, 0.033],
    [0.955, 0],
  ],
  14: [
    [0.03, 0],
    [0.05, 0.21],
    [0.13, 0.32],
    [0.26, 0.32],
    [0.32, 0.27],
    [0.61, 0.27],
    [0.67, 0.32],
    [0.79, 0.32],
    [0.87, 0.26],
    [0.905, 0],
  ],
}

// Wrap the painted front over the curved surface. Sample a narrow patch of
// bone on the back of a head so the face only appears on the front.
function turned(index: number, profile: Profile) {
  const mesh = new T.LatheGeometry(
    profile.map(([h, r]) => new T.Vector2(r, h)),
    24,
  )
  const { position, uv } = mesh.attributes
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i),
      y = position.getY(i),
      z = position.getZ(i)
    let u = 0.5 + x,
      v = y
    if ((index === 11 && y > 0.425 && y < 0.8) || index === 9) {
      // Offset the jaw forward and taper it under the cheekbones.
      const jaw =
        1 - T.MathUtils.smoothstep(y, index === 11 ? 0.47 : 0.23, index === 11 ? 0.59 : 0.51)
      position.setZ(i, z * 1.08 + jaw * (index === 11 ? 0.105 : 0.12))
      const rear = T.MathUtils.smoothstep(-z, 0, 0.09)
      u = T.MathUtils.lerp(u, 0.405 + x * 0.35, rear)
      v = T.MathUtils.lerp(v, 0.66 + (y - 0.6) * 0.23, rear)
    }
    uv.setXY(i, u, v)
  }
  mesh.computeVertexNormals()
  return mesh
}

function box(index: number) {
  const [width, height, depth, bottom] =
    index === 12
      ? [0.87, 0.52, 0.36, 0.05]
      : index === 6
        ? [0.86, 0.41, 0.51, 0.04]
        : [0.86, 0.71, 0.72, 0.04]
  const mesh = new T.BoxGeometry(width, height, depth).translate(0, bottom + height / 2, 0)
  const { uv, normal } = mesh.attributes
  for (let i = 0; i < uv.count; i++) {
    const lid = Math.abs(normal.getY(i)) > 0
    const side = Math.abs(normal.getX(i)) > 0
    const u = 0.5 + (uv.getX(i) - 0.5) * (side ? 0.31 : width * 0.94)
    const v = lid
      ? bottom + height - 0.035 + uv.getY(i) * 0.085
      : bottom + 0.02 + uv.getY(i) * (height - 0.04)
    uv.setXY(i, u, v)
  }
  return mesh
}

export function prop(index: number, size: number) {
  const geometry = profiles[index] ? turned(index, profiles[index]) : box(index)
  const uv = geometry.getAttribute('uv')
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, ((index % 4) + uv.getX(i)) / 4, (3 - Math.floor(index / 4) + uv.getY(i)) / 4)
  }
  return geometry.scale(size, size, size)
}

// One static batch for each texture. Keep depth and face shading even on mobile.
export function bake(parts: T.BufferGeometry[]) {
  const model = mergeGeometries(parts)
  const n = model.getAttribute('normal')
  const colors = []
  for (let i = 0; i < n.count; i++) {
    const light = 0.55 + 0.42 * Math.abs(n.getZ(i)) + 0.36 * n.getY(i) - 0.12 * n.getX(i)
    colors.push(light, light, light)
  }
  model.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  parts.forEach((part) => part.dispose())
  return model
}
