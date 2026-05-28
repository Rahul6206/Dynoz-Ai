import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function NeuralCore() {
  const pointsRef = useRef()
  const particlesCount = 2000
  
  // Create particle positions
  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(particlesCount * 3)
    const colors = new Float32Array(particlesCount * 3)
    const color = new THREE.Color()
    
    for (let i = 0; i < particlesCount; i++) {
      // Spherical distribution
      const theta = Math.random() * 2 * Math.PI
      const phi = Math.acos((Math.random() * 2) - 1)
      const r = 2.5 + (Math.random() * 0.5) // inner radius 2.5, outer 3.0

      const x = r * Math.sin(phi) * Math.cos(theta)
      const y = r * Math.sin(phi) * Math.sin(theta)
      const z = r * Math.cos(phi)

      positions[i * 3] = x
      positions[i * 3 + 1] = y
      positions[i * 3 + 2] = z

      // Brand green to electric blue gradient
      color.setHSL(0.45 + (Math.random() * 0.1), 0.8, 0.5)
      colors[i * 3] = color.r
      colors[i * 3 + 1] = color.g
      colors[i * 3 + 2] = color.b
    }
    
    return [positions, colors]
  }, [])

  // Animation logic tied to scroll
  useEffect(() => {
    if (!pointsRef.current) return

    // Scroll animation: Explosion and Scale
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#overlay-container",
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
      }
    })

    // Rotate and scale up the core as we scroll down
    tl.to(pointsRef.current.rotation, {
      y: Math.PI * 2,
      x: Math.PI / 4,
      ease: "none"
    }, 0)
    
    tl.to(pointsRef.current.scale, {
      x: 3,
      y: 3,
      z: 3,
      ease: "power2.inOut"
    }, 0)

    // At the end, transition to a wider abstract field
    tl.to(pointsRef.current.position, {
      z: 4,
      ease: "power1.inOut"
    }, 0.5)
    
    return () => {
      tl.kill()
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  // Continuous subtle rotation
  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.1
      pointsRef.current.rotation.x += delta * 0.05
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors={true}
        transparent={true}
        opacity={0.8}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}
