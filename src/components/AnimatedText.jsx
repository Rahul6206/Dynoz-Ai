import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function AnimatedText({ children, className, delay = 0 }) {
  const textRef = useRef()

  useEffect(() => {
    // React 18 strict mode safety using gsap.context
    const ctx = gsap.context(() => {
      gsap.fromTo(textRef.current, 
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.5,
          delay: delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 90%", // Trigger slightly earlier
            once: true, // Only animate once so it never hides unexpectedly
          }
        }
      )
    }, textRef)

    // Revert context cleans up all timelines and triggers properly when component unmounts
    return () => ctx.revert()
  }, [delay])

  return (
    <div ref={textRef} className={className}>
      {children}
    </div>
  )
}
