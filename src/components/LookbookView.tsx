import React, { useState } from "react";
import { useSTAINX } from "../context/STAINXContext";
import { LOOKBOOK_ENTRIES, PRODUCTS } from "../data";
import { ApparelRenderer } from "./ApparelRenderer";
import { Quote, ArrowRight, Camera, Scissors, Compass } from "lucide-react";

export const LookbookView: React.FC = () => {
  const { setTab, addToCart, setQuickViewProduct } = useSTAINX();
  const [activeLookIndex, setActiveLookIndex] = useState(0);

  const activeLook = LOOKBOOK_ENTRIES[activeLookIndex];

  // Helper to fetch the corresponding Product object for direct purchasing trigger
  const lookProduct = PRODUCTS.find((p) => p.svgGraphicType === activeLook.svgApparelRef);

  return (
    <div className="min-h-screen bg-brand-black pt-[104px] pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden select-none">
      
      {/* Background aesthetics */}
      <div className="absolute top-[20%] right-10 w-[600px] h-[600px] bg-purple-950/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-10 w-96 h-96 bg-zinc-900/30 rounded-full blur-[160px] pointer-events-none" />

      {/* Cyber Grid Lines Overlay with distress marks */}
      <div className="absolute inset-0 bg-grid-white/[0.015] bg-[size:30px_30px] pointer-events-none mix-blend-overlay" />

      {/* Frame corners matching design instructions */}
      <div className="absolute top-28 left-6 w-3 h-3 border-t border-l border-white/20"></div>
      <div className="absolute top-28 right-6 w-3 h-3 border-t border-r border-white/20"></div>

      <div className="max-w-7xl mx-auto">
        
        {/* Editorial Title Banner */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-zinc-900 pb-8 mb-10">
          <div>
            <div className="text-[10px] font-mono tracking-[0.25em] text-purple-400 font-bold mb-1.5 uppercase">// EDITORIAL LOGUE // SERIES VOL.X</div>
            <h1 className="font-display font-black text-3xl sm:text-4xl tracking-widest text-white uppercase">STREETWEAR DIARIES</h1>
            <p className="font-mono text-[9px] text-zinc-500 tracking-[0.16em] mt-1 uppercase">Brutalist scenery and chemical wash designs on raw human figures.</p>
          </div>

          {/* Selector Navigation for LOOKS */}
          <div className="flex gap-2.5 mt-4 md:mt-0 font-mono">
            {LOOKBOOK_ENTRIES.map((look, idx) => (
              <button
                key={look.id}
                onClick={() => setActiveLookIndex(idx)}
                className={`py-1.5 px-4 rounded text-[9px] font-bold tracking-widest border transition-all cursor-pointer ${
                  activeLookIndex === idx 
                    ? "bg-white text-black border-white shadow-lg" 
                    : "bg-[#0a0a0b] text-zinc-500 border-zinc-900/50 hover:text-white"
                }`}
              >
                SCENE {idx + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Magazine-Inspired Dual Hero layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch bg-brand-dark/20 p-4 sm:p-8 border border-zinc-900 rounded-sm">
          
          {/* Column A: Editorial Metadata, Scene Description & Philosophy Quote */}
          <div className="lg:col-span-5 flex flex-col justify-between py-4">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 bg-purple-500 rounded-full animate-ping" />
                <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-400 font-semibold">{activeLook.releaseTag}</span>
              </div>

              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-white leading-tight uppercase">
                {activeLook.title}
              </h2>
              
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-500 tracking-wider uppercase bg-brand-black w-fit px-3 py-1 rounded border border-zinc-950">
                <Camera size={11} className="text-purple-400" />
                <span>LOC: {activeLook.locationState}</span>
              </div>

              <p className="font-sans font-light text-zinc-400 text-sm leading-relaxed uppercase border-l-2 border-zinc-800 pl-4 py-1 italic">
                \"{activeLook.quote}\"
              </p>
            </div>

            {/* Direct Instant Commerce integration Box (Drive Impulse Conversions) */}
            {lookProduct ? (
              <div className="mt-10 p-5 bg-brand-black border border-zinc-900 rounded relative group">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-purple-600 rounded-l" />
                
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <span className="text-[8px] font-mono text-zinc-500 tracking-[0.2em] uppercase block">// ACTIVE LOOK APPAREL</span>
                    <span className="text-xs font-mono font-bold tracking-wider text-white uppercase">{lookProduct.name}</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-purple-400 text-glow-purple">${lookProduct.price}</span>
                </div>

                <p className="text-[10px] font-mono text-zinc-650 leading-relaxed uppercase mb-4">
                  COMPRISING HEAVYWEIGHT {lookProduct.gsm} GSM LUXURY STAINING SEAMS. AVAILABLE UNTIL ARCHIVE EXHAUSTION.
                </p>

                <div className="flex gap-2">
                  <button
                    onClick={() => setQuickViewProduct(lookProduct)}
                    className="flex-1 py-1.5 px-3 border border-zinc-800 hover:border-zinc-500 hover:bg-zinc-900 transition-all font-mono text-[9px] tracking-widest text-[#d4d4d8] uppercase rounded-sm cursor-pointer"
                  >
                    SPEC SPEET
                  </button>
                  <button
                    onClick={() => {
                      addToCart(lookProduct, "M", 1);
                    }}
                    className="flex-1 py-1.5 px-3 bg-white hover:bg-purple-600 hover:text-white text-black transition-colors font-mono text-[9px] font-bold tracking-widest uppercase rounded-sm cursor-pointer"
                  >
                    ADD LOOK BAG
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-8 text-zinc-650 font-mono text-[10px]">// SCENE SPEC ARCHIVES TEMPORARILY CLAMPED</div>
            )}
          </div>

          {/* Column B: Large Interactive Visual Vector Mockup Frame */}
          <div className="lg:col-span-7 relative flex items-center justify-center min-h-[420px] bg-brand-black/40 border border-zinc-950 rounded overflow-hidden">
            {/* Ambient vignette background glow */}
            <div className="absolute inset-0 bg-radial-vignette pointer-events-none opacity-40" />
            
            {lookProduct ? (
              <div className="w-full max-w-[450px]">
                <ApparelRenderer product={lookProduct} isHovered={true} className="h-96 w-full border-0 bg-transparent" />
              </div>
            ) : (
              <div className="text-zinc-500 font-mono text-xs uppercase">// VISUAL SHARPENING SEQUENCE ACTIVE</div>
            )}

            {/* Frame watermarks */}
            <div className="absolute bottom-4 left-4 font-mono text-[8px] text-zinc-650 tracking-[0.2em] uppercase">
              // DESIGN LOGS // {activeLook.subtitle}
            </div>
            <div className="absolute bottom-4 right-4 font-mono text-[8.5px] text-purple-500 tracking-[0.2em] uppercase font-bold animate-pulse">
              * RAW CHROME LAYER
            </div>
          </div>

        </div>

        {/* Brand visual aesthetic grids mimicking modern magazines (Represent / Corteiz feel) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8">
          <div className="p-4 bg-brand-dark/10 border border-zinc-950 rounded hover:border-zinc-900/60 transition-colors flex items-center gap-3">
            <Compass size={16} className="text-zinc-600" />
            <div>
              <div className="text-[9px] font-mono tracking-wider text-zinc-500 uppercase">QUALITY ASSURANCE</div>
              <div className="text-[10px] font-mono text-zinc-300 font-semibold uppercase">TRIPLE STAPLED JOINTS</div>
            </div>
          </div>
          <div className="p-4 bg-brand-dark/10 border border-zinc-950 rounded hover:border-zinc-900/60 transition-colors flex items-center gap-3">
            <Scissors size={16} className="text-zinc-600" />
            <div>
              <div className="text-[9px] font-mono tracking-wider text-zinc-500 uppercase">HEAVYWEIGHT PROMISE</div>
              <div className="text-[10px] font-mono text-zinc-300 font-semibold uppercase">CROPPED BOX SILHOUETTE</div>
            </div>
          </div>
          <div className="p-4 bg-brand-dark/10 border border-zinc-950 rounded hover:border-zinc-900/60 transition-colors flex items-center gap-3">
            <div className="text-[10px] font-display font-black text-zinc-600 select-none">GSM</div>
            <div>
              <div className="text-[9px] font-mono tracking-wider text-zinc-500 uppercase">FASHION METRIC WEIGHT</div>
              <div className="text-[10px] font-mono text-zinc-300 font-semibold uppercase">AVG 450+ DENSITY SPECS</div>
            </div>
          </div>
          <div className="p-4 bg-purple-950/5 border border-purple-950/25 rounded hover:border-purple-900/35 transition-colors flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-ping" />
            <div>
              <div className="text-[9px] font-mono tracking-wider text-purple-400 font-bold uppercase">NEXT DROP WINDOW</div>
              <div className="text-[10px] font-mono text-white font-bold uppercase">SECURED PASSWORD CHANNELS</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
