import React from "react";
import { useSTAINX } from "../context/STAINXContext";
import { HelpCircle, Terminal, EyeOff, ShieldCheck, HeartCrack } from "lucide-react";

export const AboutView: React.FC = () => {
  const { setTab } = useSTAINX();

  return (
    <div className="min-h-screen bg-brand-black pt-[104px] pb-24 px-4 sm:px-6 lg:px-8 relative select-none">
      
      {/* Corner Line Accents - Professional Polish */}
      <div className="absolute top-[104px] left-4 w-4 h-4 border-t border-l border-white/20"></div>
      <div className="absolute top-[104px] right-4 w-4 h-4 border-t border-r border-white/20"></div>

      <div className="max-w-4xl mx-auto text-center mb-16 border-b border-zinc-900 pb-10">
        <span className="text-purple-400 font-mono text-[9px] tracking-[0.3em] uppercase block mb-1.5 font-bold">// STAIN-X MANIFESTO</span>
        <h1 className="font-display font-black text-4xl sm:text-6xl tracking-[0.1em] text-white">LEAVE A MARK</h1>
        <p className="font-mono text-zinc-500 text-[10px] sm:text-xs tracking-[0.2em] mt-3 uppercase leading-relaxed max-w-xl mx-auto">
          we reject temporary aesthetics and fast-fashion consumer cycles. stain-x stands as an indelible brand of expression on standard city streets.
        </p>
      </div>

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch mb-16">
        
        {/* Card 1: Rebellious Heritage */}
        <div className="bg-[#09090a] border border-zinc-900 p-8 rounded relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-purple-500" />
          <HeartCrack size={24} className="text-purple-500 mb-6 group-hover:scale-110 transition-transform" />
          
          <h2 className="font-display font-extrabold text-lg text-white tracking-widest uppercase mb-4">THE REBELLION OF FORM</h2>
          <p className="font-mono text-xs text-zinc-400 tracking-wider leading-relaxed uppercase">
            Founded during the height of synthetic design exhaustion. STAIN-X was ignited in subterranean clubscapes and brutalist housing blocks. We wanted weight we could feel—fabrics that wrap the frame like protective shields against digital noise.
          </p>
        </div>

        {/* Card 2: Technical Precision */}
        <div className="bg-[#09090a] border border-zinc-900 p-8 rounded relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-teal-500" />
          <Terminal size={24} className="text-teal-500 mb-6 group-hover:scale-110 transition-transform" />
          
          <h2 className="font-display font-extrabold text-lg text-white tracking-widest uppercase mb-4">ENGINEERED TACTILITY</h2>
          <p className="font-mono text-xs text-zinc-400 tracking-wider leading-relaxed uppercase">
            STAIN-X relies on volcanic washes, hand-applied distress, heavy ribbed panel overlays, and dense 520 GSM loops. We treat cotton like industrial alloy—crafting durable seams designed to leave structural scars of presence on physical spaces.
          </p>
        </div>

      </div>

      {/* Cinematic Timeline Blocks */}
      <div className="max-w-3xl mx-auto relative border-l border-zinc-900 pl-6 sm:pl-10 space-y-12 mb-16">
        
        {/* Timeline item 1 */}
        <div className="relative">
          <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4.5 h-4.5 rounded-full bg-purple-500 border-4 border-brand-black flex items-center justify-center" />
          <span className="font-mono text-[9px] text-zinc-500 tracking-widest block font-bold">2024_INIT_SYSTEM</span>
          <h3 className="font-mono text-sm font-bold text-white tracking-wider uppercase mt-1">THE FIRST CUTS</h3>
          <p className="font-mono text-xs text-zinc-400 mt-2 tracking-wider uppercase leading-relaxed">
            Ten heavy sample garments curated in total isolation. Showcased underground in an abandoned tube station in London. Left an immediate mark on experimental stylists.
          </p>
        </div>

        {/* Timeline item 2 */}
        <div className="relative">
          <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4.5 h-4.5 rounded-full bg-zinc-700 border-4 border-brand-black flex items-center justify-center" />
          <span className="font-mono text-[9px] text-zinc-500 tracking-widest block font-bold">2025_EXPANSION</span>
          <h3 className="font-mono text-sm font-bold text-white tracking-wider uppercase mt-1">KINETIC CHROME RELEASE</h3>
          <p className="font-mono text-xs text-zinc-400 mt-2 tracking-wider uppercase leading-relaxed">
            Integration of raw metals and steel alloys directly onto combat-grade footwear. The brand enters Paris and Seoul runways as an alternative statement to synthetic hype.
          </p>
        </div>

        {/* Timeline item 3 */}
        <div className="relative">
          <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4.5 h-4.5 rounded-full bg-emerald-500 border-4 border-brand-black flex items-center justify-center animate-pulse" />
          <span className="font-mono text-[9px] text-zinc-500 tracking-widest block font-bold">2026_PERSISTENCE (ACTIVE)</span>
          <h3 className="font-mono text-sm font-bold text-white tracking-wider uppercase mt-1">DROP_001_KINETIC</h3>
          <p className="font-mono text-xs text-zinc-400 mt-2 tracking-wider uppercase leading-relaxed">
            Unveiling highly tactical modular cargos, active fiber balaclavas, and luxury heavy fleece Hoodies to the open market, persistent with high-converting security grids.
          </p>
        </div>

      </div>

      {/* Trust & Certifications Panel */}
      <div className="max-w-4xl mx-auto bg-brand-dark/40 border border-zinc-950 p-6 rounded text-center font-mono">
        <h4 className="text-[10px] tracking-[0.25em] text-white font-bold mb-4">// VERIFIED SECURITY CERTIFICATE_STAIN-X</h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-zinc-500 text-[10px]">
          <div className="flex flex-col items-center p-3 border border-zinc-900/60 rounded">
            <ShieldCheck className="text-purple-400 mb-2" size={16} />
            <span className="font-bold text-zinc-400 block mb-1">SSL SECURED</span>
            <span>256-BIT ENCRYPTION</span>
          </div>
          <div className="flex flex-col items-center p-3 border border-zinc-900/60 rounded">
            <EyeOff className="text-purple-400 mb-2" size={16} />
            <span className="font-bold text-zinc-400 block mb-1">PRIVACY LOCKED</span>
            <span>ZERO DATA RESELL</span>
          </div>
          <div className="flex flex-col items-center p-3 border border-zinc-900/60 rounded">
            <Terminal className="text-purple-400 mb-2" size={16} />
            <span className="font-bold text-zinc-400 block mb-1">FAST SYSTEM</span>
            <span>OPTIMIZED PREVIEW</span>
          </div>
          <div className="flex flex-col items-center p-3 border border-zinc-900/60 rounded">
            <HelpCircle className="text-purple-400 mb-2" size={16} />
            <span className="font-bold text-zinc-400 block mb-1">COMMUNITY CORE</span>
            <span>24/7 ENCRYPTED CORRESPONDENCE</span>
          </div>
        </div>

        <button
          onClick={() => setTab("shop")}
          className="mt-8 py-3.5 px-8 bg-white hover:bg-zinc-200 text-black font-extrabold text-[10px] tracking-[0.3em] uppercase rounded transition-colors"
        >
          ENTER CATALOG ARCHIVE
        </button>
      </div>

    </div>
  );
};
