import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ScrollRevealText({ text, className }) {
  const containerRef = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = containerRef.current.querySelectorAll('.reveal-word')
      
      // Set initial color to gray (white with 15% opacity for a subtle start)
      gsap.set(words, { color: 'rgba(255, 255, 255, 0.15)' })

      // Animate to a soft, premium white on scroll instead of harsh solid white
      gsap.to(words, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          end: "bottom 30%",
          scrub: 0.5,
        },
        color: 'rgba(255, 255, 255, 0.75)',
        stagger: 0.1,
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef} className={`flex flex-wrap ${className}`}>
      {text.split(' ').map((word, i) => (
        <span key={i} className="reveal-word inline-block mr-[0.25em]">
          {word}
        </span>
      ))}
    </div>
  )
}
