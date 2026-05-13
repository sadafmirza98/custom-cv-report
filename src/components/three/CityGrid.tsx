"use client";
// This file is ONLY ever loaded client-side (via dynamic import with ssr:false).
// All Three.js / R3F imports live here so zustand's localStorage call never
// runs on the server.
import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/* ─── Animated 20×20 city block grid ────────────────────────────────────────*/
function GridBlocks() {
  const meshRef = useRef<THREE.InstancedMesh>(null)
  const COUNT   = 400
  const dummy   = useMemo(() => new THREE.Object3D(), [])

  const positions = useMemo(() => {
    const pos: { x: number; z: number; baseY: number; speed: number; phase: number }[] = []
    for (let i = 0; i < 20; i++)
      for (let j = 0; j < 20; j++)
        pos.push({
          x:     (i - 10) * 2.2,
          z:     (j - 10) * 2.2,
          baseY: Math.random() * 0.8,
          speed: 0.3 + Math.random() * 0.7,
          phase: Math.random() * Math.PI * 2,
        })
    return pos
  }, [])

  const colors = useMemo(() => {
    const arr     = new Float32Array(COUNT * 3)
    const palette = [
      [0.00, 0.83, 0.67], // cyan
      [0.49, 0.23, 0.93], // violet
      [0.96, 0.62, 0.04], // amber
      [0.24, 0.51, 0.96], // blue
    ]
    for (let i = 0; i < COUNT; i++) {
      const c = palette[Math.floor(Math.random() * palette.length)]
      arr[i * 3] = c[0]; arr[i * 3 + 1] = c[1]; arr[i * 3 + 2] = c[2]
    }
    return arr
  }, [])

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    const t = clock.getElapsedTime()
    positions.forEach((p, i) => {
      const h = p.baseY + Math.sin(t * p.speed + p.phase) * 0.4 + 0.2
      dummy.position.set(p.x, h / 2, p.z)
      dummy.scale.set(1.4, h, 1.4)
      dummy.updateMatrix()
      meshRef.current!.setMatrixAt(i, dummy.matrix)
    })
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, COUNT]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        vertexColors
        emissive={new THREE.Color(0.1, 0.1, 0.2)}
        emissiveIntensity={0.4}
        roughness={0.3}
        metalness={0.8}
        transparent
        opacity={0.7}
      />
      <instancedBufferAttribute attach="geometry-attributes-color" args={[colors, 3]} />
    </instancedMesh>
  )
}

/* ─── Rising particles ───────────────────────────────────────────────────────*/
function Particles() {
  const ref   = useRef<THREE.Points>(null)
  const COUNT = 300

  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(COUNT * 3)
    const speeds    = new Float32Array(COUNT)
    for (let i = 0; i < COUNT; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 50
      positions[i * 3 + 1] = Math.random() * 20 - 5
      positions[i * 3 + 2] = (Math.random() - 0.5) * 50
      speeds[i]             = 0.02 + Math.random() * 0.05
    }
    return { positions, speeds }
  }, [])

  useFrame(() => {
    if (!ref.current) return
    const pos = ref.current.geometry.attributes.position.array as Float32Array
    for (let i = 0; i < COUNT; i++) {
      pos[i * 3 + 1] += speeds[i]
      if (pos[i * 3 + 1] > 15) pos[i * 3 + 1] = -5
    }
    ref.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.06} color="#00d4aa" transparent opacity={0.5} sizeAttenuation />
    </points>
  )
}

/* ─── Slow orbital camera ────────────────────────────────────────────────────*/
function CameraRig() {
  useFrame(({ camera, clock }) => {
    const t = clock.getElapsedTime() * 0.08
    camera.position.x = Math.sin(t) * 28
    camera.position.z = Math.cos(t) * 28
    camera.position.y = 18 + Math.sin(t * 0.5) * 3
    camera.lookAt(0, 0, 0)
  })
  return null
}

/* ─── Export ─────────────────────────────────────────────────────────────────*/
export default function CityGrid() {
  return (
    <Canvas
      camera={{ position: [28, 18, 28], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      style={{ position: 'absolute', inset: 0 }}
      dpr={[1, 1.5]}
    >
      <ambientLight intensity={0.3} />
      <directionalLight position={[10, 20, 10]} intensity={0.8} color="#ffffff" />
      <pointLight position={[0,   10,  0]}  intensity={2.0} color="#00d4aa" distance={30} />
      <pointLight position={[-15,  5, -15]} intensity={1.5} color="#7c3aed" distance={25} />
      <pointLight position={[15,   5,  15]} intensity={1.5} color="#f59e0b" distance={25} />
      <GridBlocks />
      <Particles />
      <CameraRig />
      <fog attach="fog" args={['#03030a', 20, 55]} />
    </Canvas>
  )
}
