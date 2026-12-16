import * as T from 'three'
import { bake, prop } from './models'

// Keep both brass ends of the painted vat. Replace the section between the
// collars with a transparent sleeve and suspend a separate skull inside.
export function buildVat(size: number, material: T.MeshBasicMaterial, clock: { value: number }) {
  const shell = prop(4, size)
  const positions = shell.attributes.position
  const indices = shell.index!.array
  const caps: number[] = []
  for (let i = 0; i < indices.length; i += 3) {
    const y =
      (positions.getY(indices[i]) +
        positions.getY(indices[i + 1]) +
        positions.getY(indices[i + 2])) /
      (3 * size)
    if (y < 0.26 || y > 0.75) caps.push(indices[i], indices[i + 1], indices[i + 2])
  }
  shell.setIndex(caps)
  const vat = new T.Mesh(bake([shell]), material)
  const glass = new T.Mesh(
    new T.CylinderGeometry(size * 0.204, size * 0.204, size * 0.505, 32, 1, false),
    new T.ShaderMaterial({
      uniforms: { clock },
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      vertexShader: `
        varying vec2 v;
        varying vec3 N,V;
        void main(){
          v=uv;
          vec4 eye=modelViewMatrix*vec4(position,1.);
          V=-eye.xyz;
          N=normalMatrix*normal;
          gl_Position=projectionMatrix*eye;
        }`,
      fragmentShader: `
        uniform float clock;
        varying vec2 v;
        varying vec3 N,V;
        void main(){
          vec3 n=normalize(N);
          float facing=abs(dot(n,normalize(V)));
          float edge=pow(1.-facing,2.);
          float shine=pow(max(0.,dot(n,normalize(vec3(-.69,.1,.7)))),110.);
          float seal=exp(-19.*min(v.y,1.-v.y));
          vec2 bubble=v*vec2(32.,8.);
          bubble.y-=clock*(.58+fract(sin(floor(bubble.x)*18.63)*23.3));
          float air=1.-smoothstep(.015,.079,length(fract(bubble)-.5));
          vec3 light=vec3(.64,.008,.21)+vec3(.43,.15,.22)*(seal+edge)+vec3(.52,.77,.96)*(shine+air);
          float a=gl_FrontFacing?.19+.67*edge+.42*seal+.48*shine+air:.87;
          gl_FragColor=vec4(light,a);
        }`,
    }),
  )
  glass.position.y = size * 0.504
  const skull = new T.Mesh(bake([prop(9, size * 0.466)]), material.clone())
  skull.material.color.setRGB(1.6, 0.67, 1.08)
  vat.add(glass, skull)
  return { vat, glass, skull }
}
