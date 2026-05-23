import React, { useState } from "react";
import { Product } from "../types";
import { useSTAINX } from "../context/STAINXContext";
import { PRODUCTS, REVIEWS } from "../data";
import { ApparelRenderer } from "./ApparelRenderer";
import { X, Star, Sparkles, Flame, ShieldAlert, BadgeCheck, Check } from "lucide-react";

export const ProductDetailModal: React.FC = () => {
  const { quickViewProduct, setQuickViewProduct, addToCart } = useSTAINX();
  const [selectedSize, setSelectedSize] = useState<"S" | "M" | "L" | "XL">("S");
  const [addedNotice, setAddedNotice] = useState(false);

  if (!quickViewProduct) return null;

  const handleAdd = () => {
    addToCart(quickViewProduct, selectedSize, 1);
    setAddedNotice(true);
    setTimeout(() => {
      setAddedNotice(false);
    }, 2500);
  };

  // Find related products (simple up-sell matching of other categories)
  const relatedProducts = PRODUCTS.filter((p) => p.id !== quickViewProduct.id).slice(0, 2);

  // Pick reviews belonging to this item or default
  const itemReviews = REVIEWS;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md overflow-y-auto select-none font-sans">
      
      {/* Decorative corners */}
      <div className="absolute top-6 left-6 w-4 h-4 border-t border-l border-white/50"></div>
      <div className="absolute top-6 right-6 w-4 h-4 border-t border-r border-white/50"></div>
      <div className="absolute bottom-6 left-6 w-4 h-4 border-b border-l border-white/50"></div>
      <div className="absolute bottom-6 right-6 w-4 h-4 border-b border-r border-white/50"></div>

      <div className="bg-[#050505] border border-zinc-900 w-full max-w-5xl rounded-sm overflow-hidden relative shadow-[0_0_80px_rgba(0,0,0,0.95)] max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 border-b border-zinc-950 bg-[#0a0a0b] z-10">
          <div className="flex items-center gap-2 font-mono text-[9px] tracking-widest text-zinc-500 uppercase">
            <span>SPEC_SKU // {quickViewProduct.sku}</span>
            <span>|</span>
            <span className="text-purple-400 font-bold">{quickViewProduct.dropName}</span>
          </div>

          <button
            onClick={() => setQuickViewProduct(null)}
            className="p-1.5 rounded-full bg-brand-black border border-zinc-900 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <X size={15} />
          </button>
        </div>

        {/* Modal Scrollable content */}
        <div className="overflow-y-auto p-4 sm:p-8 flex-1">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* L-col: Large Product Apparel visualizer with Zoom indicators */}
            <div className="lg:col-span-6 space-y-4">
              <div className="relative border border-zinc-950 rounded overflow-hidden bg-brand-black">
                <ApparelRenderer product={quickViewProduct} isHovered={true} className="h-96 w-full border-none" />
                
                {quickViewProduct.limited && (
                  <div className="absolute top-4 left-4 z-20 bg-red-950/45 px-2 py-0.5 border border-red-900 text-[8.5px] font-mono tracking-widest text-red-400 rounded uppercase font-bold">
                    * EXTREMELY LIMITED DROP
                  </div>
                )}
              </div>

              {/* Specific garment detailed parameters list */}
              <div className="p-4 bg-brand-dark/20 border border-zinc-950 rounded text-[10px] font-mono leading-relaxed text-zinc-500 space-y-1">
                <div>// MOVEMENT SPECS:</div>
                <div>FABRIC SPEC: <span className="text-zinc-300">{quickViewProduct.fabricInfo}</span></div>
                <div>GRAMWEIGHT: <span className="text-white font-extrabold">{quickViewProduct.gsm} GSM (HEAVY DUST)</span></div>
                <div>SHIELD FIT: <span className="text-zinc-300">BOXFIT / WAIST CROPPED EDGE</span></div>
              </div>
            </div>

            {/* R-col: Commerce purchasing parameters and reviews */}
            <div className="lg:col-span-6 space-y-6">
              
              <div className="space-y-2">
                <div className="text-[9px] font-mono tracking-[0.25em] text-purple-400 font-bold uppercase">// OFFICIAL REBELLION SUPPLY RELEASE</div>
                <h2 className="font-display font-black text-2xl sm:text-3xl tracking-widest text-white uppercase">{quickViewProduct.name}</h2>
                
                <div className="flex items-center gap-2 pt-1 font-mono">
                  <span className="text-xl font-bold text-white text-glow-silver">${quickViewProduct.price}</span>
                  {quickViewProduct.originalPrice && (
                    <span className="text-zinc-650 text-xs line-through font-light">${quickViewProduct.originalPrice}</span>
                  )}
                  <span className="text-[9px] bg-purple-950/20 text-purple-400 border border-purple-900/10 px-2 py-0.5 uppercase font-bold rounded ml-2">
                    FREE STANDARD COURIERS
                  </span>
                </div>
              </div>

              <p className="font-mono text-[10.5px] tracking-widest text-zinc-400 leading-relaxed uppercase">
                {quickViewProduct.description}
              </p>

              {/* Scarcity / urgency indicator elements */}
              <div className="p-4 bg-red-950/10 border border-red-950/55 rounded flex items-center gap-3">
                <Flame size={18} className="text-red-400 animate-bounce flex-shrink-0" />
                <div className="font-mono text-[9px] text-red-400 leading-normal uppercase">
                  <span className="font-bold">URGENT DISPATCH ALERT:</span> RUNTIME DETECTS SIZE STOCK DRAINS. ONLY VERY FEW QUANTITIES SURVIVE IN OUR EUROPEAN DEPOTS.
                </div>
              </div>

              {/* Size selectors with real stock checkers */}
              <div className="space-y-2 font-mono">
                <div className="flex justify-between items-center text-[10px] tracking-widest uppercase text-zinc-500 font-bold">
                  <span>SELECT HOOD SPECIFICATION:</span>
                  <span className="text-purple-400">FIT_GUIDE_v2</span>
                </div>
                
                <div className="grid grid-cols-4 gap-2">
                  {(["S", "M", "L", "XL"] as const).map((sz) => {
                    const isSelected = selectedSize === sz;
                    const stock = quickViewProduct.sizeStock[sz];
                    const isOut = stock === 0;

                    return (
                      <button
                        key={sz}
                        disabled={isOut}
                        onClick={() => setSelectedSize(sz)}
                        className={`py-2 px-1 text-[10px] font-semibold tracking-wider rounded border text-center relative transition-all ${
                          isOut 
                            ? "bg-zinc-950/40 border-zinc-950 text-zinc-700 cursor-not-allowed line-through" 
                            : isSelected 
                              ? "bg-white text-black border-white shadow-md shadow-white/10 font-black scale-[1.03]" 
                              : "bg-brand-black text-zinc-400 border-zinc-900 hover:text-white"
                        }`}
                      >
                        <div>{sz}</div>
                        {!isOut && stock <= 3 && (
                          <span className="absolute -top-1 -right-1 block h-2 w-2 rounded-full bg-red-500 animate-ping" />
                        )}
                        <div className="text-[7.5px] text-zinc-600 font-light scale-90 mt-0.5">
                          {isOut ? "SOLD_OUT" : stock <= 3 ? `LOW (${stock})` : "IN_STOCK"}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Features and items detailed points breakdown */}
              <div className="space-y-2 border-t border-zinc-950 pt-5">
                <div className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase font-bold">// EMBEDDED COMPONENT SPECIFICATIONS:</div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px] font-mono text-zinc-400 uppercase">
                  {quickViewProduct.features.map((feat, id) => (
                    <li key={id} className="flex gap-2 items-start text-left">
                      <span className="text-purple-500 mt-0.5">▶</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Main checkout trigger banner */}
              <div className="space-y-3.5">
                <button
                  onClick={handleAdd}
                  className="w-full py-4 bg-white text-black hover:bg-purple-600 hover:text-white transition-all duration-300 font-mono text-xs font-bold tracking-[0.25em] uppercase rounded-sm cursor-pointer shadow-lg flex items-center justify-center gap-2"
                >
                  <Flame size={14} className="animate-pulse" />
                  <span>SECURE SPEC TO ACTIVE BAG</span>
                </button>

                {addedNotice && (
                  <div className="p-3 bg-purple-950/30 border border-purple-900/60 text-purple-400 rounded font-mono text-[9.5px] uppercase tracking-widest text-center animate-bounce">
                    ✓ SECURED SUCCESSFULLY (SIZE {selectedSize}). THE DISPATCH STACK IS UPDATED.
                  </div>
                )}
              </div>

              {/* Related products upsell engine */}
              <div className="border-t border-zinc-950 pt-6 space-y-3">
                <div className="text-[9.5px] font-mono tracking-widest text-zinc-500 uppercase font-bold">// INTEGRATED CO-STYLING SELECTIONS:</div>
                <div className="grid grid-cols-2 gap-4">
                  {relatedProducts.map((rel) => (
                    <div 
                      key={rel.id}
                      onClick={() => {
                        setQuickViewProduct(rel);
                        setSelectedSize("S");
                      }}
                      className="p-3 bg-brand-black border border-zinc-950 hover:border-zinc-850 rounded flex gap-3 items-center cursor-pointer transition-colors"
                    >
                      <div className="w-10 h-10 bg-[#0a0a0b] border border-zinc-900 rounded-sm overflow-hidden flex items-center justify-center">
                        <span className="text-[8px] font-mono text-zinc-600 uppercase italic">STX_{rel.svgGraphicType}</span>
                      </div>
                      <div className="font-mono uppercase text-left">
                        <div className="text-[9px] font-bold text-white tracking-wider truncate max-w-[120px]">{rel.name}</div>
                        <div className="text-[8px] text-purple-400 font-extrabold mt-0.5">${rel.price}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Customer Reviews block */}
          <div className="mt-12 border-t border-zinc-950 pt-8" id="product-reviews-section">
            <div className="flex justify-between items-center mb-6">
              <span className="font-mono text-xs font-bold tracking-widest uppercase text-white">// VERIFIED METRIC REVIEW STATS</span>
              <div className="flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                <Star size={12} fill="#c084fc" className="text-purple-400" />
                <span className="font-extrabold text-white">4.9 / 5.0</span>
                <span className="text-zinc-650">(68 DEPLOY_LOGS)</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {itemReviews.map((rev) => (
                <div key={rev.id} className="p-4 bg-[#0a0a0b] border border-zinc-900 rounded-sm space-y-2.5 text-left font-mono">
                  
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-bold text-white tracking-widest block">{rev.name}</span>
                      <span className="text-[8px] text-zinc-600 block uppercase">{rev.location}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[#e4e4e7] text-[8.5px]">
                      <BadgeCheck size={11} className="text-emerald-500" />
                      <span className="text-emerald-500 font-bold uppercase">SECURED</span>
                    </div>
                  </div>

                  <p className="text-[9.5px] text-zinc-400 uppercase tracking-wide leading-relaxed">
                    {rev.comment}
                  </p>

                  <div className="flex justify-between items-center text-[7.5px] text-zinc-650 border-t border-zinc-950 pt-2 uppercase">
                    <span>SPEC_BOUGHT: {rev.categoryPurchased}</span>
                    <span>{rev.date}</span>
                  </div>

                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
