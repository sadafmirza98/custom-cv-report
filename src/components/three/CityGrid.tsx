"use client";
import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function CityGrid() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = mountRef.current
    if (!el) return

    const scene = new THREE.Scene()
    scene.fog = new THREE.Fog(0x03030a, 20, 55)

    const camera = new THREE.PerspectiveCamera(45, el.clientWidth / el.clientHeight, 0.1, 200)
    camera.position.set(28, 18, 28)
    camera.lookAt(0, 0, 0)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(el.clientWidth, el.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    el.appendChild(renderer.domElement)

    // ── Lights ────────────────────────────────────────────────────────────────
    scene.add(new THREE.AmbientLight(0xffffff, 0.3))
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8)
    dirLight.position.set(10, 20, 10)
    scene.add(dirLight)
    const ptCyan   = new THREE.PointLight(0x00d4aa, 2.0, 30); ptCyan.position.set(0,   10,  0);   scene.add(ptCyan)
    const ptViolet = new THREE.PointLight(0x7c3aed, 1.5, 25); ptViolet.position.set(-15, 5, -15); scene.add(ptViolet)
    const ptAmber  = new THREE.PointLight(0xf59e0b, 1.5, 25); ptAmber.position.set(15,   5,  15); scene.add(ptAmber)

    // ── City grid blocks (instanced) ──────────────────────────────────────────
    const COUNT   = 400
    const dummy   = new THREE.Object3D()
    const colors  = new Float32Array(COUNT * 3)
    const palette = [
      [0.00, 0.83, 0.67],
      [0.49, 0.23, 0.93],
      [0.96, 0.62, 0.04],
      [0.24, 0.51, 0.96],
    ]
    for (let i = 0; i < COUNT; i++) {
      const c = palette[Math.floor(Math.random() * palette.length)]
      colors[i * 3] = c[0]; colors[i * 3 + 1] = c[1]; colors[i * 3 + 2] = c[2]
    }

    const positions: { x: number; z: number; baseY: number; speed: number; phase: number }[] = []
    for (let i = 0; i < 20; i++)
      for (let j = 0; j < 20; j++)
        positions.push({ x: (i - 10) * 2.2, z: (j - 10) * 2.2, baseY: Math.random() * 0.8, speed: 0.3 + Math.random() * 0.7, phase: Math.random() * Math.PI * 2 })

    const blockGeo = new THREE.BoxGeometry(1, 1, 1)
    const blockMat = new THREE.MeshStandardMaterial({ vertexColors: true, emissive: new THREE.Color(0.1, 0.1, 0.2), emissiveIntensity: 0.4, roughness: 0.3, metalness: 0.8, transparent: true, opacity: 0.7 })
    const colorAttr = new THREE.InstancedBufferAttribute(colors, 3)
    blockGeo.setAttribute('color', colorAttr)
    const mesh = new THREE.InstancedMesh(blockGeo, blockMat, COUNT)
    scene.add(mesh)

    // ── Particles ─────────────────────────────────────────────────────────────
    const PCOUNT   = 300
    const pPos     = new Float32Array(PCOUNT * 3)
    const pSpeeds  = new Float32Array(PCOUNT)
    for (let i = 0; i < PCOUNT; i++) {
      pPos[i * 3]     = (Math.random() - 0.5) * 50
      pPos[i * 3 + 1] = Math.random() * 20 - 5
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 50
      pSpeeds[i]       = 0.02 + Math.random() * 0.05
    }
    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3))
    const pMat    = new THREE.PointsMaterial({ size: 0.06, color: 0x00d4aa, transparent: true, opacity: 0.5, sizeAttenuation: true })
    const particles = new THREE.Points(pGeo, pMat)
    scene.add(particles)

    // ── Resize observer ───────────────────────────────────────────────────────
    const ro = new ResizeObserver(() => {
      camera.aspect = el.clientWidth / el.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(el.clientWidth, el.clientHeight)
    })
    ro.observe(el)

    // ── Animation loop ────────────────────────────────────────────────────────
    let animId: number
    const clock = new THREE.Clock()

    const animate = () => {
      animId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()

      // Animate blocks
      positions.forEach((p, i) => {
        const h = p.baseY + Math.sin(t * p.speed + p.phase) * 0.4 + 0.2
        dummy.position.set(p.x, h / 2, p.z)
        dummy.scale.set(1.4, h, 1.4)
        dummy.updateMatrix()
        mesh.setMatrixAt(i, dummy.matrix)
      })
      mesh.instanceMatrix.needsUpdate = true

      // Animate particles
      const pos = particles.geometry.attributes.position.array as Float32Array
      for (let i = 0; i < PCOUNT; i++) {
        pos[i * 3 + 1] += pSpeeds[i]
        if (pos[i * 3 + 1] > 15) pos[i * 3 + 1] = -5
      }
      particles.geometry.attributes.position.needsUpdate = true

      // Orbital camera
      camera.position.x = Math.sin(t * 0.08) * 28
      camera.position.z = Math.cos(t * 0.08) * 28
      camera.position.y = 18 + Math.sin(t * 0.04) * 3
      camera.lookAt(0, 0, 0)

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      ro.disconnect()
      renderer.dispose()
      blockGeo.dispose()
      blockMat.dispose()
      pGeo.dispose()
      pMat.dispose()
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={mountRef} style={{ position: 'absolute', inset: 0 }} />
}
