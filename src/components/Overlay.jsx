import AnimatedText from './AnimatedText'

export default function Overlay() {
  return (
    <div className="w-full pointer-events-auto z-10">
      
      {/* Minimal Navbar */}
      <nav className="fixed top-0 left-0 w-full p-8 flex justify-between items-center z-50 mix-blend-difference pointer-events-auto">
        <div className="font-semibold text-lg tracking-widest uppercase text-white">
          Dynoz<span className="text-white/50">.ai</span>
        </div>
        <button className="text-xs uppercase tracking-[0.2em] font-medium text-white hover:text-white/70 transition-colors cursor-pointer">
          Menu
        </button>
      </nav>

      {/* Cinematic Dark Gradient Overlay (Fixed Behind Text) */}
      <div className="fixed inset-0 pointer-events-none cinematic-gradient z-0 opacity-80"></div>

      {/* Scroll Snapping Container */}
      <div id="main-scroll-content" className="relative w-full z-10">
        
        {/* SCENE 1: HERO */}
        <section className="snap-section w-full h-screen flex flex-col items-center justify-center text-center px-4">
          <div className="max-w-5xl w-full flex flex-col items-center">
            <AnimatedText delay={0.2} className="text-[10px] md:text-xs uppercase tracking-[0.4em] text-white/50 mb-8 font-semibold">
              The Engine of Service
            </AnimatedText>
            
            <AnimatedText delay={0.4} className="text-5xl md:text-8xl font-medium tracking-tight text-white leading-[1.1] mb-12">
              Where Service <br /> Meets Intelligence
            </AnimatedText>
            
            <AnimatedText delay={0.6} className="text-sm md:text-base text-white/60 max-w-md font-light leading-relaxed">
              Dynoz is an engineered AI operations layer built exclusively for hospitality and travel. Every customer, instantly assisted.
            </AnimatedText>

            <AnimatedText delay={1.0} className="mt-16">
              <button className="px-8 py-3 rounded-full border border-white/20 text-xs uppercase tracking-widest text-white hover:bg-white hover:text-black transition-all duration-500 cursor-pointer">
                Discover
              </button>
            </AnimatedText>
          </div>
        </section>

        {/* SCENE 2: RESERVATIONS */}
        <section className="snap-section w-full h-screen flex flex-col justify-center px-8 md:px-24">
          <div className="max-w-xl">
            <AnimatedText delay={0} className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-6 font-semibold">
              01 — Autonomy
            </AnimatedText>
            
            <AnimatedText delay={0.2} className="text-4xl md:text-6xl font-medium tracking-tight text-white mb-8">
              Reservations & <br/> Support Calls
            </AnimatedText>
            
            <AnimatedText delay={0.4} className="text-base text-white/60 font-light leading-relaxed max-w-sm">
              Handles inbound and outbound calls, inquiries, and intricate follow-ups across every segment with absolute precision.
            </AnimatedText>
          </div>
        </section>

        {/* SCENE 3: OPERATIONS */}
        <section className="snap-section w-full h-screen flex flex-col justify-center items-end px-8 md:px-24 text-right">
          <div className="max-w-xl">
            <AnimatedText delay={0} className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-6 font-semibold">
              02 — Integration
            </AnimatedText>
            
            <AnimatedText delay={0.2} className="text-4xl md:text-6xl font-medium tracking-tight text-white mb-8">
              Real-Time <br/> Operations
            </AnimatedText>
            
            <AnimatedText delay={0.4} className="text-base text-white/60 font-light leading-relaxed max-w-sm ml-auto">
              Executes complex operational requests directly within the core systems your business already relies on. No friction.
            </AnimatedText>
          </div>
        </section>

        {/* SCENE 4: GLOBAL SCALE */}
        <section className="snap-section w-full h-screen flex flex-col items-center justify-center text-center px-4">
          <div className="max-w-3xl">
            <AnimatedText delay={0} className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-6 font-semibold">
              Scale
            </AnimatedText>
            
            <AnimatedText delay={0.2} className="text-5xl md:text-7xl font-medium tracking-tight text-white mb-10">
              Multilingual. <br/> Always On.
            </AnimatedText>
            
            <AnimatedText delay={0.4} className="text-lg text-white/60 font-light leading-relaxed max-w-lg mx-auto mb-16">
              Engineered for absolute speed, scale, and consistency across hotels, travel platforms, and global airlines.
            </AnimatedText>

            <AnimatedText delay={0.6}>
              <button className="px-10 py-4 rounded-full bg-white text-black text-xs uppercase tracking-widest font-semibold hover:bg-white/90 transition-colors cursor-pointer">
                View Enterprise Solutions
              </button>
            </AnimatedText>
          </div>
        </section>

      </div>
    </div>
  )
}
