import React, { useState } from "react";
import { Product } from "../types";
import { useSTAINX } from "../context/STAINXContext";
import { PRODUCTS, REVIEWS } from "../data";
import { ApparelRenderer } from "./ApparelRenderer";
import { Star, ShieldAlert, Sparkles, Truck, Ruler, Heart, ArrowRight } from "lucide-react";

interface ProductQuickViewProps {
  onBack?: () => void;
}

export const ProductQuickView: React.FC<ProductQuickViewProps> = ({ onBack }) => {
  const { 
    quickViewProduct: product, 
    setQuickViewProduct, 
    addToCart, 
    setTab 
  } = useSTAINX();

  const [selectedSize, setSelectedSize] = useState<"S" | "M" | "L" | "XL">("M");
  const [activeTab, setActiveTab] = useState<"specs" | "shipping" | "reviews">("specs");
  
  // Custom Zoom effect coordinate tracking
  const [zoomScale, setZoomScale] = useState(false);

  // Micro craft specifications hotspot selector on the active product structure
  const [activeSpecHotspot, setActiveSpecHotspot] = useState<string | null>(null);

  if (!product) return null;

  const handleCustomAdd = () => {
    addToCart(product, selectedSize, 1);
  };

  const handleSelectItem = (p: Product) => {
    setQuickViewProduct(p);
    setSelectedSize("M");
    setActiveSpecHotspot(null);
  };

  // Filter out the active product to show related items as automated upsells
  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  // Fictional craft coordinate specifications mapped on the Apparel Renderer structure
  const SPEC_GRAPHIC_HOTSPOTS: Record<string, { label: string; text: string; x: number; y: number }[]> = {
    hoodie: [
      { label: "520 GSM french Loop", text: "Ultra-dense double combed organic yarns for extreme structural box-shape.", x: 200, y: 150 },
      { label: "Double Nested collar", text: "Reinforced hood rim configuration without traditional drawstrings.", x: 200, y: 100 },
      { label: "Kangaroo stitch seam", text: "Bar-tack sealed edges ensuring extreme utility storage resistance.", x: 195, y: 280 }
    ],
    tee: [
      { label: "310 GSM SLUB COTTON", text: "Thick volcanic washed slub weave yielding high durability and soft skin feel.", x: 200, y: 180 },
      { label: "1.5 INCH COLLAR RIB", text: "Luxury heavy neck frame holding tight contours through multiple enzyme wash cycles.", x: 200, y: 92 },
      { label: "LASER HEM SEALED", text: "Clean seamless flat cuffs representing standard dystopian future aesthetics.", x: 70, y: 160 }
    ],
    cargo: [
      { label: "STEEL QUICK-RELEASE COB", text: "Clicky safety buckle system providing rapid physical adjustments.", x: 200, y: 78 },
      { label: "BALLISTIC NYLON CORE", text: "High durability water-repelling fibers shielding you from environmental dampness.", x: 115, y: 180 },
      { label: "ZIP-TO-FLARE CALF", text: "Hidden alloy zippers allowing customization of standard leg volume flare.", x: 145, y: 320 }
    ],
    balaclava: [
      { label: "THERMAL EMROID MATRIX", text: "Direct silver threaded reflective print catching underground light waves.", x: 200, y: 116 },
      { label: "ANTI-FOG COMPARTMENT", text: "Special mesh panel structures over the nose section to prevent heat accumulation.", x: 200, y: 165 },
      { label: "MERINO ELASTANE WOOL", text: "Anatomically adaptive structural knit supporting extreme temperature balances.", x: 180, y: 220 }
    ],
    boots: [
      { label: "STAINLESS CAP TOES", text: "Machine-polished stainless defender plates providing heavy steel coverage.", x: 280, y: 295 },
      { label: "HEAVY STACKED SOLING", text: "Dual industrial Vibram-style lug teeth structures representing ultimate grip.", x: 200, y: 325 },
      { label: "GENUINE BOX LEATHER", text: "Waterbed full-grain calf leather detailed with double stitched lines.", x: 180, y: 200 }
    ]
  };

  const garmentSpecHotspots = SPEC_GRAPHIC_HOTSPOTS[product.svgGraphicType] || [];

  return (
    <div className="min-h-screen bg-brand-black pt-[104px] pb-24 px-4 sm:px-6 lg:px-8 relative select-none">
      
      {/* Corner Line Accents - Professional Polish */}
      <div className="absolute top-[104px] left-4 w-4 h-4 border-t border-l border-white/20"></div>
      <div className="absolute top-[104px] right-4 w-4 h-4 border-t border-r border-white/20"></div>

      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        
        {/* Navigation Action Breadcrumb */}
        <div className="flex items-center justify-between border-b border-zinc-900 pb-4">
          <button
            onClick={() => {
              if (onBack) onBack();
              setQuickViewProduct(null);
            }}
            className="text-zinc-500 hover:text-white font-mono text-[10px] tracking-[0.25em] uppercase cursor-pointer flex items-center gap-1.5"
          >
            <span>[ RETURN TO PREVIOUS SYSTEM BOARD ]</span>
          </button>
          
          <div className="hidden sm:flex items-center gap-2 text-[9px] font-mono text-zinc-650 tracking-widest uppercase">
            <span>DROP RELEASES NO: {product.dropName}</span>
            <span>|</span>
            <span>SKU ID: {product.sku}</span>
          </div>
        </div>

        {/* Main Product Layout Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Column A (LEFT): Imagery & Interactive Specs Hotspots */}
          <div className="lg:col-span-6 space-y-4">
            
            {/* Massive visual display viewport with integrated zoom indicator */}
            <div className="relative bg-[#0d0d0e] border border-zinc-900 rounded p-4 overflow-hidden flex items-center justify-center min-h-[380px] sm:min-h-[480px]">
              
              <div 
                className={`relative w-[280px] sm:w-[360px] h-[280px] sm:h-[360px] transition-all duration-700 cursor-zoom-in ${zoomScale ? "scale-125" : "scale-100"}`}
                onClick={() => setZoomScale(!zoomScale)}
              >
                <ApparelRenderer product={product} className="w-full h-full bg-transparent border-none" isHovered={true} />
              </div>

              {/* Glowing Spec Hotspots Markers Overlay on current Apparel Renderer */}
              {!zoomScale && garmentSpecHotspots.map((hs, index) => {
                const isSelected = activeSpecHotspot === hs.label;
                return (
                  <div 
                    key={index} 
                    className="absolute z-20"
                    style={{ left: `${hs.x / 4}%`, top: `${hs.y / 4}%` }} // Maps beautifully to renderer coordinate ranges (400x400 scaled)
                  >
                    <button
                      onClick={() => setActiveSpecHotspot(isSelected ? null : hs.label)}
                      className="relative flex items-center justify-center w-7 h-7 bg-brand-black/90 border border-purple-500 rounded-full focus:outline-none cursor-pointer transform hover:scale-115 transition-transform"
                    >
                      <span className="absolute animate-ping w-5.5 h-5.5 rounded-full bg-purple-500/30" />
                      <span className="font-mono text-[8px] text-purple-300 font-extrabold">+</span>
                    </button>

                    {/* Collapsible hotspot pop-up tags */}
                    {isSelected && (
                      <div className="absolute left-8 top-1/2 -translate-y-1/2 w-48 bg-black/95 border border-purple-900 p-2.5 rounded shadow-xl z-30 font-mono text-[8px] text-zinc-400 leading-normal uppercase select-none animate-slide-left">
                        <div className="font-bold text-white mb-0.5 tracking-wider">{hs.label}</div>
                        <div>{hs.text}</div>
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="absolute bottom-4 left-4 font-mono text-[9px] text-zinc-500 tracking-widest flex items-center gap-1.5 uppercase pointer-events-none">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-ping" />
                <span>INTERACTIVE CRAFT SPOTS ON APPAREL CARDS</span>
              </div>
            </div>

            {/* Micro instructional helper banner */}
            <div className="bg-brand-dark/45 p-3.5 border border-zinc-950 rounded text-center text-[9px] font-mono tracking-widest uppercase text-zinc-650 flex items-center justify-center gap-1.5 box-glow-silver">
              <Sparkles size={11} className="text-purple-400" />
              <span>TAP ANY '+' CIRCLE OR HOVER HOTSPOT ON THE APPAREL TO REVEAL SPEC MATERIALS DETAIL</span>
            </div>

          </div>

          {/* Column B (RIGHT): Shopping Specifications form & scarcity flags */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Scarcity / High Conversion flags */}
            <div className="flex flex-wrap gap-2">
              <span className="bg-red-950/40 text-red-400 border border-red-900/40 text-[9px] font-mono tracking-widest px-2.5 py-1 rounded font-bold uppercase backdrop-blur-md animate-pulse">
                LIMITED DROP SCARCITY STATE
              </span>
              <span className="bg-purple-950/40 text-purple-400 border border-purple-900/40 text-[9px] font-mono tracking-widest px-2.5 py-1 rounded font-bold uppercase backdrop-blur-md">
                HIGH CONVERSIONS RUNTIME: 4 ITEMS LEFT
              </span>
            </div>

            <div className="border-b border-zinc-900 pb-5">
              <h1 className="font-display font-black text-2xl sm:text-3.5xl text-white tracking-widest leading-normal uppercase">
                {product.name}
              </h1>
              
              <div className="flex items-center gap-4 mt-3">
                <span className="font-mono text-xl font-bold text-white text-glow-silver">${product.price}</span>
                {product.originalPrice && (
                  <span className="font-mono text-xs text-zinc-600 line-through">${product.originalPrice}</span>
                )}
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">// NET EXTRAS STITCHED</span>
              </div>
            </div>

            {/* Sizes Selection Frame with immediate stock notifications rules */}
            <div className="space-y-3 select-none">
              <div className="flex justify-between items-center text-[10px] font-mono tracking-wider text-zinc-500 uppercase">
                <span>CHOOSE SPECIFICATION SIZE:</span>
                <span className="text-zinc-650 flex items-center gap-1">
                  <Ruler size={10} />
                  <span>VIEW SHOREDITCH RATINGS</span>
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {(["S", "M", "L", "XL"] as const).map((size) => {
                  const stockCount = product.sizeStock[size];
                  const isSoldOut = stockCount === 0;
                  const isSelected = selectedSize === size;

                  return (
                    <button
                      key={size}
                      disabled={isSoldOut}
                      onClick={() => setSelectedSize(size)}
                      className={`py-3 text-xs font-mono font-bold tracking-wider rounded border text-center relative transition-all cursor-pointer ${
                        isSoldOut
                          ? "bg-zinc-950/40 border-zinc-950 text-zinc-700 cursor-not-allowed line-through"
                          : isSelected
                            ? "bg-white text-black border-white shadow-lg shadow-white/10"
                            : "bg-brand-black text-zinc-300 border-zinc-900 hover:text-white hover:border-zinc-800"
                      }`}
                    >
                      <span>{size}</span>
                      
                      {/* Urgency Stock count alert bubbles */}
                      {!isSoldOut && stockCount <= 3 && (
                        <span className="absolute -top-1.5 -right-1 h-3.5 min-w-3.5 rounded-full bg-red-600 border border-black text-[7px] text-white flex items-center justify-center font-bold px-0.5 animate-pulse">
                          {stockCount}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mobile-ready Add-to-bag deck trigger row and wish list options */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                onClick={handleCustomAdd}
                className="w-full sm:w-3/4 bg-white hover:bg-purple-600 hover:text-white text-black py-4 px-6 font-extrabold text-[10px] tracking-[0.3em] uppercase rounded transition-all transform flex items-center justify-center gap-2 cursor-pointer box-glow-purple shadow-lg"
              >
                <span>ADD CHRM_BASE TO ACCUMULATED BAG</span>
              </button>

              <button
                className="w-full sm:w-1/4 bg-[#09090a] hover:bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-900 hover:border-zinc-800 py-4 px-4.5 rounded transition-colors flex items-center justify-center gap-2 cursor-pointer font-mono text-[9px] tracking-widest uppercase"
              >
                <Heart size={12} className="text-zinc-500 hover:text-red-500" />
                <span>SAVE</span>
              </button>
            </div>

            {/* Custom Technical specification detail navigation Tabs */}
            <div className="bg-[#09090a] border border-zinc-900 rounded p-4.5 font-mono text-xs select-none">
              
              <div className="flex gap-4 border-b border-zinc-950 pb-3 mb-4.5 text-[9px] tracking-widest uppercase">
                {(["specs", "shipping", "reviews"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-1 px-1 relative transition-colors cursor-pointer font-bold ${activeTab === tab ? "text-white" : "text-zinc-500 hover:text-zinc-300"}`}
                  >
                    {tab === "specs" && "01 // SPECS DETAIL"}
                    {tab === "shipping" && "02 // DHL LOGISTICS"}
                    {tab === "reviews" && `03 // REVIEWS (${REVIEWS.length})`}
                    {activeTab === tab && (
                      <span className="absolute bottom-0 left-0 w-full h-[1px] bg-purple-500" />
                    )}
                  </button>
                ))}
              </div>

              {/* Tab Content Specs */}
              {activeTab === "specs" && (
                <div className="space-y-4 text-[10px] tracking-wider uppercase text-zinc-450">
                  <p className="leading-relaxed text-zinc-400">{product.description}</p>
                  <div className="space-y-1 text-zinc-500 border-t border-zinc-950 pt-3">
                    <div>GSM CORE MATRIX: <span className="text-white font-bold">{product.gsm} UNITS</span></div>
                    <div>FABRIC SYSTEM: <span className="text-white font-bold">{product.fabricInfo}</span></div>
                  </div>
                  <ul className="list-disc leading-relaxed pl-4 space-y-1.5 text-zinc-500 pt-1">
                    {product.features.map((feat, idx) => (
                      <li key={idx}>{feat}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tab Content Shipping */}
              {activeTab === "shipping" && (
                <div className="space-y-3.5 text-[10px] tracking-wider uppercase text-zinc-400">
                  <div className="flex items-start gap-3 p-3 bg-brand-black rounded border border-zinc-950">
                    <Truck size={14} className="text-purple-400 mt-0.5" />
                    <div>
                      <div className="font-bold text-white">WORLD DISPATCH GUARANTEE</div>
                      <div className="text-zinc-550 leading-relaxed text-[9px] mt-1">We ship from our London and Seoul centers via encrypted customs telemetry routes. Arrival times average 3 days.</div>
                    </div>
                  </div>
                  <p className="leading-relaxed text-zinc-500 text-[9px] uppercase pl-1.5">// STANDARD CONVERSIONS REFUND PROTECTION: TRADING IS FINALIZED TO MAINTAIN THE EXQUISITE DROP SECURITY STATE LIMITS.</p>
                </div>
              )}

              {/* Tab Content Reviews / Rating */}
              {activeTab === "reviews" && (
                <div className="space-y-4 uppercase">
                  {REVIEWS.map((rev) => (
                    <div key={rev.id} className="border-b border-zinc-950 pb-3 last:border-b-0 last:pb-0 font-mono text-[9px] tracking-wider text-zinc-500 space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-white">{rev.name} ({rev.location})</span>
                        <div className="flex items-center gap-1.5 text-glow-purple text-purple-400 font-extrabold pb-0.5">
                          <Star size={9} fill="currentColor" />
                          <span>{rev.rating}</span>
                        </div>
                      </div>
                      <div className="text-[8px] text-zinc-650 font-bold tracking-widest">PURCHASE_TAG: VERIFIED_{rev.categoryPurchased} // TIME_REF: {rev.date}</div>
                      <p className="leading-relaxed text-zinc-400 pt-1 text-[10px]">&ldquo;{rev.comment}&rdquo;</p>
                    </div>
                  ))}
                </div>
              )}

            </div>

          </div>

        </div>

        {/* Upsell section: Related Items Grid displays */}
        <div className="mt-12 border-t border-zinc-900 pt-10">
          <div className="text-[10px] font-mono tracking-[0.25em] text-purple-400 mb-4 font-bold uppercase">// TELEMETRY RECCOMMENDATIONS EXTRA</div>
          <h2 className="font-display font-black text-xl tracking-widest text-[#ffffff] uppercase mb-6">COMPLETE THE ARCHIVE</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map((p) => (
              <div 
                key={p.id}
                onClick={() => handleSelectItem(p)}
                className="bg-[#09090a] border border-zinc-950 hover:border-zinc-800 p-4.5 rounded transition-all cursor-pointer select-none group relative"
              >
                {/* Visual miniature thumbnail */}
                <div className="h-60 rounded bg-brand-black overflow-hidden relative">
                  <ApparelRenderer product={p} className="w-full h-full border-zinc-950" isHovered={false} />
                </div>
                
                <div className="mt-3 flex justify-between items-start uppercase">
                  <div>
                    <h3 className="font-mono text-[10px] text-zinc-400 font-bold tracking-widest group-hover:text-purple-400 transition-colors uppercase">{p.name}</h3>
                    <div className="text-[9px] text-zinc-500 mt-0.5 font-bold tracking-widest uppercase">{p.colorName}</div>
                  </div>
                  <span className="font-mono text-[10px] text-white font-extrabold text-glow-silver">${p.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
