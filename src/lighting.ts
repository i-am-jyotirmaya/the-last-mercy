import * as THREE from 'three'
import type { Game } from './game'

// One shared set of uniforms for the whole bridge. Its lamps are six metres
// apart, so a fragment only needs the nearest pair, regardless of bridge length.
export class BridgeLighting {
  private time = { value: 0 }
  private charge = { value: 0 }
  private impact = { value: new THREE.Vector4() }
  private rupture = { value: new THREE.Vector3() }

  apply(material: THREE.MeshBasicMaterial) {
    material.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, {
        clock: this.time,
        flare: this.charge,
        rupture: this.rupture,
        impact: this.impact,
      })
      shader.vertexShader =
        'varying vec3 bridgePos;\n' +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          '#include <begin_vertex>\nbridgePos = (modelMatrix * vec4(position,1.)).xyz;',
        )
      shader.fragmentShader =
        `
       varying vec3 bridgePos;
       uniform float clock;
       uniform float flare;
       uniform vec3 rupture;
       uniform vec4 impact;
     ` +
        shader.fragmentShader.replace(
          '#include <opaque_fragment>',
          `
       vec3 p=bridgePos;
       float bay=mod(p.z,6.)-3.;
       vec3 local=vec3(abs(p.x)-5.1,p.y-2.5,bay);
       vec3 lamp=p.z > -22.? vec3(.13,1.25,1.43) : vec3(2.25,.21,.045);
       float flicker=.91+.06*sin(clock*7.+p.z)+.03*sin(clock*17.-p.z);
       float torch=flicker/(1.+dot(local,local)*.42);
       vec3 eye=cameraPosition-p;
       float light=flare/(1.+dot(eye,eye)*.25);
       vec3 stone=outgoingLight;
       // Dense metal grain on exposed pipes, struts and bone.
       #ifndef USE_MAP
         vec3 grain=fract(p*vec3(39.3,70.1,42.7));
         float rough=fract(dot(grain,grain.yzx+11.4));
         outgoingLight*=.55+.48*rough;
       #endif
       float overhead=1.-smoothstep(0.,3.,abs(bay));
       outgoingLight*=vec3(.62,.66,.92)+lamp*(torch*1.7+.36*overhead);
       outgoingLight+=vec3(.48,.006,.038)*exp(-.76*abs(abs(p.z)-22.))*stone.r;
       outgoingLight+=vec3(1.,.03,.33)*light*(stone.r+.065);
       vec3 offset=p-impact.xyz;
       outgoingLight+=vec3(1.,.19,.059)*impact.w/(1.+dot(offset,offset)*6.);
       // The tubes reflect a periodic moving band of light from the exhaust fans.
       float fanShadow=sin(clock*6.2+p.x*1.23+bay*1.77);
       outgoingLight*=.84+.16*fanShadow*overhead;
       vec3 N=normalize(cross(dFdx(p),dFdy(p)));
       vec3 V=normalize(eye);
       vec3 L=normalize(vec3(sign(p.x)*2.32-p.x,6.26-p.y,-bay));
       float rim=pow(1.-clamp(abs(dot(N,V)),0.,1.),3.);
       float gloss=pow(max(0.,dot(N,normalize(V+L))),24.);
       outgoingLight+=lamp*(gloss*.095+rim*.05)*(.32+overhead);
       if(p.y<.09){
         // Glancing light on wet pavers. The stone grain breaks up the reflections.
         vec3 view=normalize(eye);
         float sheen=smoothstep(.02,.24,stone.r)*(1.-abs(view.y));
         float streak=exp(-2.1*abs(abs(p.x)-3.65+stone.g*4.));
         outgoingLight+=sheen*(lamp*streak*(.18+.6*overhead)+vec3(.052,.04,.095));
         float d=distance(p.xz,rupture.xy);
         outgoingLight+=vec3(.6,.002,.012)*rupture.z*(1.-smoothstep(1.92,2.15,d));
       }
       #include <opaque_fragment>
     `,
        )
    }
    return material
  }

  update(game: Game, time: number) {
    this.time.value = time
    this.charge.value = game.power * 0.9 + game.flash * 3.4
    const last = game.bursts.at(-1)
    if (last) {
      const [x, y, z] = last.point
      this.impact.value.set(x, y, z, 1.8 * Math.exp(-8 * (game.time - last.at)))
    } else this.impact.value.w = 0
    const strike = game.groundAttack
    if (strike) this.rupture.value.set(strike.aim.x, -strike.aim.y, 1 - strike.attack * 0.62)
    else this.rupture.value.z = 0
  }
}

// Depth-tested world-space ash. The wind runs on simulation time, including pause.
export function ashField() {
  const points = new THREE.BufferGeometry()
  const seeds = new Float32Array(600 * 3)
  for (let i = 0; i < seeds.length; i++) seeds[i] = Math.random()
  points.setAttribute('position', new THREE.BufferAttribute(seeds, 3))
  const clock = { value: 0 }
  const material = new THREE.ShaderMaterial({
    uniforms: { clock },
    depthWrite: false,
    transparent: true,
    blending: THREE.AdditiveBlending,
    vertexShader: `
     uniform float clock;
     varying float glow;
     void main(){
       vec3 p=position*vec3(12.,7.,54.)-vec3(6.,0.,48.);
       p.x+=sin(p.z*.8+clock*.7)*.63;
       p.y=mod(p.y+clock*(.25+position.x*.42),7.);
       vec4 eye=modelViewMatrix*vec4(p,1.);
       glow=smoothstep(0.,1.,p.y)*(1.-smoothstep(4.,7.,p.y))*(1.-smoothstep(8.,26.,-eye.z));
       gl_Position=projectionMatrix*eye;
       gl_PointSize=clamp(12./max(1.,-eye.z),1.,5.);
     }`,
    fragmentShader: `
     varying float glow;
     void main(){
       float a=1.-smoothstep(.1,.5,length(gl_PointCoord-.5));
       gl_FragColor=vec4(1.,.55,.25,a*glow);
     }`,
  })
  const mesh = new THREE.Points(points, material)
  mesh.frustumCulled = false
  return { mesh, clock }
}

// Camera-facing additive quads for all fixtures and wisps share one draw call.
export class Haze {
  private clock = { value: 0 }
  private lights: number[][] = []
  private color = new THREE.Color()
  add(x: number, y: number, z: number, color: number, w: number, h: number, steam = false) {
    this.color.set(color)
    this.lights.push([x, y, -z, ...this.color.toArray(), w, h, Number(steam)])
  }
  build() {
    const geometry = new THREE.InstancedBufferGeometry()
    const plane = new THREE.PlaneGeometry()
    geometry.setIndex(plane.index)
    geometry.setAttribute('position', plane.attributes.position)
    const attributes = ['anchor', 'tint', 'shape']
    attributes.forEach((name, i) => {
      const data = this.lights.flatMap((l) => l.slice(3 * i, 3 * i + 3))
      geometry.setAttribute(name, new THREE.InstancedBufferAttribute(new Float32Array(data), 3))
    })
    geometry.instanceCount = this.lights.length
    const material = new THREE.ShaderMaterial({
      uniforms: { clock: this.clock },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        attribute vec3 anchor,tint,shape;
        uniform float clock;
        varying vec2 v;
        varying vec3 rgb;
        varying float a;
        void main(){
          float id=float(gl_InstanceID);
          float t=fract(clock*.37+id*.214);
          vec3 p=anchor;
          float alpha=.48+.07*sin(clock*4.+id)+.04*cos(clock*23.+id);
          float size=1.;
          if(shape.z>.5){
            p.x-=sign(p.x)*t*.85;
            p.y+=t*2.35;
            p.z+=sin(t*5.+id)*.35;
            size=.35+t;
            alpha=.21*sin(t*3.14159);
          }
          vec4 eye=modelViewMatrix*vec4(p,1.);
          eye.xy+=position.xy*shape.xy*size;
          v=position.xy*2.;
          a=alpha*smoothstep(.35,1.7,-eye.z)*(1.-smoothstep(12.,28.,-eye.z));
          rgb=tint;
          gl_Position=projectionMatrix*eye;
        }`,
      fragmentShader: `
        varying vec2 v;
        varying vec3 rgb;
        varying float a;
        void main(){
          float falloff=max(0.,1.-length(v));
          gl_FragColor=vec4(rgb,a*falloff*falloff);
        }`,
    })
    const mesh = new THREE.Mesh(geometry, material)
    mesh.frustumCulled = false
    return mesh
  }
  update(t: number) {
    this.clock.value = t
  }
}
