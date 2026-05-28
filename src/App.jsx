import Scene from './components/Scene'
import Overlay from './components/Overlay'

function App() {
  return (
    <>
      {/* 3D Scene stays fixed in background */}
      <div className="fixed inset-0 z-0 bg-black pointer-events-none">
        <Scene />
      </div>
      
      {/* Overlay just scrolls naturally with the page */}
      <div className="relative z-10 w-full pointer-events-none">
        <Overlay />
      </div>
    </>
  )
}

export default App
