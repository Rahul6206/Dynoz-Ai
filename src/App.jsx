import { useState, useEffect } from 'react'
import Scene from './components/Scene'
import Overlay from './components/Overlay'
import LoadingScreen from './components/LoadingScreen'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // 1. Remove the instant HTML preloader once React is ready
    const loader = document.getElementById('initial-loader')
    if (loader) {
      loader.style.opacity = '0'
      setTimeout(() => loader.remove(), 500) // Wait for fade out
    }

    // 2. Lock scrolling while React loading screen is active
    if (isLoading) {
      document.body.style.overflow = 'hidden'
      window.scrollTo(0, 0)
    } else {
      document.body.style.overflow = 'auto'
    }
    
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [isLoading])

  return (
    <>
      {/* Loading Screen overlays everything and controls entrance animation */}
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      
      {/* Overlay just scrolls naturally with the page (Mounts first so GSAP can find its elements) */}
      <div className="relative z-10 w-full pointer-events-none">
        <Overlay />
      </div>

      {/* 3D Scene stays fixed in background */}
      <div className="fixed inset-0 z-0 bg-black pointer-events-none">
        <Scene />
      </div>
    </>
  )
}

export default App
