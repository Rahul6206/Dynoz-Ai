import AnimatedText from './AnimatedText'
import GemNode from './GemNode'
import ScrollRevealText from './ScrollRevealText'
import TechCard from './TechCard'
import FooterWatermark from './FooterWatermark'
import AnimatedCounter from './AnimatedCounter'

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

      {/* MAIN 3D SCENES (Normal scroll, drives the 3D animation) */}
      <div id="main-3d-scenes" className="relative w-full z-10">

        {/* SCENE 1: HERO (With Sticky Container for Scroll-Pinning) */}
        <div className="w-full h-[250vh] relative z-0">
          <section className="sticky top-0 w-full h-screen flex flex-col items-center justify-center text-center px-4 bg-transparent z-0">
          <div className="max-w-5xl w-full flex flex-col items-center">
            <AnimatedText delay={0.2} className="text-[10px] md:text-xs uppercase tracking-[0.4em] text-white/50 mb-8 font-semibold">
              The Engine of Service
            </AnimatedText>

            <AnimatedText delay={0.4} className="relative mb-12">
              <h1 id="hero-title-1" className="text-5xl md:text-8xl font-medium tracking-tight text-white leading-[1.1]">
                Where Service <br /> Meets Intelligence
              </h1>
              <div id="hero-title-2" className="absolute top-0 left-0 w-full text-5xl md:text-8xl font-medium tracking-tight text-[#b5cbd6] leading-[1.1] opacity-0 translate-y-8">
                Welcome to <br /> The Future
              </div>
            </AnimatedText>

            <AnimatedText delay={0.6} className="text-sm md:text-base text-white/60 max-w-md font-light leading-relaxed">
              Dynoz automates customer interactions for hotels, travel agencies, OTAs, and airlines with multilingual AI agents across voice and chat.
            </AnimatedText>

            <AnimatedText delay={1.0} className="mt-16">
              <button className="px-8 py-3 rounded-full border border-white/20 text-xs uppercase tracking-widest text-white hover:bg-white hover:text-black transition-all duration-500 cursor-pointer">
                Discover
              </button>
            </AnimatedText>
          </div>
          </section>
        </div>

        {/* SCENE 2: RESERVATIONS */}
        <section className="w-full h-screen flex flex-col justify-center px-8 md:px-24 bg-transparent z-10">
          <div className="max-w-xl">
            <AnimatedText delay={0} className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-6 font-semibold">
              01 — Autonomy
            </AnimatedText>

            <AnimatedText delay={0.2} className="text-4xl md:text-6xl font-medium tracking-tight text-white mb-8">
              Reservations & <br /> Support Calls
            </AnimatedText>

            <AnimatedText delay={0.4} className="text-base text-white/60 font-light leading-relaxed max-w-sm">
              Handles inbound and outbound calls, inquiries, and intricate follow-ups across every segment with absolute precision.
            </AnimatedText>
          </div>
        </section>

        {/* SCENE 3: OPERATIONS */}
        <section className="w-full h-screen flex flex-col justify-center items-end px-8 md:px-24 text-right bg-transparent z-20">
          <div className="max-w-xl">
            <AnimatedText delay={0} className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-6 font-semibold">
              02 — Integration
            </AnimatedText>

            <AnimatedText delay={0.2} className="text-4xl md:text-6xl font-medium tracking-tight text-white mb-8">
              Real-Time <br /> Operations
            </AnimatedText>

            <AnimatedText delay={0.4} className="text-base text-white/60 font-light leading-relaxed max-w-sm ml-auto">
              Executes complex operational requests directly within the core systems your business already relies on. No friction.
            </AnimatedText>
          </div>
        </section>

        {/* SCENE 4: GLOBAL SCALE */}
        <section className="w-full h-screen flex flex-col items-center justify-center text-center px-4 bg-transparent z-30">
          <div className="max-w-3xl">
            <AnimatedText delay={0} className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-6 font-semibold">
              Scale
            </AnimatedText>

            <AnimatedText delay={0.2} className="text-5xl md:text-7xl font-medium tracking-tight text-white mb-10">
              Every Customer<br /> Instantly Assisted.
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

      {/* NEW STACKED CARDS SECTIONS (Below the main 3D content) */}
      <div id="stacked-cards" className="relative w-full z-40">

        {/* NEW PAGE 1: Technology Stack */}
        <section className="sticky top-0 w-full min-h-screen flex flex-col items-center justify-center px-4 py-24 bg-[#050811] rounded-t-[3rem] border-t border-blue-500/20 shadow-[0_-30px_60px_rgba(0,0,0,0.6)] z-40 overflow-hidden">
          
          {/* Subtle Background Grid Pattern */}
          <div className="absolute inset-0 pointer-events-none opacity-20" 
               style={{ 
                 backgroundImage: 'linear-gradient(rgba(59, 130, 246, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.2) 1px, transparent 1px)',
                 backgroundSize: '40px 40px',
                 maskImage: 'radial-gradient(circle at center, black 40%, transparent 80%)',
                 WebkitMaskImage: 'radial-gradient(circle at center, black 40%, transparent 80%)'
               }}
          />

          <div className="max-w-6xl w-full relative z-10">
            {/* Tighter Visual Hierarchy Header */}
            <div className="flex flex-col items-center text-center mb-16">
              <AnimatedText delay={0} className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-blue-400 mb-4 font-semibold opacity-80">
                Who we serve
              </AnimatedText>

              <AnimatedText delay={0.2} className="text-4xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-blue-100 via-white to-blue-600 drop-shadow-[0_0_20px_rgba(59,130,246,0.3)] mb-6">
                Technology Stack
              </AnimatedText>

              <AnimatedText delay={0.4} className="text-sm md:text-base text-white/50 max-w-2xl font-light leading-relaxed">
                Dynoz leverages modern, high-performance web technologies and neural-inspired architectures to deliver zero-latency operations for global hospitality.
              </AnimatedText>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <TechCard 
                delay={0.2}
                title="Hotels & Stays" 
                description="Automates front desk calls, concierge requests, and in-stay interactions with real-time PMS integration to execute, not just respond."
              />
              <TechCard 
                delay={0.4}
                title="Travel platforms" 
                description="Embed Dynoz as a native AI agent in your platform, powering voice and chat across support, bookings, and service workflows."
              />
              <TechCard 
                delay={0.6}
                title="Airlines" 
                description="Delivers always-on voice and chat support across traveler interactions, from status queries and rebooking to FAQs, in the traveler's language."
              />
            </div>
          </div>
        </section>

        {/* NEW PAGE 2: RPA */}
        <section className="sticky top-0 w-full min-h-screen flex flex-col justify-center px-8 md:px-24 bg-gradient-to-b from-[#1b1229] to-[#040208] rounded-t-[3rem] border-t border-purple-500/20 shadow-[0_-30px_60px_rgba(0,0,0,0.6)] z-50">
          <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <AnimatedText delay={0.2} className="text-4xl md:text-7xl font-medium tracking-tight text-white mb-8">
                Deep Integrations <br /> and Automation
              </AnimatedText>
              <AnimatedText delay={0.4} className="text-lg text-white/60 font-light leading-relaxed mb-8">
                Integrates directly with your existing software to execute tasks end to end, in real time.
              </AnimatedText>
            </div>
            <div className="space-y-6">
              <div className="p-6 border-b border-white/10">
                <h4 className="text-lg text-white font-semibold mb-2">Advantages</h4>
                <p className="text-sm text-white/50">Quality - reduce the impact of human error. Scalable and Flexible resources.</p>
              </div>
              <div className="p-6 border-b border-white/10">
                <h4 className="text-lg text-white font-semibold mb-2">Task Types</h4>
                <p className="text-sm text-white/50">Transactional, Recurring, Error prone, Volumetric, and Complex data entries.</p>
              </div>
            </div>
          </div>
        </section>

        {/* NEW PAGE 3: ABOUT US (Dark Mode + Node Diagram) - Stacking Card with Scrolling Text */}
        <section className="relative w-full z-60">
          
          {/* STICKY LAYER: Background, Rounded Top, Shadow, and Left 3D Node (Stays pinned) */}
          <div className="sticky top-0 w-full h-screen bg-[#010101] text-white rounded-t-[3rem] shadow-[0_-40px_80px_rgba(0,0,0,0.8)] overflow-hidden flex items-center px-8 md:px-24">
            <div className="max-w-7xl w-full mx-auto flex w-full">
              {/* Left Side: 3D Gem Node Diagram */}
              <div className="w-full lg:w-1/2 h-full flex items-center justify-center">
                <div className="relative w-full aspect-square md:aspect-auto md:h-[600px] flex items-center justify-center">
                  <GemNode />
                </div>
              </div>
              <div className="w-full lg:w-1/2"></div>
            </div>
          </div>

          {/* SCROLLING TEXT LAYER: Overlaid on top of the sticky background */}
          <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col lg:flex-row -mt-[100vh] px-8 md:px-24 pointer-events-none">
            {/* Empty left column */}
            <div className="w-full lg:w-1/2"></div>

            {/* Right Side: Long Scrolling Text Content */}
            <div className="w-full lg:w-1/2 pt-[100vh] pb-[120vh] flex flex-col gap-[60vh] pointer-events-auto">
              
              {/* Part 1 */}
              <div className="space-y-8">
                <AnimatedText delay={0.2} className="text-[12px] uppercase tracking-[0.4em] text-white/80 font-bold">
                  About Us
                </AnimatedText>
                <ScrollRevealText
                  text="Dynoz helps hospitality and travel businesses handle customer interactions faster, reduce operational load, and deliver consistent service at scale"
                  className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-gray-700 leading-[1.1]"
                />
              </div>

              {/* Part 2 */}
              <div className="space-y-8">
                <ScrollRevealText
                  text="Embed Dynoz as a native AI agent in your platform, powering voice and chat across support, bookings, and service workflows."
                  className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-gray-700 leading-[1.1]"
                />
              </div>

              {/* Part 3 */}
              <div className="space-y-8">
                <ScrollRevealText
                  text="Engineered for absolute speed, scale, and consistency across hotels, travel platforms, and global airlines."
                  className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-gray-700 leading-[1.1]"
                />
                <AnimatedText delay={0.2}>
                  <button className="mt-12 px-8 py-3 rounded-full border border-white/20 text-xs uppercase tracking-widest text-white hover:bg-white hover:text-black transition-all duration-300 cursor-pointer flex items-center gap-2">
                    Our Services <span>→</span>
                  </button>
                </AnimatedText>
              </div>

            </div>
          </div>
        </section>

        {/* NEW PAGE 4: Start Journey */}
        <section className="sticky top-0 w-full min-h-screen flex flex-col items-center justify-center px-4 bg-gradient-to-b from-[#141414] to-black rounded-t-[3rem] border-t border-white/20 shadow-[0_-30px_60px_rgba(0,0,0,0.6)] z-[70] -mt-[100vh]">
          <div className="text-center max-w-3xl">
            <AnimatedText delay={0.2} className="text-5xl md:text-8xl font-medium tracking-tight text-white mb-8">
              Ready to scale?
            </AnimatedText>
            <AnimatedText delay={0.4} className="text-lg text-white/60 font-light leading-relaxed mb-12">
              Ready to transform how your business serves customers
            </AnimatedText>
            <AnimatedText delay={0.6}>
              <button className="px-12 py-5 rounded-full bg-white text-black text-sm uppercase tracking-[0.2em] font-bold hover:bg-white/80 transition-colors cursor-pointer">
                Contact Us
              </button>
            </AnimatedText>
          </div>
        </section>

        {/* NEW PAGE 5: Impact Metrics */}
        <section className="relative w-full min-h-screen flex flex-col items-center justify-center px-4 py-32 bg-[#02040a] rounded-t-[3rem] border-t border-white/5 shadow-[0_-30px_60px_rgba(0,0,0,0.8)] z-[75] overflow-hidden">
          
          {/* Subtle Ambient Background */}
          <div className="absolute inset-0 pointer-events-none opacity-30" 
               style={{ 
                 backgroundImage: 'radial-gradient(circle at center, rgba(59, 130, 246, 0.05) 0%, transparent 70%)'
               }}
          />

          <div className="max-w-7xl w-full relative z-10 flex flex-col items-center">
            
            {/* Section Header */}
            <div className="text-center mb-24">
              <AnimatedText delay={0.2} className="text-[10px] md:text-xs uppercase tracking-[0.4em] text-blue-400/80 mb-6 font-semibold">
                GLOBAL IMPACT
              </AnimatedText>
              <AnimatedText delay={0.4} className="text-4xl md:text-6xl font-medium tracking-tight text-white">
                Proven Scale & Reliability
              </AnimatedText>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
              {/* Row 1 */}
              <AnimatedCounter value={10} suffix="M+" label="Guest Interactions" delay={0.2} duration={3} />
              <AnimatedCounter value={99.9} suffix="%" decimals={1} label="Uptime Reliability" delay={0.4} duration={3.5} />
              <AnimatedCounter value={24} suffix="/7" label="AI Operations" delay={0.6} duration={2.5} />
              
              {/* Row 2 (Centered 2 items) */}
              <div className="lg:col-span-3 flex flex-col md:flex-row justify-center gap-6 mt-0 lg:mt-6">
                <div className="w-full lg:w-1/3">
                  <AnimatedCounter value={50} suffix="+" label="Hotel Partners" delay={0.8} duration={3} />
                </div>
                <div className="w-full lg:w-1/3">
                  <AnimatedCounter value={15} label="Languages Supported" delay={1.0} duration={2.5} />
                </div>
              </div>
            </div>

          </div>
        </section>

      </div>

      {/* FOOTER SECTION */}
      <footer className="relative w-full bg-black text-white pt-32 pb-12 px-8 md:px-24 z-[80] overflow-hidden border-t border-white/10">
        
        {/* Animated Background Large Text Watermark */}
        <FooterWatermark text="DYNOZ AI" />

        <div className="relative max-w-7xl mx-auto z-10">
          {/* Top Section: Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-24">
            
            {/* Column 1: Brand & Newsletter */}
            <div className="md:col-span-2 pr-0 md:pr-12">
              <div className="font-semibold text-2xl tracking-widest uppercase text-white mb-6">
                Dynoz<span className="text-white/50">.ai</span>
              </div>
              <p className="text-sm text-white/60 font-light leading-relaxed mb-8 max-w-sm">
                The engineered AI operations layer built exclusively for hospitality and travel. Automate, scale, and elevate your service.
              </p>
              
              <div className="relative max-w-sm">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="w-full bg-white/5 border border-white/10 rounded-full py-4 pl-6 pr-32 text-sm text-white focus:outline-none focus:border-white/30 focus:bg-white/10 transition-all placeholder-white/30"
                />
                <button className="absolute right-1.5 top-1.5 bottom-1.5 px-6 rounded-full bg-white text-black text-xs uppercase tracking-widest font-bold hover:bg-white/80 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>

            {/* Column 2: Navigation */}
            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-white/40 mb-6">Navigation</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-sm text-white/70 hover:text-white transition-colors">Services</a></li>
                <li><a href="#" className="text-sm text-white/70 hover:text-white transition-colors">Technology</a></li>
                <li><a href="#" className="text-sm text-white/70 hover:text-white transition-colors">Enterprise</a></li>
                <li><a href="#" className="text-sm text-white/70 hover:text-white transition-colors">About Us</a></li>
              </ul>
            </div>

            {/* Column 3: Connect */}
            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-white/40 mb-6">Connect</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-sm text-white/70 hover:text-white transition-colors">LinkedIn</a></li>
                <li><a href="#" className="text-sm text-white/70 hover:text-white transition-colors">Twitter (X)</a></li>
                <li><a href="#" className="text-sm text-white/70 hover:text-white transition-colors">Instagram</a></li>
                <li><a href="#" className="text-sm text-white/70 hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

          </div>

          {/* Bottom Section: Copyright & Legal */}
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 gap-4">
            <p className="text-xs text-white/40 font-light">
              &copy; {new Date().getFullYear()} Dynoz AI. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-xs text-white/40 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-xs text-white/40 hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
