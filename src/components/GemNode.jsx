import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Icosahedron, Float, Environment, Line, Html } from '@react-three/drei'
import { Calendar, Phone, Building2, Bed, CheckCircle2, MessageSquare, Briefcase, Package } from 'lucide-react'

// Symmetrical, structured layout using clean lucide-react icons
const icons = [
  // Left Side
  { Icon: Calendar, pos: [-3.5, 2.5, 0] },
  { Icon: Phone, pos: [-3.8, 0.8, 0] },
  { Icon: Building2, pos: [-3.8, -0.8, 0] },
  { Icon: Bed, pos: [-3.5, -2.5, 0] },
  
  // Right Side
  { Icon: MessageSquare, pos: [3.5, 2.5, 0] },
  { Icon: Briefcase, pos: [3.8, 0.8, 0] },
  { Icon: Package, pos: [3.8, -0.8, 0] },
  { Icon: CheckCircle2, pos: [3.5, -2.5, 0] },
]

function Beam({ start, end }) {
  const lineRef = useRef()

  useFrame((state, delta) => {
    if (lineRef.current) {
      // Flowing water/data packet effect traveling outward
      lineRef.current.material.dashOffset -= delta * 4
    }
  })

  return (
    <group>
      {/* 1. The Faint Pipe (Always visible gray line so you can see where the beam is going) */}
      <Line
        points={[start, end]}
        color="#444444"
        lineWidth={1.5}
        transparent
        opacity={0.4}
      />
      
      {/* 2. The Flowing Energy (Blue dashed line traveling through the pipe) */}
      <Line
        ref={lineRef}
        points={[start, end]}
        color="#00aaff"
        lineWidth={3.5}
        dashed={true}
        dashScale={1}
        dashSize={1.5} // Length of the water/energy packet
        gapSize={8}    // Gap between packets
        dashOffset={0}
        transparent
        opacity={1}
      />
    </group>
  )
}

function NodeSystem() {
  return (
    <group>
      {icons.map((item, i) => (
        <group key={i}>
          {/* Straight line beam */}
          <Beam start={[0, 0, 0]} end={item.pos} />
          
          {/* Sleek Dark Mode HTML Icon */}
          <Html position={item.pos} center>
            <div className="w-12 h-12 rounded-full bg-[#0a0a0a] border border-[#333] flex items-center justify-center text-[#00aaff] shadow-[0_0_15px_rgba(0,170,255,0.3)] transition-transform hover:scale-110 hover:border-[#00aaff] hover:shadow-[0_0_25px_rgba(0,170,255,0.6)] cursor-pointer">
              <item.Icon size={20} strokeWidth={1.5} />
            </div>
          </Html>
        </group>
      ))}
    </group>
  )
}

function Gem() {
  const meshRef = useRef()
  
  useFrame((state, delta) => {
    meshRef.current.rotation.y += delta * 0.4
    meshRef.current.rotation.x += delta * 0.1
  })

  return (
    <Float speed={2.5} rotationIntensity={0.5} floatIntensity={2} floatingRange={[-0.2, 0.2]}>
      
      {/* Faux WebGL Radial Glow behind the crystal (White/Gray Shade) */}
      <group position={[0, 0, -1]}>
        <mesh>
          <circleGeometry args={[2.5, 32]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.03} depthWrite={false} />
        </mesh>
        <mesh position={[0, 0, 0.1]}>
          <circleGeometry args={[1.5, 32]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.06} depthWrite={false} />
        </mesh>
        <mesh position={[0, 0, 0.2]}>
          <circleGeometry args={[0.8, 32]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.1} depthWrite={false} />
        </mesh>
      </group>

      <Icosahedron ref={meshRef} args={[0.9, 1]}>
        <meshPhysicalMaterial 
          color="#050505" 
          emissive="#000000"
          roughness={0.1}
          metalness={1}
          flatShading={true}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </Icosahedron>
    </Float>
  )
}

export default function GemNode() {
  return (
    <div className="w-full h-full min-h-[500px] md:min-h-[700px] cursor-pointer">
      <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
        <ambientLight intensity={1.5} />
        
        {/* Blue/Teal rim lighting for the black gem */}
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={10} color="#00aaff" />
        <spotLight position={[-10, -10, -10]} angle={0.15} penumbra={1} intensity={10} color="#00ffcc" />
        
        <NodeSystem />
        <Gem />
        
        <Environment preset="city" />
      </Canvas>
    </div>
  )
}
