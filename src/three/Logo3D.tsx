import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Float, Lightformer, Sparkles } from '@react-three/drei'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { MotionValue } from 'motion/react'
import { LOGO_SHAPES } from '../components/Logo'

function useLogoGeometry() {
  return useMemo(() => {
    const shapes = LOGO_SHAPES.map((pts) => {
      const s = new THREE.Shape()
      pts.forEach(([x, y], i) => {
        const X = (x - 50) / 50
        const Y = -(y - 55) / 50
        if (i === 0) s.moveTo(X, Y)
        else s.lineTo(X, Y)
      })
      s.closePath()
      return s
    })
    const geo = new THREE.ExtrudeGeometry(shapes, {
      depth: 0.32,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.035,
      bevelSegments: 8,
      curveSegments: 4,
    })
    geo.center()
    geo.computeVertexNormals()
    return geo
  }, [])
}

function Logo({ progress }: { progress?: MotionValue<number> }) {
  const group = useRef<THREE.Group>(null)
  const geo = useLogoGeometry()
  const smooth = useRef(0)
  const { viewport } = useThree()

  const [face, side] = useMemo(
    () => [
      new THREE.MeshPhysicalMaterial({
        color: '#8df542',
        metalness: 0.35,
        roughness: 0.16,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        envMapIntensity: 1.6,
      }),
      new THREE.MeshPhysicalMaterial({
        color: '#050b06',
        metalness: 1,
        roughness: 0.22,
        clearcoat: 1,
        clearcoatRoughness: 0.1,
        envMapIntensity: 2.2,
      }),
    ],
    [],
  )

  useFrame((state, dt) => {
    if (!group.current) return
    const p = progress ? progress.get() : (state.clock.elapsedTime * 0.05) % 1
    smooth.current = THREE.MathUtils.damp(smooth.current, p, 5, dt)
    const s = smooth.current
    const g = group.current
    const mx = state.pointer.x
    const my = state.pointer.y
    const isWide = viewport.width > 2.8
    const targetX = 0
    const targetY = 0
    g.position.x = THREE.MathUtils.damp(g.position.x, targetX, 6, dt)
    g.position.y = THREE.MathUtils.damp(g.position.y, targetY, 6, dt)
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, -0.45 + s * Math.PI * 2.4 + mx * 0.35, 6, dt)
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, Math.sin(s * Math.PI) * 0.5 - my * 0.25, 6, dt)
    g.rotation.z = THREE.MathUtils.damp(g.rotation.z, Math.sin(s * Math.PI * 2) * 0.14, 6, dt)
    const baseScale = isWide ? 0.86 : 0.72
    const scale = baseScale + Math.sin(s * Math.PI) * 0.24
    g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, scale, 6, dt))
  })

  return (
    <group ref={group}>
      <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.6}>
        <mesh geometry={geo} material={[face, side]} />
      </Float>
    </group>
  )
}

/** Extruded, glossy 3D version of the logo mark. Rotation is driven by scroll progress + cursor. */
export default function Logo3D({ progress, active = true }: { progress?: MotionValue<number>; active?: boolean }) {
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={[1, 2]}
      camera={{ position: [0, 0, 5.2], fov: 32 }}
      gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}
      frameloop={active ? 'always' : 'never'}
      eventSource={typeof document !== 'undefined' ? document.body : undefined}
      eventPrefix="client"
    >
      <ambientLight intensity={0.15} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} color="#dcffad" />
      <pointLight position={[-3, -2, 2]} intensity={6} color="#8df542" />
      <Logo progress={progress} />
      <Sparkles count={70} scale={[7, 4.5, 3]} size={1.6} speed={0.25} color="#c7ff8c" opacity={0.55} />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={4} color="#ffffff" position={[0, 3, 3]} scale={[8, 1.2, 1]} />
        <Lightformer form="rect" intensity={3} color="#c7ff8c" position={[-4, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
        <Lightformer form="rect" intensity={2} color="#5cd11c" position={[4, -1, 1]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} />
        <Lightformer form="ring" intensity={2.5} color="#ffffff" position={[0, 0, -4]} scale={3} />
      </Environment>
    </Canvas>
  )
}
