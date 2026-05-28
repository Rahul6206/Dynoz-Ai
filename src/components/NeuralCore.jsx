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
  const pointsRef = useRef()
  const pointsMatRef = useRef()
  const effectState = useRef({ amount: 1.0 })
  const mousePosRef = useRef({ x: 0, y: 0 })
  const lastPosRef = useRef(new THREE.Vector3(0,0,0))
  const velocityVecRef = useRef(new THREE.Vector3(0,0,0))
  
  // Custom rotation trackers to combine continuous + GSAP animations
  const continuousRotRef = useRef({ x: 0, y: 0 })
  const gsapRotRef = useRef({ x: 0, y: 0, z: 0 })

  // Animation loop for physics and distortion
  useFrame((state, delta) => {
    // Premium futuristic continuous rotation
    continuousRotRef.current.y += delta * 0.15;
    continuousRotRef.current.x += delta * 0.08;

    const finalRotX = continuousRotRef.current.x + gsapRotRef.current.x;
    const finalRotY = continuousRotRef.current.y + gsapRotRef.current.y;
    const finalRotZ = gsapRotRef.current.z;

    // Apply strictly synchronized rotations
    if (meshRef.current) {
      meshRef.current.rotation.set(finalRotX, finalRotY, finalRotZ);
    }
    // We do NOT rotate pointsRef mesh directly, because it breaks the local coordinate space for the hover effect!
    // Instead, we pass the rotation to the shader.
    if (pointsMatRef.current?.userData?.shader) {
      pointsMatRef.current.userData.shader.uniforms.uRot.value.set(finalRotX, finalRotY);
    }

    if (meshRef.current) {
      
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

    // Particle hover effect logic
    if (pointsMatRef.current?.userData?.shader) {
      const shader = pointsMatRef.current.userData.shader
      shader.uniforms.uTime.value = state.clock.elapsedTime
      shader.uniforms.uEffectAmount.value = effectState.current.amount
      
      // Calculate mouse position on z=0 plane using global mouse pos
      const vec = new THREE.Vector3(mousePosRef.current.x, mousePosRef.current.y, 0.5)
      vec.unproject(state.camera)
      vec.sub(state.camera.position).normalize()
      const dist = -state.camera.position.z / vec.z
      const mousePos = new THREE.Vector3().copy(state.camera.position).add(vec.multiplyScalar(dist))
      
      // Smoothly move mouse uniform to target
      shader.uniforms.uMouse.value.lerp(mousePos, 0.1)
    }
  })

  useEffect(() => {
    // Track mouse globally since the canvas pointer-events are disabled
    const handleMouseMove = (e) => {
      mousePosRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mousePosRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);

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

      const DUR_SCENE1 = 0.45;
      const DUR_SCENE2 = 0.18;
      const DUR_SCENE3 = 0.18;
      const DUR_SCENE4 = 0.18;

      // SCENE 1 Transition (0 to 0.45 segment)
      // Fade out the hover particle effect immediately as warp starts
      tl.to(effectState.current, { amount: 0, duration: 0.1 }, 0)

      // 1. Text Transition for Hero Section
      tl.to("#hero-title-1", { opacity: 0, y: -20, duration: 0.1, ease: "power1.inOut" }, 0)
      tl.to("#hero-title-2", { opacity: 1, y: 0, duration: 0.1, ease: "power1.inOut" }, 0.1)
      tl.to("#hero-title-2", { opacity: 0, y: -20, duration: 0.1, ease: "power1.inOut" }, 0.35) // Fade out before Scene 2

      // 2. Dotted Sphere expands, intensifies, and turns BRIGHT BLUE!
      tl.to(pointsRef.current.scale, { x: 12, y: 12, z: 12, duration: DUR_SCENE1, ease: "power2.in" }, 0)
      
      // BOTH spheres spin rapidly together in perfect sync
      tl.to(gsapRotRef.current, { y: Math.PI * 4, z: Math.PI * 2, duration: DUR_SCENE1, ease: "power2.in" }, 0)
      tl.to(pointsMatRef.current, { opacity: 1, size: 0.05, duration: 0.25, ease: "power1.in" }, 0) // Gets brighter and dots get larger
      tl.to(pointsMatRef.current.color, { r: 0, g: 0.8, b: 1, duration: 0.25, ease: "power1.in" }, 0) // Intense blue-cyan
      
      // Finally fade sphere out so it doesn't block the screen in Scene 2
      tl.to(pointsMatRef.current, { opacity: 0, duration: 0.1 }, 0.35)

      // Scene 2: Move right for "Reservations"
      tl.to(meshRef.current.position, { x: 1.8, z: 1, ease: "power2.inOut", duration: DUR_SCENE2 }, 0.45)

      // Scene 3: Move left for "Operations"
      tl.to(meshRef.current.position, { x: -1.6, z: 2, ease: "power2.inOut", duration: DUR_SCENE3 }, 0.63)

      // Scene 4: Center and scale up for "Global Scale"
      tl.to(meshRef.current.position, { x: 0, z: 3, y: 0.5, ease: "power2.inOut", duration: DUR_SCENE4 }, 0.81)
    })

    return () => {
      ctx.revert();
      window.removeEventListener('mousemove', handleMouseMove);
    }
  }, [])

  return (
    <group>
      {/* Outer Dotted Sphere (Containment Field) - Scales up and fades on scroll! */}
      <points ref={pointsRef} position={[0, 0, 0]}>
        <icosahedronGeometry args={[2.2, 6]} />
        <pointsMaterial 
          ref={pointsMatRef}
          color="#ffffff" 
          size={0.015} 
          transparent 
          opacity={0.3} 
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          onBeforeCompile={(shader) => {
             shader.uniforms.uMouse = { value: new THREE.Vector3() }
             shader.uniforms.uTime = { value: 0 }
             shader.uniforms.uEffectAmount = { value: 1.0 }
             shader.uniforms.uRot = { value: new THREE.Vector2(0, 0) }
             
             shader.vertexShader = `
               uniform vec3 uMouse;
               uniform float uTime;
               uniform float uEffectAmount;
               uniform vec2 uRot;
               varying float vEffect;
               ${shader.vertexShader}
             `.replace(
               `#include <begin_vertex>`,
               `
                 #include <begin_vertex>
                 
                 // Apply Synchronized Rotation mathematically in the shader 
                 // This ensures the local Z axis ALWAYS points at the camera for the hover effect!
                 float cx = cos(uRot.x); float sx = sin(uRot.x);
                 float cy = cos(uRot.y); float sy = sin(uRot.y);
                 
                 // Rotate around X
                 float y1 = transformed.y * cx - transformed.z * sx;
                 float z1 = transformed.y * sx + transformed.z * cx;
                 transformed.y = y1;
                 transformed.z = z1;
                 
                 // Rotate around Y
                 float x2 = transformed.x * cy + transformed.z * sy;
                 float z2 = -transformed.x * sy + transformed.z * cy;
                 transformed.x = x2;
                 transformed.z = z2;
                 
                 vEffect = 0.0;
                 
                 // Soft 3D Lift & Spread Effect (Premium & Minimal)
                 vec2 mouseXY = uMouse.xy;
                 vec2 posXY = transformed.xy;
                 float dist = distance(posXY, mouseXY);
                 
                 float radius = 4.5; // Larger radius for softer transition
                 
                 if (dist < radius) {
                   // smoothstep provides a perfect natural ease-in-out curve
                   float effectStrength = smoothstep(0.0, radius, radius - dist); 
                   vEffect = effectStrength * uEffectAmount;
                   
                   // Direction vector (not normalized, creates natural magnification)
                   vec2 dir = posXY - mouseXY;
                   
                   // 1. Subtle Spread (Magnifying glass effect)
                   transformed.xy += dir * effectStrength * 0.15 * uEffectAmount;
                   
                   // 2. Soft 3D Lift (Moves smoothly towards the camera)
                   transformed.z += effectStrength * 1.5 * uEffectAmount;
                 }
                 
                 // Ambient Wiggle
                 transformed.x += sin(uTime * 2.0 + transformed.y * 5.0) * 0.04 * uEffectAmount;
                 transformed.y += cos(uTime * 2.0 + transformed.x * 5.0) * 0.04 * uEffectAmount;
                 transformed.z += sin(uTime * 1.5 + transformed.z * 5.0) * 0.04 * uEffectAmount;
               `
             ).replace(
               `gl_Position = projectionMatrix * mvPosition;`,
               `
               gl_Position = projectionMatrix * mvPosition;
               // Minimal size increase for premium feel
               gl_PointSize *= (1.0 + vEffect * 1.5); 
               `
             )

             shader.fragmentShader = `
               varying float vEffect;
               ${shader.fragmentShader}
             `.replace(
               `#include <fog_fragment>`,
               `
               #include <fog_fragment>
               
               // Soft, minimal glow (elegant cyan/white)
               vec3 intenseColor = vec3(0.6, 0.85, 1.0); 
               
               // Blend smoothly into the hover color
               vec3 finalColor = mix(gl_FragColor.rgb, intenseColor, min(vEffect * 1.5, 1.0));
               
               gl_FragColor.rgb = finalColor;
               // Slight opacity boost to highlight lifted dots
               gl_FragColor.a = min(gl_FragColor.a + vEffect * 0.8, 1.0);
               `
             )
             
             pointsMatRef.current.userData.shader = shader
          }}
        />
      </points>

      {/* Inner Liquid Core - Moves across scenes */}
      <group ref={meshRef} position={[0, 0, 0]}>
        <Icosahedron args={[1.5, 64]}>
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
      </group>
    </group>
  )
}
