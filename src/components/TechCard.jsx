import { useRef } from 'react'
import AnimatedText from './AnimatedText'

export default function TechCard({ title, description, delay = 0 }) {
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    
    // Set CSS variables for the exact mouse position relative to the card
    cardRef.current.style.setProperty('--mouse-x', `${x}px`)
    cardRef.current.style.setProperty('--mouse-y', `${y}px`)
  }

  return (
    <AnimatedText delay={delay} className="h-full">
      <div 
        ref={cardRef}
        onMouseMove={handleMouseMove}
        className="group relative h-full rounded-[24px] overflow-hidden bg-[#0b101e]/90 border border-white/10 hover:-translate-y-2 hover:border-white/30 hover:shadow-[0_10px_40px_rgba(59,130,246,0.2)] transition-all duration-500 cursor-default"
      >
        {/* Glow effect that follows the mouse (Surface illumination) */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0"
             style={{
               background: 'radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(59,130,246,0.25), transparent 40%)'
             }}
        />

        {/* Inner Card Content (Relative so it sits above the background but allows the glow to shine behind text) */}
        <div className="relative p-10 h-full flex flex-col z-10 pointer-events-none">
          <h3 className="text-xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors duration-300">
            {title}
          </h3>
          <p className="text-sm text-white/70 leading-relaxed font-light">
            {description}
          </p>
        </div>
      </div>
    </AnimatedText>
  )
}
