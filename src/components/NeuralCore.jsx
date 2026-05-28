import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { Icosahedron, MeshDistortMaterial } from '@react-three/drei'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function NeuralCore() {
  const meshRef = useRef()
  const materialRef = useRef()

  // Slow, engineered continuous rotation
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.05
      meshRef.current.rotation.x += delta * 0.02
    }
    // Slowly pulse the distortion
    if (materialRef.current) {
      materialRef.current.distort = 0.2 + Math.sin(state.clock.elapsedTime * 0.5) * 0.1
    }
  })

  // Tie camera/object position to scroll sections
  useEffect(() => {
    if (!meshRef.current) return

    let tl;

    // Use timeout to ensure DOM overlay is fully rendered before attaching GSAP trigger
    setTimeout(() => {
      const triggerEl = document.getElementById('main-scroll-content')
      if (!triggerEl) return

      tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerEl,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.5, // Super smooth scrubbing
        }
      })

      // Scene 2: Move right for "Reservations"
      tl.to(meshRef.current.position, {
        x: 2.5,
        z: 1,
        ease: "power2.inOut"
      }, 0)

      // Scene 3: Move left for "Operations"
      tl.to(meshRef.current.position, {
        x: -2.5,
        z: 2,
        ease: "power2.inOut"
      }, 0.33)

      // Scene 4: Center and scale up for "Global Scale"
      tl.to(meshRef.current.position, {
        x: 0,
        z: 3,
        y: 0.5,
        ease: "power2.inOut"
      }, 0.66)

      // Also slowly rotate throughout the entire scroll
      tl.to(meshRef.current.rotation, {
        y: Math.PI * 2,
        ease: "none"
      }, 0)
    }, 100)

    return () => {
      if (tl) tl.kill()
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return (
    <Icosahedron ref={meshRef} args={[1.5, 64]} position={[0, 0, 0]}>
      <MeshDistortMaterial
        ref={materialRef}
        color="#111111"
        roughness={0.1}
        metalness={0.9}
        distort={0.2}
        speed={1}
        envMapIntensity={2}
        clearcoat={1}
        clearcoatRoughness={0.1}
      />
    </Icosahedron>
  )
}
