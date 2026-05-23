import React, { useState } from "react";
import { Product } from "../types";
import { useSTAINX } from "../context/STAINXContext";
import { ApparelRenderer } from "./ApparelRenderer";
import { Star, Eye, ShoppingCart, Plus } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { setTab, addToCart, setQuickViewProduct } = useSTAINX();
  const [isHovered, setIsHovered] = useState(false);
  const [showSizesPicker, setShowSizesPicker] = useState(false);
  
  // Standard high-fashion currency formatting
  const formattedPrice = `$${product.price}`;
  const formattedOriginalPrice = product.originalPrice ? `$${product.originalPrice}` : null;

  const handleOpenDetail = () => {
    // Select product and navigate to single product view state
    setQuickViewProduct(product);
  };

  const handleQuickAdd = (size: "S" | "M" | "L" | "XL", e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, size, 1);
    setShowSizesPicker(false);
  };

  return (
    <article 
      className="relative flex flex-col group bg-[#070708] border border-zinc-950 hover:border-zinc-800 transition-all duration-500 rounded p-3 select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setShowSizesPicker(false);
      }}
    >
      
      {/* Absolute Badges */}
      <div className="absolute top-5 left-5 z-20 flex flex-col gap-1.5 pointer-events-none">
        {product.limited && (
          <span className="bg-red-950/40 text-red-400 border border-red-900/40 text-[8px] font-mono tracking-widest px-2 py-0.5 rounded font-bold uppercase backdrop-blur-md">
            LTD_DROP
          </span>
        )}
        {product.bestSeller && (
          <span className="bg-purple-950/40 text-purple-400 border border-purple-900/40 text-[8px] font-mono tracking-widest px-2 py-0.5 rounded font-bold uppercase backdrop-blur-md">
            BESTSELLER
          </span>
        )}
      </div>

      {/* Fabric Weight badge (High-end streetwear buyers judge by weight) */}
      <div className="absolute top-5 right-5 z-20 pointer-events-none">
        <span className="text-zinc-500 bg-zinc-950/50 border border-zinc-900 text-[8px] font-mono tracking-widest px-1.5 py-0.5 rounded backdrop-blur-sm">
          {product.gsm} GSM
        </span>
      </div>

      {/* Dynamic apparel rendering wrapper */}
      <div 
        onClick={handleOpenDetail}
        className="cursor-pointer relative overflow-hidden rounded bg-brand-black"
      >
        <ApparelRenderer product={product} isHovered={isHovered} className="h-72 w-full" />
        
        {/* Dynamic Image hover overlay control buttons */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2.5 z-20">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setQuickViewProduct(product);
            }}
            title="Overview Streetwear Specs"
            className="p-3 rounded-full bg-zinc-950 text-white hover:bg-neutral-800 transition-all border border-zinc-800 flex items-center justify-center cursor-pointer transform hover:scale-110 active:scale-95 duration-200"
          >
            <Eye size={16} />
          </button>
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowSizesPicker(!showSizesPicker);
            }}
            title="Quick add to bag"
            className="p-3 rounded-full bg-white text-black hover:bg-purple-400 hover:text-white transition-all flex items-center justify-center cursor-pointer transform hover:scale-110 active:scale-95 duration-200"
          >
            <ShoppingCart size={16} />
          </button>
        </div>

        {/* Quick Sizes Picker Floating Widget */}
        {showSizesPicker && (
          <div className="absolute bottom-3 left-3 right-3 bg-[#0a0a0b] border border-zinc-800 p-2.5 rounded-sm z-30 animate-fade-in">
            <div className="text-[8px] font-mono tracking-widest text-zinc-500 mb-1.5 uppercase text-center font-bold">SELECT SPEC SIZE</div>
            <div className="grid grid-cols-4 gap-1">
              {(["S", "M", "L", "XL"] as const).map((size) => {
                const stock = product.sizeStock[size];
                const isOut = stock === 0;
                return (
                  <button
                    key={size}
                    disabled={isOut}
                    onClick={(e) => handleQuickAdd(size, e)}
                    className={`py-1 text-[9px] font-mono text-center rounded transition-all border ${
                      isOut 
                        ? "bg-zinc-950/50 border-zinc-950 text-zinc-700 cursor-not-allowed line-through" 
                        : "bg-zinc-900 border-zinc-850 text-white hover:border-purple-500 cursor-pointer hover:bg-zinc-850"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Streetwear Specifications label metadata */}
      <div className="mt-4 flex flex-col gap-1.5">
        <div className="flex justify-between items-start">
          <h3 
            onClick={handleOpenDetail}
            className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.16em] text-zinc-100 hover:text-purple-400 cursor-pointer transition-colors max-w-[70%]"
          >
            {product.name}
          </h3>
          <div className="text-right">
            {formattedOriginalPrice && (
              <span className="text-[10px] sm:text-xs font-mono text-zinc-600 line-through mr-1.5 font-light">
                {formattedOriginalPrice}
              </span>
            )}
            <span className="text-[10px] sm:text-xs font-mono font-bold text-white text-glow-silver">
              {formattedPrice}
            </span>
          </div>
        </div>

        {/* Color spec label and ratings statistics */}
        <div className="flex justify-between items-center text-[9px] font-mono tracking-widest border-t border-zinc-950 pt-2 mt-1">
          <span className="text-zinc-500 uppercase">{product.colorName}</span>
          <div className="flex items-center gap-1 text-[#e2e8f0]">
            <Star size={8} fill="currentColor" className="text-purple-400" />
            <span className="font-semibold text-zinc-400">{product.rating}</span>
          </div>
        </div>
      </div>
    </article>
  );
};
