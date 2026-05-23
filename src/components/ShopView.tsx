import React, { useState, useMemo } from "react";
import { useSTAINX } from "../context/STAINXContext";
import { PRODUCTS } from "../data";
import { ProductCard } from "./ProductCard";
import { SlidersHorizontal, Search, Trash2, ArrowUpDown } from "lucide-react";

export const ShopView: React.FC = () => {
  const { 
    selectedCategory, 
    setSelectedCategory, 
    selectedFilters, 
    setFilterValue, 
    resetFilters 
  } = useSTAINX();

  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"default" | "price-asc" | "price-desc" | "rated" | "heavyweight">("default");
  const [showFiltersDrawer, setShowFiltersDrawer] = useState(false);

  // Setup dynamic category tabs
  const categories = [
    { id: "all", label: "00 // SPEC ALL" },
    { id: "hoodies", label: "01 // HOODIES" },
    { id: "tees", label: "02 // TEES" },
    { id: "pants", label: "03 // CARGOS" },
    { id: "accessories", label: "04 // GEAR" },
    { id: "footwear", label: "05 // BOOTS" }
  ];

  // Memoized filter and sort computation
  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    // Category Filter
    if (selectedCategory !== "all") {
      list = list.filter((item) => item.category === selectedCategory);
    }

    // Size Filter
    if (selectedFilters.size !== "all") {
      list = list.filter((item) => item.sizes.includes(selectedFilters.size as any));
    }

    // Limited Release Filter
    if (selectedFilters.limited) {
      list = list.filter((item) => item.limited);
    }

    // Best Seller Filter
    if (selectedFilters.bestseller) {
      list = list.filter((item) => item.bestSeller);
    }

    // Live Keyword Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter((item) => 
        item.name.toLowerCase().includes(q) || 
        item.description.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q)
      );
    }

    // Sort operations
    if (sortBy === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rated") {
      list.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "heavyweight") {
      list.sort((a, b) => b.gsm - a.gsm); // Sort by fabric weight quality
    }

    return list;
  }, [selectedCategory, selectedFilters, searchQuery, sortBy]);

  return (
    <div className="min-h-screen bg-brand-black pt-[104px] pb-24 px-4 sm:px-6 lg:px-8 select-none">
      
      {/* Search and Title banner */}
      <div className="max-w-7xl mx-auto border-b border-zinc-900 pb-8 mb-8" id="shop-header">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="text-[10px] font-mono tracking-[0.25em] text-purple-400 font-bold mb-1.5 uppercase">// CORE SPECIFICATIONS GRID</div>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-widest text-white">THE ARCHIVE CATALOG</h1>
            <p className="font-mono text-[9px] sm:text-[10px] text-zinc-500 tracking-[0.16em] mt-1 uppercase">ALL GARMENTS ENGINEERED FOR BOXED STRUCTURAL STYLING AND DESTRUCTIVE SEAM STRENGTH</p>
          </div>
          
          {/* Quick Search Bar */}
          <div className="relative w-full md:w-80">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-zinc-600">
              <Search size={14} />
            </span>
            <input
              type="text"
              placeholder="SEARCH CATALOG OR SKU..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#0a0a0b] border border-zinc-900 focus:border-zinc-700 py-2.5 pl-10 pr-4 text-xs font-mono text-white tracking-widest outline-none rounded-sm transition-all placeholder:text-zinc-600 uppercase"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col gap-6" id="shop-body">
        
        {/* Horizontal Category Tab triggers */}
        <div className="flex overflow-x-auto gap-2 pb-3 border-b border-zinc-950 no-scrollbar">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`py-2 px-4.5 rounded text-[10px] font-mono font-bold tracking-widest transition-all text-nowrap cursor-pointer border ${
                  isActive 
                    ? "bg-white text-black border-white shadow-[0_4px_12px_rgba(255,255,255,0.08)]" 
                    : "bg-[#0a0a0b] text-zinc-500 border-zinc-900/40 hover:text-white hover:border-zinc-800"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Action controls (Filters toggler, sorting dropdown) */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between bg-brand-dark/30 p-4 border border-zinc-950 rounded">
          
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setShowFiltersDrawer(!showFiltersDrawer)}
              className={`py-2 px-4 border text-[10px] font-mono font-bold tracking-widest uppercase flex items-center gap-2 rounded transition-all cursor-pointer ${showFiltersDrawer ? "border-purple-600 bg-purple-950/10 text-purple-400" : "border-zinc-900 hover:border-zinc-800 text-zinc-400 hover:text-white"}`}
            >
              <SlidersHorizontal size={12} />
              <span>CUSTOM SPEC FILTERS</span>
            </button>

            {(selectedFilters.size !== "all" || selectedFilters.limited || selectedFilters.bestseller || selectedCategory !== "all" || searchQuery) && (
              <button
                onClick={() => {
                  resetFilters();
                  setSearchQuery("");
                }}
                className="py-2 px-3 border border-red-950 bg-red-950/10 text-red-400 hover:bg-red-900/25 hover:text-red-350 text-[10px] font-mono font-bold tracking-widest uppercase flex items-center gap-1.5 rounded transition-all cursor-pointer"
              >
                <Trash2 size={11} />
                <span>RESET ALL</span>
              </button>
            )}
          </div>

          {/* Quick sorting selectors */}
          <div className="flex items-center gap-2">
            <ArrowUpDown size={11} className="text-zinc-600" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#0a0a0b] border border-zinc-900 py-1.5 px-3 rounded text-[10px] font-mono tracking-widest text-zinc-400 outline-none cursor-pointer hover:border-zinc-800 transition-all uppercase"
            >
              <option value="default">SORT: DEFAULT SPEC</option>
              <option value="price-asc">COST: LOW TO HIGH</option>
              <option value="price-desc">COST: HIGH TO LOW</option>
              <option value="rated">RATING STATE</option>
              <option value="heavyweight">HEAVYWEIGHT (GSM)</option>
            </select>
          </div>
        </div>

        {/* Collapsible custom technical specification drawer */}
        {showFiltersDrawer && (
          <div className="p-5 bg-[#0a0a0b] border border-zinc-900 rounded select-none animate-slide-down">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
              
              {/* Size Selectors Section */}
              <div>
                <div className="text-zinc-500 tracking-[0.2em] uppercase font-bold text-[9px] mb-3">// SIZE BRACKETS</div>
                <div className="flex flex-wrap gap-1.5">
                  {["all", "S", "M", "L", "XL"].map((size) => {
                    const isSelected = selectedFilters.size === size;
                    return (
                      <button
                        key={size}
                        onClick={() => setFilterValue("size", size)}
                        className={`w-11 py-2 text-[10px] font-bold tracking-wider rounded border text-center cursor-pointer transition-all ${
                          isSelected 
                            ? "bg-purple-600 text-white border-purple-500 shadow-lg shadow-purple-950/20" 
                            : "bg-brand-black text-zinc-400 border-zinc-900 hover:text-white hover:border-zinc-800"
                        }`}
                      >
                        {size === "all" ? "ALL" : size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Release Exclusivities Checkboxes */}
              <div>
                <div className="text-zinc-500 tracking-[0.2em] uppercase font-bold text-[9px] mb-3">// RELEASE STATUS</div>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => setFilterValue("limited", !selectedFilters.limited)}
                    className={`py-2 px-4 border text-[9px] font-bold tracking-[0.2em] uppercase flex items-center justify-between rounded transition-all cursor-pointer ${selectedFilters.limited ? "bg-red-950/20 border-red-900 text-red-400 font-extrabold" : "bg-brand-black border-zinc-900 text-zinc-500 hover:text-white"}`}
                  >
                    <span>LIMITED RUN (LTD_DROP)</span>
                    <span className={`w-2.5 h-2.5 rounded-full ${selectedFilters.limited ? "bg-red-500 animate-pulse" : "bg-zinc-800"}`} />
                  </button>

                  <button
                    onClick={() => setFilterValue("bestseller", !selectedFilters.bestseller)}
                    className={`py-2 px-4 border text-[9px] font-bold tracking-[0.2em] uppercase flex items-center justify-between rounded transition-all cursor-pointer ${selectedFilters.bestseller ? "bg-purple-950/20 border-purple-900 text-purple-400 font-extrabold" : "bg-brand-black border-zinc-900 text-zinc-500 hover:text-white"}`}
                  >
                    <span>BESTSELLER ARCHIVE</span>
                    <span className={`w-2.5 h-2.5 rounded-full ${selectedFilters.bestseller ? "bg-purple-500 animate-pulse" : "bg-zinc-800"}`} />
                  </button>
                </div>
              </div>

              {/* Metric specifications helper */}
              <div className="bg-brand-black/55 p-3.5 border border-zinc-950 rounded text-zinc-600 space-y-2 leading-relaxed text-[10px]">
                <div className="font-bold text-zinc-500">// QUALITY GUARANTEE RECORD:</div>
                <div>All STAIN-X hoodies boast a density of {`>=`} 500 GSM. T-shirts default to custom {`>=`} 300 GSM combed slub fibers. Every shipment includes certified high-society wash instructions and custom collection stickers.</div>
              </div>

            </div>
          </div>
        )}

        {/* Main Grid display results */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-4" id="products-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="p-20 text-center border border-zinc-950 rounded bg-[#0a0a0b]/40">
            <div className="text-zinc-700 font-mono text-[10px] tracking-[0.3em] uppercase mb-2">QUERY_STATUS: NO_MATCH_FOUND</div>
            <p className="text-zinc-500 font-mono text-xs uppercase tracking-wider">There are no specification items matches for the applied filter selections.</p>
            <button
              onClick={() => {
                resetFilters();
                setSearchQuery("");
              }}
              className="mt-6 py-2 px-5 bg-zinc-900 hover:bg-zinc-850 text-white border border-zinc-800 text-[10px] font-mono font-bold tracking-widest uppercase rounded cursor-pointer"
            >
              REBOOT SYSTEM QUERY
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
