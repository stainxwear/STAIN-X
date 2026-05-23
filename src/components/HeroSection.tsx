import React from "react";
import { useSTAINX } from "../context/STAINXContext";
import { ChevronDown, Sparkles, Flame, ShieldAlert, ArrowRight } from "lucide-react";

export const HeroSection: React.FC = () => {
  const { setTab, countdownSeconds } = useSTAINX();

  // Helper to format remaining clock seconds into Scarcity drops timers
  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return {
      hours: h.toString().padStart(2, "0"),
      minutes: m.toString().padStart(2, "0"),
      seconds: s.toString().padStart(2, "0")
    };
  };

  const timer = formatTime(countdownSeconds);

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden bg-brand-black px-4 sm:px-6 lg:px-8 text-center pt-20">
      
      {/* Immersive Scanlines Layer and animated particle glowing backdrop */}
      <div className="absolute inset-0 scanline opacity-70 pointer-events-none z-0" />
      
      {/* Large visual atmosphere circles in back */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] max-w-4xl h-[40vh] bg-purple-950/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-zinc-900/45 rounded-full blur-[160px] pointer-events-none" />

      {/* Cybernetic code elements floating in margins for brutalist streetwear authority */}
      <div className="absolute left-8 top-1/3 hidden xl:block font-mono text-[9px] text-zinc-700 text-left space-y-1">
        <div>COORDINATES: CL99_S8</div>
        <div>ST_X // ARCHIVE_A1</div>
        <div>MEMBER ACCESS: LEVEL_03</div>
      </div>
      <div className="absolute right-8 top-1/3 hidden xl:block font-mono text-[9px] text-zinc-700 text-right space-y-1">
        <div>SYS_STATUS: RUNNING</div>
        <div>EMERGENCY OVERRIDE: AC_01</div>
        <div>DROP CYCLE: INDETERMINATE</div>
      </div>

      <div className="z-10 max-w-4xl flex flex-col items-center">
        {/* Dynamic Launch badge with subtle hover glow */}
        <div className="mb-4 inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-950 border border-zinc-900 text-[10px] tracking-[0.25em] font-mono text-zinc-400 uppercase rounded">
          <Sparkles size={10} className="text-purple-400 animate-pulse" />
          <span>KINETIC ARCHIVE DROP: ACTIVE VERSION</span>
        </div>

        {/* Aggressive Streetwear Headings */}
        <h1 className="relative font-display font-extrabold text-5xl sm:text-7xl md:text-8xl tracking-[0.18em] leading-tight select-none mt-2">
          {/* Main logo block with distress reflection */}
          <span className="block text-white filter drop-shadow-[0_10px_30px_rgba(255,255,255,0.08)] bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent transform transition-transform hover:scale-[1.01] duration-500">
            STAIN-X
          </span>
          {/* Subtitle / Slogan */}
          <span className="block mt-4 text-glow-purple text-purple-500 font-sans tracking-[0.45em] text-sm sm:text-lg md:text-xl font-semibold opacity-90">
            “LEAVE A MARK”
          </span>
        </h1>

        {/* Emotional Tagline */}
        <p className="mt-6 text-zinc-400 font-mono text-[11px] sm:text-sm tracking-widest max-w-xl mx-auto leading-relaxed uppercase">
          an underground rebellion against temporary aesthetics. engineered to last, designed to disturb, curated to imprint a memory on standard concrete streets.
        </p>

        {/* Dynamic drop Countdown section with visual urgent tickers */}
        <div className="mt-10 mb-8 p-6 bg-brand-dark/95 border border-zinc-900 rounded-lg max-w-md w-full relative group box-glow-silver">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500 to-transparent" />
          
          <div className="flex items-center justify-center gap-2 mb-3 text-[10px] font-mono tracking-[0.25em] text-purple-400 font-bold">
            <Flame size={12} className="animate-bounce" />
            <span>KINETIC PRE-RELEASE COUNTDOWN</span>
          </div>

          <div className="grid grid-cols-3 gap-4 text-center mt-2 font-mono">
            <div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-widest text-glow-silver">{timer.hours}</div>
              <div className="text-[8px] text-zinc-500 tracking-widest mt-1">HOURS</div>
            </div>
            <div className="relative">
              <span className="absolute -left-1 text-zinc-600 top-2 animate-ping">:</span>
              <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-widest text-glow-silver">{timer.minutes}</div>
              <div className="text-[8px] text-zinc-500 tracking-widest mt-1">MINUTES</div>
            </div>
            <div className="relative">
              <span className="absolute -left-1 text-zinc-600 top-2 animate-ping">:</span>
              <div className="text-3xl sm:text-4xl font-extrabold text-purple-400 tracking-widest text-glow-purple animate-pulse">{timer.seconds}</div>
              <div className="text-[8px] text-zinc-500 tracking-widest mt-1">SECONDS</div>
            </div>
          </div>

          {/* Social Proof indicator */}
          <div className="mt-4 flex items-center justify-center gap-1.5 text-[9px] font-mono text-zinc-500 border-t border-zinc-900/50 pt-3">
            <ShieldAlert size={10} className="text-purple-500 animate-pulse" />
            <span>HIGH CONVERSION SYSTEM TRIGGER: 147 USERS VIEWING NOW</span>
          </div>
        </div>

        {/* High-converting main Call To Actions */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center mt-2 z-10 w-full max-w-md">
          <button
            onClick={() => setTab("shop")}
            className="w-full sm:w-1/2 py-3 px-6 bg-white hover:bg-zinc-200 text-black font-semibold font-mono text-[11px] tracking-[0.3em] transition-all duration-300 transform rounded-sm flex items-center justify-center gap-1.5 cursor-pointer shadow-lg hover:shadow-white/10"
          >
            <span>SHOP NOW</span>
            <ArrowRight size={12} />
          </button>
          
          <button
            onClick={() => setTab("lookbook")}
            className="w-full sm:w-1/2 py-3 px-6 bg-transparent hover:bg-zinc-900 text-white border border-zinc-800 hover:border-zinc-500 font-semibold font-mono text-[11px] tracking-[0.3em] transition-all duration-300 rounded-sm cursor-pointer"
          >
            VIEW LOOKBOOK
          </button>
        </div>
      </div>

      {/* Down arrow indicator to prompt scrolling into Best Sellers */}
      <button 
        onClick={() => {
          const exploreSection = document.getElementById("featured-selection");
          if (exploreSection) {
            exploreSection.scrollIntoView({ behavior: "smooth" });
          }
        }}
        className="absolute bottom-6 flex flex-col items-center justify-center gap-2 text-zinc-600 hover:text-purple-400 transition-colors cursor-pointer group z-10 font-mono text-[8px] tracking-[0.3em]"
      >
        <span>EXPLORE ARCHIVE</span>
        <ChevronDown size={14} className="animate-bounce" />
      </button>

      {/* Extreme design background graphics */}
      <div className="absolute -bottom-16 -left-16 w-48 h-48 border border-zinc-950 opacity-10 rounded-full" />
      <div className="absolute -bottom-24 -right-24 w-72 h-72 border border-zinc-950 opacity-10 rounded-full" />
    </section>
  );
};
