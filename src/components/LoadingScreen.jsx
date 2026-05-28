import { useEffect, useRef, useState } from 'react'
import { useProgress } from '@react-three/drei'
import gsap from 'gsap'

export default function LoadingScreen({ onComplete }) {
  const { progress } = useProgress()
  const containerRef = useRef()
  const textRef = useRef()
  const progressRef = useRef()
  
  const [canHide, setCanHide] = useState(false)
  const [animating, setAnimating] = useState(false)
  const simulatedProgressRef = useRef(0)
  const [displayProgress, setDisplayProgress] = useState(0)

  // Enforce a minimum display time so it doesn't flash instantly
  useEffect(() => {
    const timer = setTimeout(() => {
      setCanHide(true)
    }, 2500)
    return () => clearTimeout(timer)
  }, [])

  // Simulate smooth progress loading (since 3D assets might load instantly from cache)
  useEffect(() => {
    const interval = setInterval(() => {
      // Ease towards the actual progress
      simulatedProgressRef.current += (progress - simulatedProgressRef.current) * 0.1
      
      // If actual progress is 100, hurry up
      if (progress >= 100) {
         simulatedProgressRef.current += (100 - simulatedProgressRef.current) * 0.2
      }
      
      const val = Math.min(Math.round(simulatedProgressRef.current), 100)
      setDisplayProgress(val)
    }, 50)
    
    return () => clearInterval(interval)
  }, [progress])

  useEffect(() => {
    if (progress >= 100 && canHide && displayProgress >= 99 && !animating) {
      setAnimating(true)
      
      const tl = gsap.timeline({
        onComplete: onComplete
      })

      // 1. Sink the text and progress bar slightly like it's dropping into water
      tl.to([textRef.current, progressRef.current], { 
        y: 50, 
        opacity: 0, 
        duration: 0.6, 
        ease: "power2.in" 
      })
      
      // 2. Liquid Slide Up Effect
      // We pull the entire container up by 100% and aggressively curve the bottom 
      // border radius so it looks exactly like a cohesive wave/droplet pulling upward
      tl.to(containerRef.current, {
        yPercent: -100,
        borderBottomLeftRadius: '100% 40%',
        borderBottomRightRadius: '100% 40%',
        ease: "power3.inOut",
        duration: 1.5
      }, "-=0.2")
    }
  }, [progress, canHide, displayProgress, animating, onComplete])

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050508] origin-top"
      style={{ willChange: 'transform, border-radius' }}
    >
      <div ref={textRef} className="flex overflow-hidden mb-8">
        {"LOADING".split('').map((char, i) => (
          <span 
            key={i} 
            className="text-4xl md:text-6xl font-bold text-white tracking-[0.3em] uppercase animate-wave inline-block"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            {char}
          </span>
        ))}
      </div>
      
      <div ref={progressRef} className="flex flex-col items-center">
        <div className="w-64 h-[2px] bg-white/10 rounded-full overflow-hidden relative">
          <div 
            className="absolute top-0 left-0 h-full bg-[#00aaff] rounded-full transition-all duration-75 ease-linear"
            style={{ width: `${displayProgress}%` }}
            // Add a glowing blur to the loading bar
            style={{ width: `${displayProgress}%`, boxShadow: '0 0 10px #00aaff' }}
          />
        </div>
        <p className="mt-4 text-[#00aaff] text-xs font-bold tracking-[0.3em]">
          {displayProgress}%
        </p>
      </div>
    </div>
  )
}
