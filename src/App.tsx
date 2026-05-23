import React, { useState, useEffect } from "react";
import { STAINXProvider, useSTAINX } from "./context/STAINXContext";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { ShopView } from "./components/ShopView";
import { LookbookView } from "./components/LookbookView";
import { AboutView } from "./components/AboutView";
import { ContactView } from "./components/ContactView";
import { AccountView } from "./components/AccountView";
import { CheckoutView } from "./components/CheckoutView";
import { ProductDetailModal } from "./components/ProductDetailModal";
import { ApparelRenderer } from "./components/ApparelRenderer";
import { PRODUCTS } from "./data";
import { STX_AUDIO } from "./utils/audio";
import { Flame, Mail, ShieldAlert, Sparkles, X, ChevronRight, Speaker, Zap, Award } from "lucide-react";

function STAINXAppContent() {
  const { 
    currentTab, 
    setTab, 
    isEarlyVIP, 
    claimVIPEarlyAccess, 
    vipDropCode,
    countdownSeconds
  } = useSTAINX();

  // Loading intro animations state
  const [loading, setLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);

  // Email Capture Popup state after 4.5 seconds
  const [showPopup, setShowPopup] = useState(false);
  const [popupEmail, setPopupEmail] = useState("");
  const [popupClaimedCode, setPopupClaimedCode] = useState("");

  // Simulated boot sequence timer
  useEffect(() => {
    const progressTimer = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressTimer);
          setTimeout(() => {
            setLoading(false);
            // Trigger popup timer after load completes
            setTimeout(() => {
              if (!localStorage.getItem("stx_vip")) {
                setShowPopup(true);
              }
            }, 5500);
          }, 350);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15 + 8);
      });
    }, 120);

    return () => clearInterval(progressTimer);
  }, []);

  const handlePopupClaim = (e: React.FormEvent) => {
    e.preventDefault();
    if (!popupEmail.trim() || !popupEmail.includes("@")) return;
    const key = claimVIPEarlyAccess(popupEmail);
    setPopupClaimedCode(key);
  };

  // Helper format countdown
  const formatSecs = (seconds: number) => {
    const h = Math.floor(seconds / 3600).toString().padStart(2, "0");
    const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

  // 1. Loading screen Intro Animation
  if (loading) {
    return (
      <div className="fixed inset-0 z-[100] bg-brand-black flex flex-col items-center justify-center select-none font-sans px-6 text-center">
        {/* Cinematic noise overlays */}
        <div className="absolute inset-0 noise-overlay opacity-10 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[40vh] bg-purple-950/20 blur-[130px] rounded-full" />

        <div className="space-y-6 max-w-sm z-10">
          {/* Logo element with brackets */}
          <div className="font-display font-black text-3xl sm:text-4xl tracking-[0.45em] text-white leading-none uppercase animate-pulse">
            [ STAIN-X ]
          </div>
          
          <div className="space-y-2">
            <div className="font-mono text-[9px] text-purple-400 tracking-[0.3em] uppercase block">
              // INITIATING QUANTUM WEAVE_CORES...
            </div>
            
            <div className="w-full bg-zinc-950 h-[2px] border border-zinc-900 overflow-hidden relative rounded-full">
              <div 
                className="bg-white h-full transition-all duration-150 text-glow-silver"
                style={{ width: `${Math.min(loadingProgress, 100)}%` }}
              />
            </div>
            
            <div className="flex justify-between items-center font-mono text-[8px] text-zinc-500 tracking-widest uppercase pt-1">
              <span>SHIELD_STATE: SECURE</span>
              <span>{Math.min(loadingProgress, 100)}%</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Related Featured selection for Home Column C
  const featuredProduct1 = PRODUCTS[1]; // Acid wash Rebel tee
  const featuredProduct2 = PRODUCTS[4]; // Matrix boots

  return (
    <div className="relative min-h-screen bg-brand-black text-[#e2e2e2] overflow-x-hidden font-sans">
      
      {/* 2. Cyber Noise simulation & Accent Frame overlays */}
      <div className="absolute inset-0 noise-overlay pointer-events-none opacity-[0.05] mix-blend-overlay z-40" />
      
      {/* Frame boundary tags */}
      <div className="fixed top-2.5 left-2.5 w-3 h-3 border-t border-l border-white/20 z-50 pointer-events-none"></div>
      <div className="fixed top-2.5 right-2.5 w-3 h-3 border-t border-r border-white/20 z-50 pointer-events-none"></div>
      <div className="fixed bottom-2.5 left-2.5 w-3 h-3 border-b border-l border-white/20 z-50 pointer-events-none"></div>
      <div className="fixed bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-white/20 z-50 pointer-events-none"></div>

      {/* 3. Fixed Vertical Social anchors */}
      <div className="hidden xl:flex fixed left-5 top-1/2 -translate-y-1/2 flex-col gap-6 items-center text-[9px] tracking-[0.3em] text-zinc-600 z-30 select-none font-mono">
        <a href="#instagram" onClick={() => STX_AUDIO.playTacticalClick()} className="hover:text-purple-400 rotate-90 py-4 transition-colors">INSTAGRAM</a>
        <span className="w-1.5 h-1.5 bg-zinc-850 rounded-full" />
        <a href="#tiktok" onClick={() => STX_AUDIO.playTacticalClick()} className="hover:text-purple-400 rotate-90 py-4 transition-colors">TIKTOK</a>
        <span className="w-1.5 h-1.5 bg-zinc-850 rounded-full" />
        <a href="#twitter" onClick={() => STX_AUDIO.playTacticalClick()} className="hover:text-purple-400 rotate-90 py-4 transition-colors">TWITTER</a>
      </div>

      {/* Persistent top-tier Navigation bar */}
      <Navbar />

      {/* Dynamic Main Body Content Router */}
      <main className="relative z-10">
        {currentTab === "home" ? (
          /* HOME PAGE (EXCLUSIVE BRUTALIST STREET STORYTELLING HERO) */
          <>
            <div className="min-h-screen flex flex-col xl:flex-row relative">
              
              {/* Home Left Section (1/3 Width): Large rebel headings */}
              <div className="w-full xl:w-1/3 border-r border-white/10 flex flex-col justify-center px-6 sm:px-12 py-24 xl:py-12 bg-[#050505]">
                <div className="space-y-4 mb-8">
                  <span className="inline-block py-1 px-2.5 bg-zinc-900 border border-zinc-950 text-[8.5px] font-mono tracking-[0.4em] text-zinc-500 uppercase">
                    SYS_DROP_001 // PHASE_ONE
                  </span>
                  
                  <h2 className="font-display font-black text-6xl sm:text-7xl leading-[0.85] uppercase tracking-tighter select-none">
                    LEAVE<br />
                    <span className="text-transparent" style={{ WebkitTextStroke: "1px #ffffff" }}>
                      A MARK
                    </span>
                  </h2>
                </div>

                <p className="text-[11.5px] tracking-widest text-[#a1a1aa] font-mono leading-relaxed uppercase mb-8 max-w-sm">
                  UNDERGROUND LUXURY URBAN GEAR METICULOUSLY STAMPED FOR DESTRUCTIVE SEAM INDIVIDUALITY AND TACTILE SHADOW CORES.
                </p>

                <div className="flex flex-col gap-3 font-mono">
                  <button
                    onClick={() => setTab("shop")}
                    className="w-full py-4 bg-white text-black text-[11px] font-bold uppercase tracking-[0.25em] transition-all hover:bg-purple-600 hover:text-white rounded-sm cursor-pointer shadow-lg hover:shadow-purple-950/20"
                  >
                    EXPLORE COLLECTION DROP
                  </button>
                  <button
                    onClick={() => setTab("lookbook")}
                    className="w-full py-4 border border-zinc-800 text-zinc-300 hover:border-zinc-500 hover:text-white hover:bg-zinc-950/50 text-[11px] font-bold uppercase tracking-[0.25em] transition-all rounded-sm cursor-pointer"
                  >
                    READ BRAND CODES
                  </button>
                </div>
              </div>

              {/* Home Center Section: Big cinematic vector apparel showcase */}
              <div className="flex-1 min-h-[500px] xl:min-h-0 relative flex items-center justify-center p-6 bg-brand-black overflow-hidden group">
                {/* Background radar concentric visual circles */}
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-center opacity-10 pointer-events-none">
                  <div className="w-[450px] h-[450px] border border-white/20 rounded-full flex items-center justify-center">
                    <div className="w-80 h-80 border border-white/15 rounded-full flex items-center justify-center">
                      <div className="w-56 h-56 border border-white/5 rounded-full"></div>
                    </div>
                  </div>
                </div>

                {/* Cyber banner specs floating */}
                <div className="absolute top-8 right-8 p-5 bg-black/60 backdrop-blur-md border border-white/10 z-25 font-mono select-none rounded w-52">
                  <div className="text-[9px] uppercase tracking-widest text-zinc-500 mb-2.5 font-bold flex items-center gap-1.5">
                    <span className="h-1 w-1 bg-red-500 rounded-full animate-pulse" />
                    <span>NEXT SHIELD DROP:</span>
                  </div>
                  <div className="text-xl font-bold font-mono tracking-widest text-white animate-pulse">
                    {formatSecs(countdownSeconds)}
                  </div>
                  <div className="text-[7.5px] text-zinc-600 tracking-wider uppercase mt-1">
                    ALL SELECTIONS QUANTITY SECURED
                  </div>
                </div>

                <div className="w-full max-w-md">
                  <ApparelRenderer product={PRODUCTS[0]} isHovered={true} className="h-[480px] w-full border-none bg-transparent" />
                </div>
              </div>

              {/* Home Right Section: Featured curated vertical bar */}
              <div className="w-full xl:w-[320px] bg-[#070708] border-l border-white/10 flex flex-col justify-between py-6 px-6 relative">
                
                <div className="space-y-6">
                  <div className="flex items-center gap-2 pb-3.5 border-b border-zinc-900 justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-400 font-bold">
                      // HOT SPEC_RELEASES
                    </span>
                    <span className="text-[8px] bg-red-950/20 text-red-400 px-1.5 py-0.5 border border-red-900 rounded font-bold uppercase font-mono">
                      HOT
                    </span>
                  </div>

                  <div className="space-y-4">
                    {/* Item 1 */}
                    <div 
                      onClick={() => setTab("shop")}
                      className="p-3 bg-brand-black border border-zinc-950 hover:border-zinc-800 rounded transition-colors flex gap-3.5 cursor-pointer"
                    >
                      <div className="w-14 h-16 bg-[#0c0c0d] border border-zinc-900 flex-shrink-0 flex items-center justify-center rounded">
                        <span className="text-[9px] font-mono text-zinc-650 tracking-tighter">[TEE]</span>
                      </div>
                      <div className="font-mono text-left">
                        <h4 className="text-[10px] font-bold uppercase tracking-wider text-white truncate max-w-[150px]">{featuredProduct1.name}</h4>
                        <span className="text-[8.5px] text-zinc-500 uppercase italic">{featuredProduct1.colorName}</span>
                        <p className="text-xs font-bold text-purple-400 mt-2">${featuredProduct1.price}</p>
                      </div>
                    </div>

                    {/* Item 2 */}
                    <div 
                      onClick={() => setTab("shop")}
                      className="p-3 bg-brand-black border border-zinc-950 hover:border-zinc-800 rounded transition-colors flex gap-3.5 cursor-pointer"
                    >
                      <div className="w-14 h-16 bg-[#0c0c0d] border border-zinc-900 flex-shrink-0 flex items-center justify-center rounded">
                        <span className="text-[9px] font-mono text-zinc-650 tracking-tighter">[BOOT]</span>
                      </div>
                      <div className="font-mono text-left">
                        <h4 className="text-[10px] font-bold uppercase tracking-wider text-white truncate max-w-[150px]">{featuredProduct2.name}</h4>
                        <span className="text-[8.5px] text-zinc-500 uppercase italic">{featuredProduct2.colorName}</span>
                        <p className="text-xs font-bold text-purple-400 mt-2">${featuredProduct2.price}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mini Newsletter signup bottom sidebar */}
                <div className="mt-8 pt-5 border-t border-zinc-900 select-none">
                  <span className="text-[8.5px] font-mono tracking-widest text-[#888] uppercase block mb-2.5 font-bold">
                    // SUB_SECURE SYSTEM UPDATE
                  </span>
                  
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => setTab("account")}
                      className="w-full py-2 bg-gradient-to-r from-purple-950/20 via-purple-600/10 to-transparent border border-purple-950 text-purple-400 hover:text-white transition-colors text-[9px] font-mono tracking-widest uppercase rounded-sm cursor-pointer font-bold flex items-center justify-center gap-1"
                    >
                      <Award size={10} className="animate-spin" />
                      <span>UNLOCK LOYALTY SPEC</span>
                    </button>
                  </div>
                </div>

              </div>
            </div>

            {/* Down Scrolling core layout (Featured, reviews compilation) */}
            <div id="featured-selection" className="relative z-10">
              <HeroSection />
              
              {/* Dynamic products catalogs section */}
              <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-zinc-950">
                <div className="text-center mb-12">
                  <span className="text-[10px] font-mono tracking-[0.3em] text-purple-400 font-bold block mb-2 uppercase">// SELECTIONS SPEC FOR CONCRETE RUNS</span>
                  <h3 className="font-display font-black text-2xl sm:text-3xl tracking-widest uppercase">THE CORE SELECTIONS</h3>
                </div>
                <ShopView />
              </div>

              {/* Lifestyle streetwear banner section (Strong visual storytelling) */}
              <div className="relative h-[300px] border-y border-zinc-950 flex items-center justify-center overflow-hidden bg-[#0d0d0e]">
                <div className="absolute inset-0 bg-grid-white/[0.012] bg-[size:10px_10px]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-950/20 rounded-full blur-[100px] pointer-events-none" />
                
                <div className="z-10 text-center max-w-xl px-4 font-mono">
                  <div className="text-purple-400 font-bold text-[10px] tracking-widest uppercase mb-1.5">// STX DESIGN SYSTEM</div>
                  <h4 className="font-display font-black text-3xl tracking-wider text-white uppercase italic leading-none">NO MASS replicas.</h4>
                  <p className="text-[10px] text-zinc-500 tracking-widest uppercase mt-3 leading-relaxed">
                    EVERY EMBROIDERED EMBLEM AND METALLIC COV-SILVER SEAM HAS SURVIVED STRICT THERMOGRAPHIC METRIC SCRUTINY. STAIN-X STANDARDS REBEL GHOST SHIELD.
                  </p>
                </div>
              </div>
            </div>
          </>
        ) : currentTab === "shop" ? (
          <ShopView />
        ) : currentTab === "lookbook" ? (
          <LookbookView />
        ) : currentTab === "about" ? (
          <AboutView />
        ) : currentTab === "contact" ? (
          <ContactView />
        ) : currentTab === "account" ? (
          <AccountView />
        ) : currentTab === "checkout" ? (
          <CheckoutView />
        ) : null}
      </main>

      {/* Persistence Floating Product detail popup */}
      <ProductDetailModal />

      {/* Timed conversion Newsletter VIP claim Overlay */}
      {showPopup && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in select-none">
          <div className="bg-[#070708] border border-zinc-900 max-w-md w-full p-6 sm:p-8 rounded relative text-center">
            
            <button
              onClick={() => {
                STX_AUDIO.playTacticalClick();
                setShowPopup(false);
              }}
              className="absolute top-4 right-4 p-1 rounded-full bg-brand-black border border-zinc-900 text-zinc-500 hover:text-white transition-colors cursor-pointer"
            >
              <X size={13} />
            </button>

            <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-purple-600 px-3 py-0.5 mt-0.5 text-[8.5px] font-mono tracking-widest text-white font-black uppercase rounded shadow-lg animate-pulse">
              VIP DROPS EXCLUSIVE
            </div>

            <span className="text-[11px] font-display font-extrabold text-purple-400 uppercase tracking-widest block mt-4 mb-2">
              UNLOCK INDISTINGUISHABLE REBEL REWARDS
            </span>

            <h3 className="font-display font-black text-2xl tracking-widest text-white uppercase leading-none mb-1.5">
              SECURE 20% OFF SPECS
            </h3>
            
            <p className="font-mono text-[9.5px] tracking-widest text-zinc-550 max-w-xs mx-auto mb-6 uppercase leading-relaxed">
              REGISTER WITH METRIC COALS TO AUTOMATICALLY RECEIVE VIP PASSWORD ENY KEYS TO USE DURING ACTIVE DROPS CHECKS.
            </p>

            {popupClaimedCode ? (
              <div className="space-y-4 animate-fade-in">
                <div className="p-3 bg-purple-950/20 border border-purple-900 text-purple-400 font-mono text-[10px] tracking-widest uppercase font-bold rounded">
                  ✓ GRANTED ACTIVE CODE: <span className="text-white select-all">{popupClaimedCode}</span>
                </div>
                <button
                  onClick={() => setShowPopup(false)}
                  className="w-full py-2.5 bg-white text-black font-semibold font-mono text-[10px] tracking-widest uppercase transition-colors rounded-sm cursor-pointer hover:bg-zinc-200"
                >
                  DISMISS SECURE KEY [X]
                </button>
              </div>
            ) : (
              <form onSubmit={handlePopupClaim} className="space-y-3.5">
                <input
                  type="email"
                  required
                  placeholder="ENTER SECURED EMAIL ADDRESS..."
                  value={popupEmail}
                  onChange={(e) => setPopupEmail(e.target.value)}
                  className="w-full bg-[#050505] border border-zinc-900 px-4 py-2.5 text-xs font-mono text-white tracking-widest text-center outline-none focus:border-purple-600 rounded-sm uppercase placeholder:text-zinc-700"
                />
                <button
                  type="submit"
                  className="w-full py-3 bg-white text-black font-semibold hover:bg-purple-650 hover:text-white transition-colors duration-300 font-mono text-[10px] tracking-[0.2em] uppercase rounded-sm cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span>CLAIM EARLY SPEC CODE</span>
                  <ChevronRight size={12} />
                </button>
              </form>
            )}

            <div className="mt-4 flex items-center justify-center gap-1 text-[8px] font-mono text-zinc-600">
              <ShieldAlert size={10} className="text-purple-500 animate-pulse" />
              <span>LOCK SYSTEM SECURITY STATUS: SSL_APPROVED</span>
            </div>

          </div>
        </div>
      )}

      {/* 4. Bottom Scrolling dynamic marquee footer (Professional Polish Theme element) */}
      <footer className="relative z-10 h-10 bg-white text-black flex items-center overflow-hidden font-display select-none">
        <div className="flex whitespace-nowrap text-[9.5px] font-black uppercase tracking-[0.35em] w-full items-center justify-around animate-infinite-scroll">
          <span>LEAVE A MARK • LEAVE A MARK • LEAVE A MARK • LEAVE A MARK • LEAVE A MARK • LEAVE A MARK • LEAVE A MARK • LEAVE A MARK • LEAVE A MARK • LEAVE A MARK • LEAVE A MARK • LEAVE A MARK • LEAVE A MARK • LEAVE A MARK • LEAVE A MARK • LEAVE A MARK • LEAVE A MARK • LEAVE A MARK • LEAVE A MARK • LEAVE A MARK • LEAVE A MARK</span>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <STAINXProvider>
      <STAINXAppContent />
    </STAINXProvider>
  );
}
