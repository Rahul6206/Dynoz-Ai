import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import AnimatedText from './AnimatedText'

gsap.registerPlugin(ScrollTrigger)

export default function AnimatedCounter({ 
  value, 
  label, 
  prefix = '', 
  suffix = '', 
  decimals = 0,
  duration = 2.5,
  delay = 0
}) {
  const containerRef = useRef(null)
  const numberRef = useRef(null)
  const glowRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const obj = { val: 0 }

      // 1. The Number Counting Animation
      gsap.to(obj, {
        val: value,
        duration: duration,
        delay: delay, // Wait for the entrance animation before counting
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
          once: true
        },
        onUpdate: () => {
          if (numberRef.current) {
            numberRef.current.innerText = `${prefix}${obj.val.toFixed(decimals)}${suffix}`
          }
        },
        onComplete: () => {
          // 2. Pulse / Flash Confirmation Effect when target is reached
          gsap.fromTo(glowRef.current, 
            { opacity: 0.8, scale: 1.1 },
            { opacity: 0, scale: 1.5, duration: 1, ease: "power2.out" }
          )
          
          gsap.fromTo(numberRef.current,
            { textShadow: "0px 0px 20px rgba(255,255,255,0.8)", scale: 1.05 },
            { textShadow: "0px 0px 0px rgba(255,255,255,0)", scale: 1, duration: 0.8, ease: "power2.out" }
          )
        }
      })
    }, containerRef)

    return () => ctx.revert()
  }, [value, prefix, suffix, decimals, duration, delay])

  return (
    <AnimatedText delay={delay}>
      <div 
        ref={containerRef}
        className="relative flex flex-col items-center justify-center p-8 rounded-3xl bg-white/5 border border-white/10 overflow-hidden group h-full"
      >
        {/* Background ambient glow pulse layer */}
        <div 
          ref={glowRef}
          className="absolute inset-0 bg-blue-500/20 blur-xl opacity-0 pointer-events-none"
        />

        {/* Metric Number */}
        <div className="relative flex items-center justify-center mb-2 z-10">
          <span 
            ref={numberRef}
            className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-white"
          >
            {prefix}0{decimals > 0 ? '.' + '0'.repeat(decimals) : ''}{suffix}
          </span>
        </div>

        {/* Animated Separator */}
        <div className="w-8 h-[2px] bg-blue-500/50 my-4 group-hover:w-16 transition-all duration-500 z-10" />

        {/* Label */}
        <div className="text-sm md:text-base text-white/60 font-medium uppercase tracking-[0.2em] text-center z-10">
          {label}
        </div>
      </div>
    </AnimatedText>
  )
}
