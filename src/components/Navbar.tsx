import React, { useState } from "react";
import { useSTAINX, TabType } from "../context/STAINXContext";
import { ShoppingBag, Volume2, VolumeX, Shield, Search, Menu, X } from "lucide-react";

export const Navbar: React.FC = () => {
  const { currentTab, setTab, cart, soundOn, toggleSound } = useSTAINX();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Calculate cart items total count
  const cartTotalItems = cart.reduce((total, item) => total + item.quantity, 0);

  const navLinks: { label: string; tab: TabType }[] = [
    { label: "COLLECTION", tab: "shop" },
    { label: "LOOKBOOK", tab: "lookbook" },
    { label: "OUR CODES", tab: "about" },
    { label: "SUPPORT", tab: "contact" },
  ];

  const handleLinkClick = (tab: TabType) => {
    setTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 glass-panel border-b border-zinc-900 select-none">
      {/* Dynamic Announcement Ticker Bar */}
      <div className="w-full bg-[#0a0a0b] py-1.5 px-4 overflow-hidden border-b border-zinc-950 flex items-center justify-between text-[10px] font-mono tracking-[0.2em] text-zinc-400">
        <div className="flex gap-8 items-center animate-infinite-scroll">
          <span className="flex items-center gap-1.5 text-zinc-300">
            <span className="h-1 w-1 bg-purple-500 rounded-full animate-ping" />
            STAIN-X SYSTEM_ONLINE
          </span>
          <span className="hidden sm:inline text-zinc-500">|</span>
          <span className="text-purple-400">PASSWORD ALERTS: JOIN VIP EARLY drop FOR EXCLUSIVE EXTRAS</span>
          <span className="hidden sm:inline text-zinc-500">|</span>
          <span>FREE DELIVERY ON SELECTIONS OVER $150</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-zinc-600 font-bold hidden md:inline">SECURITY:</span>
          <div className="flex items-center gap-1.5 text-emerald-400 font-semibold bg-emerald-900/10 px-2 py-0.5 rounded border border-emerald-950">
            <Shield size={9} />
            SSL_ENCRYPTED
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        
        {/* Mobile menu trigger */}
        <button 
          id="mobile-nav-toggle"
          onClick={() => {
            setMobileMenuOpen(!mobileMenuOpen);
          }}
          className="md:hidden text-zinc-400 hover:text-white transition-colors p-2"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Brand visual identity (Minimal but aggressive branding) */}
        <div 
          onClick={() => handleLinkClick("home")}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="relative flex items-center justify-center p-1.5">
            {/* Visual Logo emblem using stylized bracket details */}
            <span className="absolute -left-1 text-zinc-600 font-mono tracking-tighter transition-transform group-hover:-translate-x-1">[</span>
            <span className="font-display font-extrabold text-[#f3f4f6] text-xl tracking-[0.35em] pl-1.5 leading-none transition-colors group-hover:text-purple-400">STAIN-X</span>
            <span className="absolute -right-1 text-zinc-600 font-mono tracking-tighter transition-transform group-hover:translate-x-1">]</span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 font-mono text-[11px] tracking-[0.3em]" id="desktop-menu">
          {navLinks.map((link) => {
            const isActive = currentTab === link.tab;
            return (
              <button
                key={link.tab}
                onClick={() => handleLinkClick(link.tab)}
                className={`relative py-2 font-medium cursor-pointer transition-colors duration-300 hover:text-white ${isActive ? "text-white" : "text-zinc-500"}`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-purple-500 rounded text-shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* System Operations Controls */}
        <div className="flex items-center gap-2 sm:gap-4" id="nav-system-ops">
          
          {/* Audio Engine drone toggle controller */}
          <button
            onClick={toggleSound}
            title={soundOn ? "Mute Ambient Drone" : "Unmute Futuristic Ambient Drone"}
            className={`p-2 rounded transition-all duration-300 flex items-center gap-1.5 border ${soundOn ? "border-purple-900 bg-purple-950/20 text-purple-400 text-glow-purple" : "border-zinc-900 hover:border-zinc-800 text-zinc-500 hover:text-zinc-300"}`}
          >
            {soundOn ? (
              <>
                <Volume2 size={15} />
                <span className="font-mono text-[9px] tracking-widest hidden sm:inline text-glow-purple">LIVE OSC</span>
              </>
            ) : (
              <>
                <VolumeX size={15} />
                <span className="font-mono text-[9px] tracking-widest hidden sm:inline">MUTED</span>
              </>
            )}
          </button>

          {/* Exclusive Early Account Hub access */}
          <button
            onClick={() => handleLinkClick("account")}
            className={`p-2 rounded transition-all font-mono text-[10px] tracking-wider border ${currentTab === "account" ? "border-purple-500 bg-purple-950/10 text-purple-400" : "border-zinc-900 text-zinc-400 hover:text-white hover:border-zinc-800"}`}
          >
            VIP_PORTAL
          </button>

          {/* Basket Trigger button */}
          <button
            onClick={() => handleLinkClick("checkout")}
            className={`relative p-2.5 rounded border flex items-center gap-2 transition-all duration-300 cursor-pointer ${cartTotalItems > 0 ? "border-purple-500 bg-purple-950/10 text-purple-300" : "border-zinc-900 hover:border-zinc-800 text-zinc-400 hover:text-white"}`}
          >
            <ShoppingBag size={15} />
            <span className="font-mono text-[10px] tracking-widest hidden sm:inline">BAG</span>
            {cartTotalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 h-4.5 min-w-4.5 rounded-full bg-purple-600 text-[9px] text-white font-mono font-bold flex items-center justify-center px-1 border border-brand-black box-glow-purple">
                {cartTotalItems}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Slider Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#050505] border-b border-zinc-900 py-6 px-4 animate-fade-in flex flex-col gap-4 font-mono text-xs tracking-[0.2em] select-none z-40">
          {navLinks.map((link) => (
            <button
              key={link.tab}
              onClick={() => handleLinkClick(link.tab)}
              className={`py-3 text-left border-b border-zinc-950 transition-colors w-full cursor-pointer ${currentTab === link.tab ? "text-purple-400 pl-2 font-bold" : "text-zinc-400 hover:text-white"}`}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleLinkClick("checkout")}
            className="py-3 text-left border-b border-zinc-950 text-zinc-400 hover:text-white flex justify-between cursor-pointer"
          >
            <span>ACTIVATED BAG ({cartTotalItems})</span>
            {cartTotalItems > 0 && <span className="text-purple-400 font-bold">${cart.reduce((sub, it) => sub + (it.product.price * it.quantity), 0)}</span>}
          </button>
          <div className="pt-2 text-[9px] text-zinc-600 leading-relaxed text-center">
            STAIN-X SYSTEM v2.06 // LEAVE A MARK
          </div>
        </div>
      )}
    </header>
  );
};
