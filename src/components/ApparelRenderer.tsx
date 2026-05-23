import React from "react";
import { Product } from "../types";

interface ApparelRendererProps {
  product: Product;
  className?: string;
  isHovered?: boolean;
}

export const ApparelRenderer: React.FC<ApparelRendererProps> = ({
  product,
  className = "w-full h-80",
  isHovered = false
}) => {
  const { svgGraphicType, svgPrimaryColor, svgGraphicStyle, customPrintText, printGraphicColor } = product;

  // Render specific technical layout based on type
  return (
    <div className={`relative flex items-center justify-center select-none overflow-hidden rounded bg-[#0d0d0d] border border-zinc-900 transition-all duration-700 ${className} ${isHovered ? "border-zinc-800 scale-[1.02]" : ""}`}>
      
      {/* Dynamic Cyber Glow Spotlight */}
      <div 
        className="absolute w-56 h-56 rounded-full blur-[80px] opacity-20 pointer-events-none transition-all duration-1000"
        style={{ 
          backgroundColor: printGraphicColor,
          transform: isHovered ? "scale(1.25)" : "scale(1)",
          top: "20%",
          left: "20%"
        }}
      />

      {/* Grid Pattern Underlay for Technical feel */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:20px_20px] pointer-events-none mix-blend-overlay" />
      
      {/* Brand logo tag in the background */}
      <div className="absolute top-4 left-4 font-mono text-[9px] text-zinc-600 tracking-widest flex flex-col gap-0.5 pointer-events-none">
        <div>STX_SPEC_{product.sku}</div>
        <div>STAIN-X // DEPT: ATHLETICS</div>
        <div>DROP: {product.dropName}</div>
      </div>

      <div className="absolute bottom-4 right-4 font-mono text-[9px] text-zinc-500 tracking-widest flex items-center gap-1.5 pointer-events-none">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        {product.limited ? "LIMITED RELEASE" : "INSTOCK CORE"}
      </div>

      <svg 
        viewBox="0 0 400 400" 
        className="w-[82%] h-[82%] z-10 transition-transform duration-700 drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)]"
        style={{ transform: isHovered ? "translateY(-6px) rotate(1deg)" : "translateY(0) rotate(0)" }}
      >
        <defs>
          {/* Chrome metal gradient */}
          <linearGradient id="chromeMetal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#333333" />
            <stop offset="25%" stopColor="#888888" />
            <stop offset="50%" stopColor="#ffffff" />
            <stop offset="75%" stopColor="#555555" />
            <stop offset="100%" stopColor="#111111" />
          </linearGradient>

          {/* Golden / Platinum Cyber Gradient */}
          <linearGradient id="cyberGradient" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#121212" />
            <stop offset="100%" stopColor="#2a2a2a" />
          </linearGradient>

          {/* Distress texture overlay mask */}
          <pattern id="distressPattern" width="100" height="100" patternUnits="userSpaceOnUse">
            <image href="data:image/svg+xml,%3Csvg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='f'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.08' numOctaves='3'/%3E%3CfeColorMatrix type='matrix' values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 12 -5'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23f)' opacity='0.4' fill='%23fff'/%3E%3C/svg%3E" width="100" height="100" />
          </pattern>
        </defs>

        {/* 1. HOODIE VECTOR SVG */}
        {svgGraphicType === "hoodie" && (
          <g>
            {/* Hoodie Base Outline */}
            <path 
              d="M 100 120 C 130 90, 270 90, 300 120 C 320 125, 340 140, 370 180 C 390 200, 350 240, 340 230 C 330 220, 310 190, 305 200 C 300 230, 310 320, 305 330 C 300 340, 100 340, 95 330 C 90 320, 100 230, 95 200 C 90 190, 70 220, 60 230 C 50 240, 10 200, 30 180 C 60 140, 80 125, 100 120 Z" 
              fill={svgPrimaryColor} 
              stroke="#2e2e30" 
              strokeWidth="2.5" 
            />
            {/* Inner shadows and sleeve creases */}
            <path d="M 120 180 L 120 315" stroke="#000000" strokeWidth="2.5" opacity="0.6" />
            <path d="M 280 180 L 280 315" stroke="#000000" strokeWidth="2.5" opacity="0.6" />
            
            {/* Hood Outer Ring */}
            <path 
              d="M 130 115 C 130 50, 270 50, 270 115 C 270 135, 130 135, 130 115 Z" 
              fill="#1b1b1c" 
              stroke="#3a3a3c" 
              strokeWidth="1.5"
            />
            {/* Hood Interior Gap */}
            <ellipse cx="200" cy="112" rx="45" ry="22" fill="#080808" stroke="#1c1c1d" strokeWidth="1" />
            
            {/* Kangaroo Pocket */}
            <path 
              d="M 140 250 H 260 L 250 310 H 150 Z" 
              fill="#1b1b1c" 
              stroke="#262628" 
              strokeWidth="1.5" 
            />
            {/* Kangaroo pocket side slits */}
            <path d="M 140 250 L 150 275" stroke="#3e3e42" strokeWidth="2" />
            <path d="M 260 250 L 250 275" stroke="#3e3e42" strokeWidth="2" />

            {/* Bottom Ribbed Waistband */}
            <path d="M 98 322 H 302" stroke="#2a2a2c" strokeWidth="10" strokeDasharray="2,2" />
            {/* Ribbed Wrist cuffs */}
            <path d="M 22 186 L 34 196" stroke="#2a2a2c" strokeWidth="8" strokeDasharray="1,1" />
            <path d="M 378 186 L 366 196" stroke="#2a2a2c" strokeWidth="8" strokeDasharray="1,1" />

            {/* HIGH-FASHSION BRANDING TEXT SCREENPRINT */}
            <g transform="translate(200, 195)">
              <text 
                textAnchor="middle" 
                fill={printGraphicColor} 
                fontFamily="Syne, sans-serif" 
                fontWeight="900" 
                fontSize="18" 
                letterSpacing="4"
                className="select-none text-glow-purple"
                style={{ filter: isHovered ? "drop-shadow(0 0 12px rgba(168,85,247,0.8))" : "none" }}
              >
                {customPrintText}
              </text>
              <text 
                y="15" 
                textAnchor="middle" 
                fill="#ffffff" 
                opacity="0.25" 
                fontFamily="monospace" 
                fontSize="7.5" 
                letterSpacing="5"
              >
                // SYSTEM_DROP.001A
              </text>
              <line x1="-35" y1="25" x2="35" y2="25" stroke={printGraphicColor} strokeWidth="1.5" opacity="0.6" />
              <path d="M-15,30 L0,40 L15,30" fill="none" stroke={printGraphicColor} strokeWidth="1" opacity="0.4" />
            </g>

            {/* Distress overlays for punk vibe */}
            {svgGraphicStyle === "heavy-cyber" && (
              <circle cx="160" cy="270" r="1.5" fill="#555" opacity="0.5" />
            )}
          </g>
        )}

        {/* 2. T-SHIRT VECTOR SVG */}
        {svgGraphicType === "tee" && (
          <g>
            {/* Boxy Tee Base Outline */}
            <path 
              d="M 110 98 C 140 92, 260 92, 290 98 C 310 102, 335 110, 360 135 C 375 150, 345 180, 335 170 C 322 158, 305 150, 305 155 C 300 170, 298 335, 295 345 C 290 350, 108 350, 105 345 C 102 335, 100 170, 95 155 C 95 150, 78 158, 65 170 C 55 180, 25 150, 40 135 C 65 110, 90 102, 110 98 Z" 
              fill={svgPrimaryColor} 
              stroke="#2a2a2c" 
              strokeWidth="2.5" 
            />
            {/* Thick neck rib collar */}
            <path 
              d="M 160 94 C 170 105, 230 105, 240 94" 
              fill="none" 
              stroke="#2e2e30" 
              strokeWidth="5" 
            />
            {/* Sleeve hems */}
            <path d="M 40 135 L 65 170" stroke="#1c1c1d" strokeWidth="2.5" />
            <path d="M 360 135 L 335 170" stroke="#1c1c1d" strokeWidth="2.5" />
            
            {/* Acid wash cloud texture overlays for STX-02 */}
            <g opacity="0.12">
              <ellipse cx="150" cy="180" rx="30" ry="15" fill="#888" />
              <ellipse cx="270" cy="250" rx="40" ry="20" fill="#999" />
              <ellipse cx="180" cy="300" rx="25" ry="10" fill="#777" />
              <ellipse cx="230" cy="150" rx="20" ry="12" fill="#aaa" />
            </g>

            {/* HIGH-FASHION CENTERPRINT GRAPHIC */}
            <g transform="translate(200, 190)">
              {/* Distressed Rebellion Star Icon */}
              <polygon 
                points="0,-35 9,-12 32,-12 14,2 21,24 0,11 -21,24 -14,2 -32,-12 -9,-12" 
                fill="none" 
                stroke={printGraphicColor} 
                strokeWidth="1.5" 
                strokeDasharray="4, 1"
                opacity="0.8"
                style={{ transform: isHovered ? "scale(1.1) rotate(5deg)" : "scale(1) rotate(0)", transformOrigin: "0px 0px" }}
              />
              <circle cx="0" cy="0" r="42" fill="none" stroke={printGraphicColor} strokeWidth="1" strokeDasharray="3,3" opacity="0.4" />
              
              {/* Futuristic Typography */}
              <text 
                y="55" 
                textAnchor="middle" 
                fill="#ffffff" 
                fontFamily="Syne, sans-serif" 
                fontWeight="800" 
                fontSize="16" 
                letterSpacing="6"
              >
                {customPrintText}
              </text>
              <text 
                y="68" 
                textAnchor="middle" 
                fill={printGraphicColor} 
                fontFamily="monospace" 
                fontSize="6" 
                letterSpacing="4" 
                opacity="0.7"
              >
                STAIN-X METRIC SPEC // 2026
              </text>
            </g>
          </g>
        )}

        {/* 3. TACTICAL CARGO VECTOR SVG */}
        {svgGraphicType === "cargo" && (
          <g>
            {/* Cargo Pants Outline */}
            <path 
              d="M 120 70 H 280 L 295 120 C 310 180, 290 320, 280 365 H 222 C 215 320, 210 200, 200 120 C 190 200, 185 320, 178 365 H 120 C 110 320, 90 180, 105 120 Z" 
              fill={svgPrimaryColor} 
              stroke="#2e2e30" 
              strokeWidth="2.5" 
            />

            {/* Tactical Waistband Belt */}
            <rect x="135" y="75" width="130" height="12" fill="#1b1b1d" rx="2" stroke="#444" strokeWidth="1" />
            <rect x="185" y="78" width="30" height="6" fill="#475569" rx="1" /> {/* Buckle */}

            {/* Side Hanging Strap Utility Rings */}
            <path d="M 125 150 Q 110 190, 125 240" fill="none" stroke={printGraphicColor} strokeWidth="2.5" opacity="0.6" strokeDasharray="5, 2" />
            <path d="M 275 150 Q 290 190, 275 240" fill="none" stroke={printGraphicColor} strokeWidth="2.5" opacity="0.6" strokeDasharray="5, 2" />

            {/* Dynamic Large Side Cargo Pockets */}
            <rect x="98" y="160" width="30" height="50" fill="#181819" rx="3" stroke="#2c2c2e" strokeWidth="1.5" />
            <rect x="272" y="160" width="30" height="50" fill="#181819" rx="3" stroke="#2c2c2e" strokeWidth="1.5" />

            {/* Pocket Straps & Hardware */}
            <line x1="113" y1="160" x2="113" y2="200" stroke="#374151" strokeWidth="2" />
            <line x1="287" y1="160" x2="287" y2="200" stroke="#374151" strokeWidth="2" />

            {/* Spec writing on the cargo flap */}
            <g transform="translate(200, 190)">
              <text 
                textAnchor="middle" 
                fill={printGraphicColor} 
                fontFamily="monospace" 
                fontSize="11" 
                fontWeight="bold" 
                letterSpacing="4"
              >
                {customPrintText}
              </text>
              <text 
                y="15" 
                textAnchor="middle" 
                fill="#888" 
                fontFamily="monospace" 
                fontSize="6.5" 
                letterSpacing="1"
              >
                TACT_ARMOR_SYS_v0.7
              </text>
            </g>

            {/* Articulated Knees Seams */}
            <path d="M 115 250 H 185" stroke="#000" strokeWidth="1.5" opacity="0.5" />
            <path d="M 215 250 H 285" stroke="#000" strokeWidth="1.5" opacity="0.5" />
          </g>
        )}

        {/* 4. BALACLAVA VECTOR SVG */}
        {svgGraphicType === "balaclava" && (
          <g>
            {/* Balaclava Head Contour */}
            <path 
              d="M 130 180 C 130 90, 270 90, 270 180 C 270 230, 280 290, 310 330 C 290 350, 110 350, 90 330 C 120 290, 130 230, 130 180 Z" 
              fill={svgPrimaryColor} 
              stroke="#242426" 
              strokeWidth="2.5" 
            />
            {/* Eye Cutout Frame */}
            <path 
              d="M 160 162 C 160 152, 240 152, 240 162 C 240 174, 160 174, 160 162 Z" 
              fill="#080808" 
              stroke="#3a3a3c" 
              strokeWidth="2" 
            />
            {/* Red glowing cyber eyes looking from dark inside cutout */}
            {isHovered && (
              <g>
                <ellipse cx="185" cy="162" rx="4" ry="1" fill="#ef4444" className="animate-pulse" />
                <ellipse cx="215" cy="162" rx="4" ry="1" fill="#ef4444" className="animate-pulse" />
              </g>
            )}

            {/* Knitted Rib lines */}
            <path d="M 110 335 L 115 348" stroke="#1f1f21" strokeWidth="1.5" />
            <path d="M 140 335 L 145 348" stroke="#1f1f21" strokeWidth="1.5" />
            <path d="M 170 335 L 175 348" stroke="#1f1f21" strokeWidth="1.5" />
            <path d="M 200 335 L 202 348" stroke="#1f1f21" strokeWidth="1.5" />
            <path d="M 230 335 L 225 348" stroke="#1f1f21" strokeWidth="1.5" />
            <path d="M 260 335 L 255 348" stroke="#1f1f21" strokeWidth="1.5" />

            {/* Tactical Forehead Mark Print */}
            <g transform="translate(200, 116)">
              <text 
                textAnchor="middle" 
                fill={printGraphicColor} 
                fontFamily="Syne, sans-serif" 
                fontSize="10" 
                fontWeight="900" 
                letterSpacing="3"
                className="text-glow-blue"
              >
                {customPrintText}
              </text>
              <ellipse cx="0" cy="12" rx="10" ry="1.5" fill="none" stroke={printGraphicColor} strokeWidth="1" opacity="0.6" />
            </g>

            {/* Technical Mesh Vent details */}
            <ellipse cx="200" cy="205" rx="15" ry="9" fill="#1b1b1c" stroke="#2d2d30" strokeWidth="1" />
            <line x1="190" y1="205" x2="210" y2="205" stroke="#000" strokeWidth="1" />
            <line x1="200" y1="198" x2="200" y2="212" stroke="#000" strokeWidth="1" />
          </g>
        )}

        {/* 5. BOOTS VECTOR SVG */}
        {svgGraphicType === "boots" && (
          <g>
            {/* Combat boots upper outline */}
            <path 
              d="M 150 140 C 150 120, 180 110, 200 110 C 220 110, 235 125, 235 152 C 235 160, 230 180, 240 220 C 248 250, 280 270, 310 282 C 320 285, 315 315, 305 320 C 270 325, 140 325, 125 315 C 120 290, 125 240, 130 180 L 140 160 Z" 
              fill={svgPrimaryColor} 
              stroke="#2e2e30" 
              strokeWidth="2.5" 
            />

            {/* Reinforced Steel Cap Plate */}
            <path 
              d="M 265 272 C 278 274, 308 280, 311 292 C 313 300, 300 315, 280 316 C 265 316, 252 290, 265 272 Z" 
              fill="url(#chromeMetal)" 
              stroke="#111" 
              strokeWidth="1.5" 
              className="box-glow-silver"
            />

            {/* Stacked Brutalist Vibram Lug Soles */}
            <path 
              d="M 118 316 H 311 L 305 334 H 122 Z" 
              fill="#0d0d0e" 
              stroke="#1f1f21" 
              strokeWidth="1.5" 
            />
            {/* Rugged lug teeth */}
            <rect x="135" y="334" width="12" height="10" fill="#000" rx="1" />
            <rect x="165" y="334" width="12" height="10" fill="#000" rx="1" />
            <rect x="195" y="334" width="12" height="10" fill="#000" rx="1" />
            <rect x="225" y="334" width="12" height="10" fill="#000" rx="1" />
            <rect x="255" y="334" width="12" height="10" fill="#000" rx="1" />
            <rect x="285" y="334" width="12" height="10" fill="#000" rx="1" />

            {/* Heavy-Duty speed laces */}
            <line x1="170" y1="160" x2="205" y2="160" stroke="#374151" strokeWidth="2.5" />
            <line x1="168" y1="180" x2="205" y2="180" stroke="#374151" strokeWidth="2.5" />
            <line x1="165" y1="200" x2="202" y2="200" stroke="#374151" strokeWidth="2.5" />
            <line x1="162" y1="220" x2="200" y2="220" stroke="#374151" strokeWidth="2.5" />

            {/* Laser-Engraved Heel Spec Label */}
            <g transform="translate(162, 260)" opacity="0.7">
              <text 
                transform="rotate(-15)" 
                fill={printGraphicColor} 
                fontFamily="monospace" 
                fontSize="6" 
                fontWeight="900" 
                letterSpacing="1.5"
                textAnchor="middle"
              >
                {customPrintText}
              </text>
            </g>
          </g>
        )}
      </svg>
    </div>
  );
};
