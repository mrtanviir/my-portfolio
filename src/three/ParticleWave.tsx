import { Canvas, useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

const vertex = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  attribute float aRand;
  varying float vAlpha;
  varying float vH;
  void main() {
    vec3 p = position;
    float w = sin(p.x * 0.55 + uTime * 0.7) * 0.45
            + sin(p.y * 0.8 + uTime * 0.5) * 0.35
            + sin((p.x + p.y) * 0.3 + uTime * 0.9) * 0.25;
    float d = distance(p.xy, uMouse * vec2(9.0, 4.0));
    w += exp(-d * d * 0.12) * 1.2;
    p.z = w;
    vH = w;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (2.2 + aRand * 1.6) * (6.0 / -mv.z);
    vAlpha = smoothstep(14.0, 4.0, -mv.z);
  }
`

const fragment = /* glsl */ `
  varying float vAlpha;
  varying float vH;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    vec3 c = mix(vec3(0.09, 0.42, 0.14), vec3(0.65, 0.98, 0.38), smoothstep(-0.4, 1.4, vH));
    gl_FragColor = vec4(c, (1.0 - d * 2.0) * vAlpha * 0.9);
  }
`

function Points() {
  const ref = useRef<THREE.Points>(null)
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uMouse: { value: new THREE.Vector2() } }), [])
  const [positions, rands] = useMemo(() => {
    const cols = 140
    const rows = 70
    const pos = new Float32Array(cols * rows * 3)
    const r = new Float32Array(cols * rows)
    let k = 0
    for (let i = 0; i < cols; i++)
      for (let j = 0; j < rows; j++) {
        pos[k * 3] = (i / (cols - 1) - 0.5) * 22
        pos[k * 3 + 1] = (j / (rows - 1) - 0.5) * 11
        pos[k * 3 + 2] = 0
        r[k] = Math.random()
        k++
      }
    return [pos, r]
  }, [])

  useFrame((state, dt) => {
    uniforms.uTime.value += dt
    uniforms.uMouse.value.lerp(state.pointer, 1 - Math.exp(-dt * 3))
  })

  return (
    <points ref={ref} rotation={[-1.05, 0, 0]} position={[0, -1.2, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aRand" args={[rands, 1]} />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

/** Interactive particle wave field (reacts to the cursor). */
export default function ParticleWave({ active = true }: { active?: boolean }) {
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      frameloop={active ? 'always' : 'never'}
      eventSource={typeof document !== 'undefined' ? document.body : undefined}
      eventPrefix="client"
    >
      <Points />
    </Canvas>
  )
}
