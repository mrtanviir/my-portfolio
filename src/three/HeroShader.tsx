import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { MotionValue } from 'motion/react'

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`

const fragment = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform vec2 uRes;
  uniform vec2 uMouse;
  uniform float uScroll;
  varying vec2 vUv;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + 0.17; a *= 0.5; }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uRes.x / uRes.y;
    vec2 p = vec2(uv.x * aspect, uv.y);
    float t = uTime * 0.05;

    // domain-warped flowing light
    vec2 q = vec2(fbm(p * 1.4 + t), fbm(p * 1.4 - t + 3.1));
    vec2 r = vec2(fbm(p * 1.1 + q * 1.9 + vec2(1.7, 9.2) + t * 1.3),
                  fbm(p * 1.1 + q * 1.9 + vec2(8.3, 2.8) - t));
    float f = fbm(p * 1.0 + r * 2.2);

    // light source sits on the left / bottom-left (like the reference)
    float side = smoothstep(1.05, -0.15, uv.x * 0.95 + (1.0 - uv.y) * -0.18 + uScroll * 0.4);

    // cursor light
    vec2 d = (uv - uMouse) * vec2(aspect, 1.0);
    float m = exp(-dot(d, d) * 5.0);

    vec3 ink    = vec3(0.012, 0.031, 0.016);
    vec3 deep   = vec3(0.043, 0.157, 0.063);
    vec3 ocean  = vec3(0.086, 0.369, 0.125);
    vec3 accent = vec3(0.553, 0.961, 0.259);

    vec3 col = mix(ink, deep, smoothstep(0.2, 0.9, f));
    col = mix(col, ocean, side * smoothstep(0.25, 0.85, f) * 1.15);
    col += accent * pow(side, 2.4) * smoothstep(0.45, 1.0, f) * 0.55;
    col += accent * m * (0.12 + 0.25 * f);

    // vertical light bands
    float bands = smoothstep(0.0, 1.0, sin(uv.x * 9.0 + r.x * 3.0 + uTime * 0.08) * 0.5 + 0.5);
    col += ocean * bands * side * 0.06;

    // vignette + scroll fade
    float vig = smoothstep(1.25, 0.35, length((uv - 0.5) * vec2(1.1, 1.3)));
    col *= mix(0.55, 1.0, vig);
    col *= 1.0 - uScroll * 0.65;

    // grain
    col += (hash(uv * uRes + fract(uTime * 7.0)) - 0.5) * 0.035;

    gl_FragColor = vec4(col, 1.0);
  }
`

function Plane({ scroll }: { scroll?: MotionValue<number> }) {
  const { size } = useThree()
  const mat = useRef<THREE.ShaderMaterial>(null)
  const target = useRef(new THREE.Vector2(0.3, 0.4))
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uRes: { value: new THREE.Vector2(1, 1) },
      uMouse: { value: new THREE.Vector2(0.3, 0.4) },
      uScroll: { value: 0 },
    }),
    [],
  )

  useFrame((state, dt) => {
    const u = uniforms
    u.uTime.value += dt
    u.uRes.value.set(size.width, size.height)
    target.current.set(state.pointer.x * 0.5 + 0.5, state.pointer.y * 0.5 + 0.5)
    u.uMouse.value.lerp(target.current, 1 - Math.exp(-dt * 2.5))
    if (scroll) u.uScroll.value = THREE.MathUtils.damp(u.uScroll.value, scroll.get(), 6, dt)
  })

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={mat} vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} depthWrite={false} />
    </mesh>
  )
}

/** Full-bleed animated WebGL gradient with cursor light. */
export default function HeroShader({ scroll, active = true }: { scroll?: MotionValue<number>; active?: boolean }) {
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={[1, 1.5]}
      gl={{ antialias: false, powerPreference: 'high-performance' }}
      frameloop={active ? 'always' : 'never'}
      eventSource={typeof document !== 'undefined' ? document.body : undefined}
      eventPrefix="client"
    >
      <Plane scroll={scroll} />
    </Canvas>
  )
}
