import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function FooterWatermark({ text }) {
  const containerRef = useRef(null)
  const parallaxRef = useRef(null)
  const textRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Continuous, extremely slow fluid drift (Left to Right)
      gsap.fromTo(textRef.current,
        { xPercent: -50 },
        {
          xPercent: 0,
          duration: 40,
          ease: "none",
          repeat: -1
        }
      )

      // 2. Futuristic ambient light sweep (Shimmer / Highlight)
      gsap.to(textRef.current, {
        backgroundPosition: "200% center",
        duration: 12,
        ease: "none",
        repeat: -1
      })

      // 3. Subtle Parallax Depth
      gsap.fromTo(parallaxRef.current,
        { y: -80 },
        {
          y: 30,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        }
      )

    }, containerRef)

    return () => ctx.revert()
  }, [])

  const repeatText = `${text} \u00A0\u00A0•\u00A0\u00A0 ${text} \u00A0\u00A0•\u00A0\u00A0 `
  const fullText = repeatText + repeatText

  return (
    <div 
      ref={containerRef}
      className="absolute top-0 left-0 w-full h-full overflow-hidden flex items-center justify-center pointer-events-none select-none z-0 mix-blend-screen opacity-40 blur-[2px]"
      style={{ perspective: '1000px' }}
    >
      {/* Inner wrapper for parallax so we don't animate the trigger */}
      <div ref={parallaxRef} className="w-full h-full flex items-center justify-center">
        <div 
          ref={textRef} 
          className="text-[22vw] font-black tracking-tighter leading-none whitespace-nowrap will-change-transform bg-clip-text text-transparent"
          style={{ 
            // Base intensity increased to 30% so it doesn't disappear, highlights at 80%
            backgroundImage: 'linear-gradient(110deg, rgba(255,255,255,0.3) 30%, rgba(255,255,255,0.8) 50%, rgba(255,255,255,0.3) 70%)',
            backgroundSize: '200% 100%',
            transformStyle: 'preserve-3d',
            transform: 'translateZ(-100px)' 
          }}
        >
          {fullText}
        </div>
      </div>
    </div>
  )
}
