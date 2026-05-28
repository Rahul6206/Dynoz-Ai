import { useEffect, useRef, useState } from 'react'
import { useProgress } from '@react-three/drei'
import gsap from 'gsap'

export default function LoadingScreen({ onComplete }) {
  const { progress } = useProgress()
  const containerRef = useRef()
  const textRef = useRef()
  const progressRef = useRef()
  const whiteBgRef = useRef()
  const letterDRef = useRef()
  const textRestRef = useRef()
  const iStemRef = useRef()
  const ballWrapperRef = useRef()
  const ballRef = useRef()
  
  const [introComplete, setIntroComplete] = useState(false)
  const [animating, setAnimating] = useState(false)
  const simulatedProgressRef = useRef(0)
  const [displayProgress, setDisplayProgress] = useState(0)

  // 1. Intro Animation Sequence
  useEffect(() => {
    if (!letterDRef.current || !ballRef.current) return;

    // Use a slight timeout to ensure DOM layout is calculated correctly
    const timer = setTimeout(() => {
      // Calculate ball trajectory starting from the center-right of D
      const dRect = letterDRef.current.getBoundingClientRect();
      const wrapRect = ballWrapperRef.current.getBoundingClientRect();
      
      let startX = dRect.right - wrapRect.left - (dRect.width * 0.1);
      let startY = dRect.top - wrapRect.top + (dRect.height * 0.4);

      if (isNaN(startX)) {
         startX = -200; startY = 40;
      }

      const tl = gsap.timeline({
        onComplete: () => setIntroComplete(true)
      });

      // Initial State
      gsap.set(textRestRef.current, { opacity: 0, x: -10 });
      gsap.set(iStemRef.current, { opacity: 0, y: 10 });
      gsap.set(ballWrapperRef.current, { x: startX });
      gsap.set(ballRef.current, { y: startY, scale: 0, opacity: 0 });

      // Stage 1: D appears, scales down, slides left
      tl.fromTo(letterDRef.current, 
        { opacity: 0, scale: 1.8, x: 40 },
        { opacity: 1, scale: 1, x: 0, duration: 1.2, ease: "power3.out" }
      )
      
      // Stage 2: D bounces (Squash and stretch)
      .to(letterDRef.current, {
        scaleY: 0.85, scaleX: 1.15, duration: 0.15, transformOrigin: "bottom"
      })
      .to(letterDRef.current, {
        scaleY: 1.1, scaleX: 0.9, y: -15, duration: 0.2, ease: "power2.out"
      })
      .addLabel("bounceApex")
      
      // D comes back down from bounce
      .to(letterDRef.current, {
        scaleY: 1, scaleX: 1, y: 0, duration: 0.4, ease: "bounce.out"
      }, "bounceApex")

      // Stage 3, 4, 5: Ball shoots out and arcs towards final position
      
      // X Axis (Wrapper handles X movement for the curve)
      // For a PERFECT rainbow curve, X must be completely linear!
      tl.to(ballWrapperRef.current, {
        x: 0, // Final X (its natural DOM position)
        duration: 0.7,
        ease: "none"
      }, "bounceApex")
      
      // Y Axis, Scale, and Opacity (Ball handles Y movement)
      // Using sine.out / sine.in with linear X creates a perfect symmetrical circle/rainbow arc!
      tl.to(ballRef.current, {
        opacity: 1, scale: 1, duration: 0.1, ease: "power2.out"
      }, "bounceApex")
      tl.to(ballRef.current, {
        y: -100, // Apex of curve (increased slightly for a taller rainbow)
        duration: 0.35,
        ease: "sine.out"
      }, "bounceApex")
      tl.to(ballRef.current, {
        y: 0, // Falls perfectly onto the i-stem
        duration: 0.35,
        ease: "sine.in"
      }, "bounceApex+=0.35")
      
      // Stage 6: Rest of text fades in gracefully
      .to([textRestRef.current, iStemRef.current], {
        opacity: 1,
        x: 0,
        y: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: "power2.out"
      }, "bounceApex+=0.4");

    }, 100); // slight delay

    return () => clearTimeout(timer);
  }, []);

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
    // Only exit when intro animation is fully complete and assets are loaded
    if (progress >= 100 && introComplete && displayProgress >= 99 && !animating) {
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
      
      // 2. Liquid Slide Up Effect - White Background Wave
      tl.to(whiteBgRef.current, {
        yPercent: -100,
        ease: "power3.inOut",
        duration: 1.0
      }, "-=0.1")

      // 3. Liquid Slide Up Effect - Black Background Wave
      tl.to(containerRef.current, {
        yPercent: -100,
        borderBottomLeftRadius: '50% 120px',
        borderBottomRightRadius: '50% 120px',
        ease: "power3.inOut",
        duration: 1.2
      }, "-=0.8")
    }
  }, [progress, introComplete, displayProgress, animating, onComplete])

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050508] origin-top overflow-hidden"
      style={{ willChange: 'transform, border-radius' }}
    >
      {/* 65% White Background with curved bottom */}
      <div 
         ref={whiteBgRef}
         className="absolute top-0 left-[-25%] w-[150%] bg-white z-0"
         style={{ height: '65%', borderBottomLeftRadius: '50% 100px', borderBottomRightRadius: '50% 100px', willChange: 'transform' }}
      />

      {/* Content wrapper with mix-blend-difference so text dynamically inverts color! */}
      <div className="relative z-10 flex flex-col items-center mix-blend-difference text-white">
        
        {/* Brand Text Container */}
        <div ref={textRef} className="relative flex items-end justify-center mb-12 h-20 text-5xl md:text-7xl font-bold tracking-wider">
          
          {/* Letter D */}
          <div ref={letterDRef} className="origin-bottom inline-block">
            D
          </div>
          
          {/* Rest of Dynoz A */}
          <div ref={textRestRef} className="flex ml-[2px]">
            ynoz A
          </div>

          {/* Letter i */}
          <div className="relative flex flex-col items-center justify-end h-full ml-1 md:ml-2">
            {/* Wrapper for X movement */}
            <div ref={ballWrapperRef} className="mb-[2px] md:mb-[6px] z-20">
              {/* The Projectile Ball / i-Dot for Y movement */}
              <div ref={ballRef} className="w-[10px] h-[10px] md:w-[14px] md:h-[14px] bg-white rounded-full" />
            </div>
            {/* The Stem */}
            <div ref={iStemRef} className="leading-none z-10">
              ı
            </div>
          </div>
          
        </div>
        
        <div ref={progressRef} className="flex flex-col items-center">
          <div className="w-64 h-[2px] bg-white/20 rounded-full overflow-hidden relative">
            <div 
              className="absolute top-0 left-0 h-full bg-white rounded-full transition-all duration-75 ease-linear"
              style={{ width: `${displayProgress}%`, boxShadow: '0 0 10px #ffffff' }}
            />
          </div>
          <p className="mt-4 text-xs font-bold tracking-[0.3em]">
            {displayProgress}%
          </p>
        </div>
      </div>
    </div>
  )
}
