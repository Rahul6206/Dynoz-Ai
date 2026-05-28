import { ArrowRight, Bot, Globe, Zap } from 'lucide-react'

export default function Overlay() {
  return (
    <div id="overlay-container" className="relative w-full h-[300vh] pointer-events-auto overflow-hidden">
      
      {/* SECTION 1: HERO */}
      <section className="h-screen w-full flex flex-col items-center justify-center relative">
        <nav className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-50">
          <div className="font-bold text-2xl tracking-tighter text-white">Dynoz<span className="text-brand-green">.ai</span></div>
          <button className="px-6 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-md hover:bg-white/10 transition-colors">
            Request Demo
          </button>
        </nav>
        
        <div className="text-center z-10 max-w-4xl px-4 pointer-events-none mt-20">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50 mb-6">
            Where Service <br /> Meets Intelligence.
          </h1>
          <p className="text-xl md:text-2xl text-white/70 max-w-2xl mx-auto font-light">
            The AI operations layer built for hospitality and travel. Every customer instantly assisted.
          </p>
          <div className="mt-10 flex gap-4 justify-center pointer-events-auto">
            <button className="px-8 py-4 rounded-full bg-brand-green text-white font-medium hover:bg-emerald-500 transition-all flex items-center gap-2 group cursor-pointer">
              Start Automating 
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/40 text-sm tracking-widest uppercase animate-pulse">
          Scroll to explore
        </div>
      </section>

      {/* SECTION 2: FEATURES */}
      <section className="h-screen w-full flex items-center relative">
        <div className="w-full max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20">
          {/* Left side empty for 3D visibility */}
          <div className="hidden md:block"></div>
          
          <div className="space-y-8 pointer-events-auto">
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl">
              <Bot className="w-10 h-10 text-brand-green mb-4" />
              <h3 className="text-2xl font-bold mb-2">Reservations & Support</h3>
              <p className="text-white/60">Handles inbound and outbound calls, inquiries, and follow-ups across every segment.</p>
            </div>
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl translate-x-8">
              <Zap className="w-10 h-10 text-brand-green mb-4" />
              <h3 className="text-2xl font-bold mb-2">Real-time Operations</h3>
              <p className="text-white/60">Executes operational requests and orders directly within the systems your business runs on.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: GLOBAL SCALE */}
      <section className="h-screen w-full flex items-center justify-center relative">
        <div className="text-center z-10 max-w-3xl px-4 pointer-events-auto">
          <Globe className="w-16 h-16 text-brand-green mx-auto mb-8" />
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
            Multilingual. <br/> Always On.
          </h2>
          <p className="text-xl text-white/60 mb-12">
            Built for speed, scale, and consistency across hotels, travel platforms, and airlines globally.
          </p>
          <button className="px-8 py-4 rounded-full border border-white/20 hover:bg-white/10 transition-colors cursor-pointer">
            View Enterprise Solutions
          </button>
        </div>
      </section>

    </div>
  )
}
