import { motion } from "motion/react";
import { useState } from "react";

// Beautiful custom vectors representing polished monochrome faces for the active users list
const Avatar1 = () => (
  <svg viewBox="0 0 100 100" className="w-8 h-8 rounded-full border border-white bg-zinc-900 object-cover z-20 hover:scale-110 transition-transform cursor-pointer">
    <rect width="100" height="100" fill="#1C1C1E" />
    <circle cx="50" cy="40" r="18" fill="#D1D1D6" opacity="0.9" />
    <path d="M15,85 C15,62 35,58 50,58 C65,58 85,62 85,85" fill="#D1D1D6" opacity="0.9" />
    <circle cx="50" cy="25" r="95" fill="none" stroke="#ff2113" strokeWidth="1.5" opacity="0.1" />
  </svg>
);

const Avatar2 = () => (
  <svg viewBox="0 0 100 100" className="w-8 h-8 rounded-full border border-white bg-zinc-800 object-cover -ml-2.5 z-10 hover:scale-110 transition-transform cursor-pointer">
    <rect width="100" height="100" fill="#2C2C2E" />
    <circle cx="50" cy="40" r="18" fill="#E5E5EA" opacity="0.85" />
    <path d="M18,85 C18,63 35,59 50,59 C65,59 82,63 82,85" fill="#E5E5EA" opacity="0.85" />
  </svg>
);

const Avatar3 = () => (
  <svg viewBox="0 0 100 100" className="w-8 h-8 rounded-full border border-white bg-zinc-900 object-cover -ml-2.5 z-0 hover:scale-110 transition-transform cursor-pointer">
    <rect width="100" height="100" fill="#1C1C1E" />
    <circle cx="50" cy="40" r="18" fill="#8E8E93" opacity="0.9" />
    <path d="M15,85 C15,62 35,58 50,58 C65,58 85,62 85,85" fill="#8E8E93" opacity="0.9" />
  </svg>
);

export default function App() {
  const [activeTab, setActiveTab] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className={`relative min-h-screen text-white overflow-x-hidden bg-black selection:bg-red-600/30 selection:text-white ${
      activeTab === "Home"
        ? "pb-12 lg:pb-0 lg:h-screen lg:max-h-screen lg:flex lg:flex-col lg:justify-between lg:overflow-hidden"
        : "pb-16"
    }`}>
      {/* Background Video Loop */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-70 pointer-events-none"
      >
        <source src="https://res.cloudinary.com/dhymf0ogg/video/upload/v1780571317/create_a_second_k_video_of_1_w2fu5h.mp4" type="video/mp4" />
      </video>

      {/* Dynamic Ambient Background Glows to enhance video colors */}
      <div className="absolute top-0 inset-x-0 h-[60vh] ambient-glow-top z-0 pointer-events-none" />
      <div className="absolute top-[30vh] left-[10vw] w-[50vw] h-[50vw] ambient-glow-center z-0 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] ambient-glow-bottom z-0 pointer-events-none" />

      {/* Decorative vertical grill pattern lines for high-tech look */}
      <div className="absolute inset-y-0 left-12 w-px bg-zinc-950/40 z-0 pointer-events-none hidden lg:block" />
      <div className="absolute inset-y-0 right-12 w-px bg-zinc-950/40 z-0 pointer-events-none hidden lg:block" />

      {/* Header Bar */}
      <header className="relative z-50 max-w-7xl w-full mx-auto px-6 md:px-12 py-6 flex items-center justify-between shrink-0">
        {/* Left branding: Morphing Logo and Back to Home Button */}
        <div className="relative">
          {activeTab === "Home" ? (
            <motion.div 
              layoutId="header-branding"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
              onClick={() => {
                setActiveTab("Home");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex items-center gap-3 cursor-pointer group select-none"
            >
              {/* Logo shape: stylized overlapping red-orange ovals */}
              <div className="relative w-9 h-6 flex items-center justify-center">
                <div className="absolute left-0 w-5 h-5 rounded-full bg-linear-to-tr from-red-600 to-red-500 opacity-90 group-hover:scale-105 group-hover:rotate-12 transition-all duration-300" />
                <div className="absolute right-0 w-5 h-5 rounded-full bg-linear-to-tr from-red-500/90 to-red-600/80 mix-blend-screen group-hover:scale-105 group-hover:-rotate-12 transition-all duration-300" />
              </div>
              <span className="text-xl font-bold tracking-tight font-display text-white">
                AgentAI
              </span>
            </motion.div>
          ) : (
            <motion.div
              layoutId="header-branding"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
              onClick={() => {
                setActiveTab("Home");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex items-center gap-2 px-4.5 py-2 rounded-full bg-zinc-950/90 hover:bg-zinc-900 border border-zinc-900 hover:border-red-500/40 text-xs font-semibold group cursor-pointer transition-all duration-300 select-none shadow-lg shadow-black/80"
            >
              <svg className="w-3.5 h-3.5 text-[#ff2113] group-hover:-translate-x-1 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span className="text-zinc-350 group-hover:text-white font-medium transition-colors">
                Back to Home
              </span>
            </motion.div>
          )}
        </div>

        {/* Center: Glass Nav Capsule */}
        {activeTab === "Home" ? (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="hidden md:flex items-center p-1 bg-zinc-950/60 border border-zinc-900/65 rounded-full shadow-2xl backdrop-blur-xl"
          >
            {["Home", "Services", "Works", "About", "Contact"].map((tab) => {
              const isSelected = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => {
                    if (tab === "Services") {
                      setActiveTab("Services");
                    } else {
                      setActiveTab("Home");
                    }
                  }}
                  className={`relative px-5 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all duration-300 outline-none ${
                    isSelected ? "text-white" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="activeTabGlow"
                      className="absolute inset-0 bg-red-600 rounded-full -z-10 shadow-lg shadow-red-600/30"
                      transition={{ type: "spring", stiffness: 350, damping: 28 }}
                    />
                  )}
                  {tab}
                </button>
              );
            })}
          </motion.div>
        ) : (
          <div className="hidden md:block w-1" />
        )}

        {/* Right: Menu trigger button */}
        {activeTab === "Home" ? (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <button 
              onClick={() => setMenuOpen(!menuOpen)}
              className="bg-[#ff2113] hover:bg-red-500 font-semibold px-5 py-2.5 rounded-full text-xs inline-flex items-center gap-2 button-glow text-white transition-all cursor-pointer hover:scale-105 active:scale-95"
            >
              Menu
              <span className="text-[10px] tracking-widest font-mono opacity-85 mt-0.5">::</span>
            </button>

            {/* Dropdown menu overlay */}
            {menuOpen && (
              <div className="absolute right-0 mt-3 w-56 p-4 rounded-2xl bg-zinc-950 border border-zinc-900 shadow-2xl z-50 flex flex-col gap-2 backdrop-blur-xl">
                {["Home", "Services", "Works", "About", "Contact"].map((item) => (
                  <button
                    key={item}
                    onClick={() => {
                      if (item === "Services") {
                        setActiveTab("Services");
                      } else {
                        setActiveTab("Home");
                      }
                      setMenuOpen(false);
                    }}
                    className={`text-left px-3 py-2 rounded-xl text-sm transition-all duration-150 ${
                      activeTab === item ? "bg-red-950/40 text-red-500 font-medium" : "text-zinc-400 hover:text-white hover:bg-zinc-900"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        ) : (
          <div className="w-1" />
        )}
      </header>

      {/* Main Screen Content */}
      <div className={`relative z-10 w-full ${
        activeTab === "Home"
          ? "lg:flex-1 lg:flex lg:flex-col lg:justify-center overflow-y-auto lg:overflow-visible"
          : "pb-24 lg:pb-32"
      }`}>
        {activeTab === "Home" ? (
          /* ── VIEW 1: Hero ── */
          <motion.div
            key="hero-main"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5 }}
            className="w-full lg:h-[calc(100vh-130px)] lg:max-h-[820px] lg:flex lg:items-center py-6 lg:py-0"
          >
            <main className="max-w-7xl mx-auto w-full px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center lg:items-center">
              
              {/* Left Column */}
              <div className="lg:col-span-7 flex flex-col items-start gap-4 justify-center">
                
                {/* Status badge */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="flex items-center gap-2.5 px-4 py-2 rounded-full border border-zinc-800/60 bg-zinc-950/40 backdrop-blur-md"
                >
                  <div className="relative w-2.5 h-2.5 flex items-center justify-center">
                    <span className="absolute inline-flex h-2 w-2 rounded-full bg-red-600 opacity-75 animate-ping" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-500" />
                  </div>
                  <span className="font-mono text-[10px] tracking-wider uppercase font-semibold text-zinc-300">
                    Autonomous Agent Platform · Now in GA
                  </span>
                </motion.div>

                {/* Hero headline */}
                <div className="relative mt-1">
                  <h1 className="text-4xl sm:text-6xl lg:text-[4.8rem] xl:text-[5.3rem] leading-[1.05] tracking-tight font-display font-medium text-left">
                    <div className="flex flex-wrap items-baseline gap-x-5">
                      <span>Your AI.</span>
                      <span className="font-sans text-[11px] leading-tight text-zinc-500 uppercase tracking-widest font-normal inline-block max-w-[100px] pb-4 select-none">
                        Always on<br />
                        <span className="text-zinc-400">always ahead</span>
                      </span>
                    </div>

                    <div className="gradient-text-red block">
                      Thinks Fast.
                    </div>

                    <div className="gradient-text-red-deep block">
                      Acts Faster.
                    </div>
                  </h1>
                </div>

                {/* Value proposition */}
                <p className="text-zinc-400 text-sm md:text-base leading-relaxed max-w-xl mt-3 font-normal tracking-wide">
                  AgentAI gives your product a brain. Deploy autonomous agents that understand context, 
                  reason across your data, and take action — all without a human in the loop.
                </p>

                {/* CTA buttons */}
                <div className="flex flex-wrap items-center gap-4 mt-6 z-10 w-full">
                  <button 
                    onClick={() => {
                      setActiveTab("Services");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="group relative px-7 py-3.5 rounded-full text-xs font-bold tracking-wider uppercase text-white bg-linear-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 button-glow duration-300 transition-all cursor-pointer hover:scale-104 active:scale-97 flex items-center gap-2.5 shadow-lg"
                  >
                    Deploy Your Agent
                    <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </button>

                  <button 
                    onClick={() => {
                      setActiveTab("Services");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="group relative px-6 py-3.5 rounded-full text-xs font-semibold tracking-wider uppercase text-zinc-350 hover:text-white border border-zinc-850 hover:border-red-500/40 bg-zinc-950/20 backdrop-blur-md transition-all duration-300 cursor-pointer hover:bg-zinc-900/30 active:scale-97 flex items-center gap-2"
                  >
                    See How It Works
                    <span className="text-zinc-600 group-hover:text-red-500 pl-0.5 transition-colors duration-300">→</span>
                  </button>
                </div>

              </div>

              {/* Right Column: Metric cards */}
              <div className="lg:col-span-5 flex flex-col justify-between h-full gap-6 mt-6 lg:mt-0 py-2">
                
                {/* Directional tag */}
                <div className="lg:text-right self-start lg:self-end flex flex-col items-start lg:items-end gap-1 px-1">
                  <div className="flex items-center gap-1.5 text-zinc-500">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#ff2113" strokeWidth="2.5" className="rotate-45">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                    <span className="font-sans text-[10px] tracking-widest uppercase font-semibold text-zinc-500 select-none">
                      Trusted by
                    </span>
                  </div>
                  
                  <div className="flex flex-col items-start lg:items-end font-display">
                    <span className="text-xs font-semibold tracking-widest text-zinc-350 select-none">
                      ENGINEERS
                    </span>
                    <span className="text-xs font-bold tracking-widest text-[#ff2113] select-none">
                      WORLDWIDE
                    </span>
                  </div>
                </div>

                {/* Bento metric cards */}
                <div className="flex flex-col gap-4 w-full">
                  
                  {/* Card 1: Active Users */}
                  <div className="card-bordered rounded-2xl p-5 flex flex-col justify-between min-h-[115px] group hover:border-red-500/20 transition-all duration-300">
                    <div className="font-mono text-[10px] uppercase font-semibold tracking-wider text-zinc-500 group-hover:text-zinc-400 transition-colors">
                      Active users
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-3xl font-display font-medium tracking-tight">
                        2.4M+
                      </span>
                      
                      <div className="flex items-center">
                        <Avatar1 />
                        <Avatar2 />
                        <Avatar3 />
                      </div>
                    </div>
                  </div>

                  {/* Cards 2 & 3: Tasks automated + Uptime */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                    <div className="card-bordered rounded-2xl p-5 flex flex-col justify-between min-h-[115px] group hover:border-red-500/20 transition-all duration-300">
                      <div className="font-mono text-[10px] uppercase font-semibold tracking-wider text-zinc-500 group-hover:text-zinc-400 transition-colors">
                        Tasks automated
                      </div>
                      <div className="flex flex-col items-start gap-1 mt-3">
                        <span className="text-3xl font-display font-medium tracking-tight">
                          1.8B
                        </span>
                        <span className="text-[9px] leading-tight text-zinc-400 font-normal">
                          agent actions<br />
                          <span className="text-zinc-500">this month alone</span>
                        </span>
                      </div>
                    </div>

                    <div className="card-bordered rounded-2xl p-5 flex flex-col justify-between min-h-[115px] group hover:border-red-500/20 transition-all duration-300">
                      <div className="font-mono text-[10px] uppercase font-semibold tracking-wider text-zinc-500 group-hover:text-zinc-400 transition-colors">
                        Platform uptime
                      </div>
                      <div className="flex flex-col items-start gap-1 mt-3">
                        <span className="text-3xl font-display font-medium tracking-tight">
                          99.9%
                        </span>
                        <span className="text-[9px] leading-tight text-zinc-400 font-normal">
                          guaranteed SLA<br />
                          <span className="text-zinc-500">enterprise-grade</span>
                        </span>
                      </div>
                    </div>
                  </div>

                </div>

              </div>

            </main>
          </motion.div>
        ) : (
          /* ── VIEW 2: Platform deep-dive ── */
          <motion.div
            key="intelligence-section"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-7xl mx-auto px-6 md:px-12 pt-8 pb-12 relative"
          >
            {/* Release pill */}
            <div className="flex items-center justify-center mb-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-zinc-800/80 bg-zinc-950/60 text-xs backdrop-blur-md select-none group hover:border-red-500/30 transition-all duration-300">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-600 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                </span>
                <span className="text-[#ff2113] font-bold font-mono text-[9px] tracking-wide uppercase px-1.5 py-0.5 rounded bg-red-950/30">New</span>
                <span className="text-zinc-300 font-medium text-[11px]">Agent Runtime v3 — now generally available</span>
                <span className="text-zinc-500 text-[11px] font-semibold group-hover:translate-x-1.5 group-hover:text-red-400 transition-all duration-300 ml-1">›</span>
              </div>
            </div>

            {/* Section headline */}
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-display font-semibold tracking-tight text-center max-w-4xl mx-auto leading-[1.08] mt-3">
              The engine behind <br />
              <span className="font-serif italic font-normal text-linear-gradient bg-gradient-to-r from-red-400 via-red-200 to-red-500 bg-clip-text text-transparent px-2.5 relative select-none">
                your AI.
              </span>
            </h2>

            {/* Section subheading */}
            <p className="text-zinc-400 text-sm md:text-base text-center max-w-xl mx-auto mt-6 leading-relaxed font-normal tracking-wide">
              One platform to connect your data, reason over it in real time, and trigger precise actions — so your agents do the work while your team focuses on what's next.
            </p>

            {/* CTA group */}
            <div className="flex flex-col items-center gap-6 mt-8 mb-16">
              <button className="px-8 py-4 rounded-full text-xs font-bold tracking-wider uppercase text-white bg-linear-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 button-glow duration-300 transition-all cursor-pointer active:scale-97 hover:scale-103 flex items-center gap-2">
                Start Building Free
                <span className="font-semibold text-xs leading-none pl-1 text-white/90">›</span>
              </button>

              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 mt-1.5">
                {[
                  "No credit card",
                  "Unlimited agent runs",
                  "Cancel anytime"
                ].map((text, i) => (
                  <div key={i} className="flex items-center gap-2 text-zinc-400 text-xs font-medium">
                    <div className="w-4 h-4 rounded-full bg-red-950/40 border border-red-500/20 flex items-center justify-center">
                      <svg className="w-2.5 h-2.5 text-red-500 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Three Pillar Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              
              {/* Card 1: Connect your data */}
              <div className="card-bordered rounded-3xl p-7 flex flex-col justify-between group hover:border-zinc-800 transition-all duration-300">
                <div>
                  <div className="w-11 h-11 rounded-2xl border border-red-500/25 bg-red-950/20 flex items-center justify-center text-red-500 shadow-md shadow-red-500/5 mb-5 group-hover:scale-105 transition-transform duration-300">
                    <svg className="w-5.5 h-5.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>

                  <h3 className="text-xl font-display font-semibold text-white tracking-tight mb-2.5">
                    Connect your data
                  </h3>
                  <p className="text-zinc-400 text-xs md:text-sm leading-relaxed font-normal tracking-wide">
                    Plug in any source — databases, APIs, documents — and give your agents a unified memory to reason from.
                  </p>
                </div>

                <div className="relative w-full h-44 mt-8 bg-zinc-950/80 border border-zinc-900/60 rounded-2xl p-4 flex items-center justify-between overflow-hidden">
                  <div className="absolute right-4 w-28 h-28 rounded-full bg-red-650/10 blur-2xl pointer-events-none" />

                  <div className="flex flex-col gap-2 z-10 w-1/4">
                    {[
                      { icon: "🗄️", label: "DB" },
                      { icon: "🔌", label: "API" },
                      { icon: "📄", label: "Docs" },
                      { icon: "⟨/⟩", label: "Code" }
                    ].map((item, idx) => (
                      <div key={idx} className="w-8 h-8 rounded-lg bg-zinc-900/90 border border-zinc-800/80 flex items-center justify-center text-xs text-zinc-400 hover:text-white hover:border-red-500/30 transition-all duration-300">
                        <span className="font-mono text-[9px]">{item.icon}</span>
                      </div>
                    ))}
                  </div>

                  <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 300 176" preserveAspectRatio="none">
                    <path d="M 46 30 C 130 30, 150 88, 230 88" stroke="rgba(255, 33, 19, 0.22)" strokeWidth="1.5" strokeDasharray="3,3" fill="none" />
                    <path d="M 46 68 C 130 68, 150 88, 230 88" stroke="rgba(255, 33, 19, 0.22)" strokeWidth="1.5" strokeDasharray="3,3" fill="none" />
                    <path d="M 46 106 C 130 106, 150 88, 230 88" stroke="rgba(255, 33, 19, 0.22)" strokeWidth="1.5" strokeDasharray="3,3" fill="none" />
                    <path d="M 46 144 C 130 144, 150 88, 230 88" stroke="rgba(255, 33, 19, 0.22)" strokeWidth="1.5" strokeDasharray="3,3" fill="none" />
                    <circle r="2.5" fill="#ff2113">
                      <animateMotion dur="2.4s" repeatCount="indefinite" path="M 46 30 C 130 30, 150 88, 230 88" />
                    </circle>
                    <circle r="2.5" fill="#ff2113">
                      <animateMotion dur="2.8s" begin="0.7s" repeatCount="indefinite" path="M 46 68 C 130 68, 150 88, 230 88" />
                    </circle>
                    <circle r="2.5" fill="#ffffff">
                      <animateMotion dur="2s" begin="0.3s" repeatCount="indefinite" path="M 46 106 C 130 106, 150 88, 230 88" />
                    </circle>
                    <circle r="2.5" fill="#ff2113">
                      <animateMotion dur="3s" begin="1.1s" repeatCount="indefinite" path="M 46 144 C 130 144, 150 88, 230 88" />
                    </circle>
                  </svg>

                  <div className="mr-3 z-10">
                    <div className="w-14 h-14 rounded-2xl bg-zinc-950 border-2 border-red-500/80 flex items-center justify-center shadow-[0_0_20px_rgba(255,33,19,0.35)] animate-pulse">
                      <div className="relative w-8 h-8 flex items-center justify-center">
                        <div className="absolute w-5 h-5 rounded-full bg-red-650 opacity-80" />
                        <div className="absolute w-4 h-4 rounded-full bg-white opacity-85 mix-blend-screen hover:scale-110 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: Reason in real time */}
              <div className="card-bordered rounded-3xl p-7 flex flex-col justify-between group hover:border-zinc-800 transition-all duration-300">
                <div>
                  <div className="w-11 h-11 rounded-2xl border border-red-500/25 bg-red-950/20 flex items-center justify-center text-red-500 shadow-md shadow-red-500/5 mb-5 group-hover:scale-105 transition-transform duration-300">
                    <svg className="w-5.5 h-5.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-display font-semibold text-white tracking-tight mb-2.5">
                    Reason in real time
                  </h3>
                  <p className="text-zinc-400 text-xs md:text-sm leading-relaxed font-normal tracking-wide">
                    Agents that think — analyzing signals, weighing options, and reaching the right conclusion before you even ask.
                  </p>
                </div>

                <div className="relative w-full h-44 mt-8 bg-zinc-950/80 border border-zinc-900/60 rounded-2xl p-4 overflow-hidden flex flex-col justify-end">
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:18px_18px] pointer-events-none" />
                  <div className="absolute top-8 right-12 z-20 flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-600 border border-red-500/40 text-[9px] font-bold text-white shadow-xl animate-bounce">
                    <span>▲</span>
                    <span>97% conf.</span>
                  </div>
                  <svg className="w-full h-28 overflow-visible" viewBox="0 0 300 120" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="glowGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#ff2113" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#ff2113" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path d="M 10 90 Q 70 85, 110 52 T 210 32 T 290 10" fill="url(#glowGrad)" stroke="transparent" />
                    <path d="M 10 90 Q 70 85, 110 52 T 210 32 T 290 10" fill="none" stroke="#ff2113" strokeWidth="3.5" strokeLinecap="round" />
                    <line x1="210" y1="32" x2="210" y2="120" stroke="rgba(255,255,255,0.08)" strokeWidth="1" strokeDasharray="3,3" />
                    <circle cx="210" cy="32" r="6.5" fill="#ffffff" stroke="#ff2113" strokeWidth="2.5" className="animate-pulse" />
                    <circle cx="210" cy="32" r="3" fill="#ff2113" />
                  </svg>
                </div>
              </div>

              {/* Card 3: Act with precision */}
              <div className="card-bordered rounded-3xl p-7 flex flex-col justify-between group hover:border-zinc-800 transition-all duration-300">
                <div>
                  <div className="w-11 h-11 rounded-2xl border border-red-500/25 bg-red-950/20 flex items-center justify-center text-red-500 shadow-md shadow-red-500/5 mb-5 group-hover:scale-105 transition-transform duration-300">
                    <svg className="w-5.5 h-5.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-display font-semibold text-white tracking-tight mb-2.5">
                    Act with precision
                  </h3>
                  <p className="text-zinc-400 text-xs md:text-sm leading-relaxed font-normal tracking-wide">
                    Fine-grained controls, audit logs, and guardrails ensure every agent action is accountable and reversible.
                  </p>
                </div>

                <div className="relative w-full h-44 mt-8 bg-zinc-950/80 border border-zinc-900/60 rounded-2xl overflow-hidden flex items-center justify-center">
                  <div className="absolute w-32 h-32 rounded-full border border-zinc-800/40 animate-[spin_16s_linear_infinite]" />
                  <div className="absolute w-24 h-24 rounded-full border border-dashed border-red-500/15 animate-[spin_10s_linear_infinite_reverse]">
                    <div className="absolute top-0 right-0 w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_10px_#ff2113]" />
                  </div>
                  <div className="absolute w-16 h-16 rounded-full border border-zinc-800/60 animate-[spin_6s_linear_infinite]" />
                  <div className="relative w-12 h-12 rounded-full bg-zinc-950/90 border border-red-500/40 flex items-center justify-center shadow-[0_0_18px_rgba(255,33,19,0.3)] z-10">
                    <svg className="w-5 h-5 text-red-500 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5 4v6m-3-3h6m-3-3V3m-9 14h-2a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2z" />
                    </svg>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-red-950/10 to-transparent pointer-events-none" />
                </div>
              </div>

            </div>

            {/* Back to Home */}
            <div className="flex justify-center mt-12">
              <button 
                onClick={() => {
                  setActiveTab("Home");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="text-zinc-500 hover:text-white transition-colors duration-200 text-xs font-mono tracking-wider uppercase flex items-center gap-2 cursor-pointer"
              >
                <span>←</span> Back to main landing
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
