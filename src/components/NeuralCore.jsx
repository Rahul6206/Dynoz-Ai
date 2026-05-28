import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { Icosahedron, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function NeuralCore() {
  const meshRef = useRef()
  const materialRef = useRef()
  const lastPosRef = useRef(new THREE.Vector3(0,0,0))
  const velocityVecRef = useRef(new THREE.Vector3(0,0,0))

  // Animation loop for physics and distortion
  useFrame((state, delta) => {
    if (meshRef.current) {
      // Base continuous slow rotation
      meshRef.current.rotation.y += delta * 0.05
      meshRef.current.rotation.x += delta * 0.02
      
      const currentPos = meshRef.current.position
      
      // Calculate true 3D velocity (distance per second)
      // Cap delta to avoid physics explosions on frame drops
      const safeDelta = Math.min(delta, 0.1)
      const dx = (currentPos.x - lastPosRef.current.x) / safeDelta
      const dy = (currentPos.y - lastPosRef.current.y) / safeDelta
      const dz = (currentPos.z - lastPosRef.current.z) / safeDelta
      
      lastPosRef.current.copy(currentPos)
      
      // Smooth the velocity vector so the squash doesn't jitter
      velocityVecRef.current.x = THREE.MathUtils.lerp(velocityVecRef.current.x, dx, 0.1)
      velocityVecRef.current.y = THREE.MathUtils.lerp(velocityVecRef.current.y, dy, 0.1)
      velocityVecRef.current.z = THREE.MathUtils.lerp(velocityVecRef.current.z, dz, 0.1)

      // DYNAMIC 3D SQUASH & STRETCH
      // It will stretch along the axis it is actively moving in, and squash the others.
      const stretchFactor = 0.15
      const squashFactor = 0.5
      
      const vx = Math.abs(velocityVecRef.current.x) * stretchFactor
      const vy = Math.abs(velocityVecRef.current.y) * stretchFactor
      const vz = Math.abs(velocityVecRef.current.z) * stretchFactor

      const totalV = vx + vy + vz
      
      // Base scale is 1. If moving, stretch the axis of movement, squash the others
      const scaleX = 1 + vx - (totalV - vx) * squashFactor
      const scaleY = 1 + vy - (totalV - vy) * squashFactor
      const scaleZ = 1 + vz - (totalV - vz) * squashFactor
      
      // Cap the scales so they don't invert or get too massive
      const finalX = Math.max(0.2, Math.min(scaleX, 1.8))
      const finalY = Math.max(0.2, Math.min(scaleY, 1.8))
      const finalZ = Math.max(0.2, Math.min(scaleZ, 1.8))
      
      meshRef.current.scale.set(finalX, finalY, finalZ)
    }

    if (materialRef.current) {
      // Calculate a single scalar speed for the water ripple distortion
      const totalSpeed = velocityVecRef.current.length()
      const absSpeed = Math.min(totalSpeed * 0.1, 1.0) 

      // SURFACE CHANGES: Water ripples when stopped, chaotic when moving
      const baseDistort = 0.5 + Math.sin(state.clock.elapsedTime * 0.5) * 0.1
      
      materialRef.current.distort = THREE.MathUtils.lerp(
        materialRef.current.distort,
        baseDistort + absSpeed * 0.6,
        0.1
      )
      
      const targetSpeed = 1.5 + absSpeed * 15
      materialRef.current.speed = THREE.MathUtils.lerp(
        materialRef.current.speed,
        targetSpeed,
        0.1
      )
    }
  })

  useEffect(() => {
    if (!meshRef.current) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: "#main-3d-scenes",
          start: "top top",
          end: "bottom bottom",
          scrub: 1.5,
        }
      })

      // Scene 2: Move right for "Reservations"
      tl.to(meshRef.current.position, { x: 1.8, z: 1, ease: "power2.inOut" }, 0)

      // Scene 3: Move left for "Operations"
      tl.to(meshRef.current.position, { x: -1.6, z: 2, ease: "power2.inOut" }, 0.33)

      // Scene 4: Center and scale up for "Global Scale"
      tl.to(meshRef.current.position, { x: 0, z: 3, y: 0.5, ease: "power2.inOut" }, 0.66)

      // Slowly rotate throughout the entire scroll
      tl.to(meshRef.current.rotation, { y: Math.PI * 2, ease: "none" }, 0)
    })

    return () => ctx.revert()
  }, [])

  return (
    <Icosahedron ref={meshRef} args={[1.5, 64]} position={[0, 0, 0]}>
      <MeshDistortMaterial
        ref={materialRef}
        color="#111111"
        roughness={0.1}
        metalness={0.9}
        distort={0.4}
        speed={1.5}
        envMapIntensity={2}
        clearcoat={1}
        clearcoatRoughness={0.1}
      />
    </Icosahedron>
  )
}
