import React, { useState } from "react";
import { useSTAINX } from "../context/STAINXContext";
import { STX_AUDIO } from "../utils/audio";
import { Trash2, ShieldCheck, CreditCard, Ticket, Clock, ArrowRight, Minus, Plus } from "lucide-react";

export const CheckoutView: React.FC = () => {
  const { 
    cart, 
    updateCartQty, 
    removeFromCart, 
    clearCart,
    submitSimulatedOrder,
    vipEmail,
    vipDropCode
  } = useSTAINX();

  // Local Discount states for Conversions
  const [couponCode, setCouponCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0); // Holds reduction percent value
  const [couponAppliedText, setCouponAppliedText] = useState("");
  const [couponError, setCouponError] = useState("");

  // Shipping choices
  const [expressShipping, setExpressShipping] = useState(false);

  // Address inputs State
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");

  // Card details State
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");

  const [paymentProcessing, setPaymentProcessing] = useState(false);

  const cartSubtotal = cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  
  // Apply coupon reduction math
  const discountReductionAmount = Math.round((cartSubtotal * discountPercent) / 100);
  const coreSubtotalAfterDiscount = cartSubtotal - discountReductionAmount;

  // Shipping math
  const shippingCost = expressShipping ? 25 : 0; // free standard, 25 express
  const cartGrandTotal = coreSubtotalAfterDiscount + shippingCost;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    STX_AUDIO.playCyberStatic();
    const code = couponCode.trim().toUpperCase();

    if (!code) return;

    // Check if pasted value resembles the VIP operant early key code (STX-DROP-X...) or "LEAVEAMARK" Slogan!
    if (code.includes("STX-MEMBER") || code.includes("LEAVEAMARK") || (vipDropCode && code === vipDropCode)) {
      setDiscountPercent(20);
      setCouponAppliedText("STX_VIP_REBELLION KEY GRANTED (20% OFF)");
      setCouponError("");
    } else {
      setCouponError("INVALID VALIDATION SIGNALS REGISTER.");
      setCouponAppliedText("");
    }
  };

  const handleSimulatePaymentPlacement = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    STX_AUDIO.playCyberStatic();
    setPaymentProcessing(true);

    // Simulate luxury merchant processor lag for realism
    setTimeout(() => {
      submitSimulatedOrder(
        firstName || "OPERATIVE",
        lastName || "STARK",
        email || vipEmail || "anonymous@stainx.com",
        address || "Brutalist block 4A",
        city || "METROPOLIS",
        postalCode || "STX-99F",
        expressShipping
      );
      setPaymentProcessing(false);
      clearCart();
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-brand-black pt-[104px] pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden select-none">
      
      {/* Lights background */}
      <div className="absolute top-[30%] right-10 w-96 h-96 bg-purple-950/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-10 w-80 h-80 bg-zinc-900/30 rounded-full blur-[150px] pointer-events-none" />

      {/* Frame details code elements */}
      <div className="absolute top-28 left-6 w-3 h-3 border-t border-l border-white/20"></div>
      <div className="absolute top-28 right-6 w-3 h-3 border-t border-r border-white/20"></div>

      <div className="max-w-6xl mx-auto">
        
        {/* Header segment banner */}
        <div className="border-b border-zinc-900 pb-7 mb-10 text-center">
          <span className="text-[10px] font-mono tracking-[0.25em] text-purple-400 font-bold uppercase block mb-1.5">
            // METRIC SYSTEM CHECKOUT
          </span>
          <h1 className="font-display font-black text-3xl sm:text-4xl tracking-widest text-white uppercase">
            SECURED BILLING PORTAL
          </h1>
          <p className="font-mono text-[9px] text-zinc-500 tracking-[0.16em] mt-1.5 uppercase">
            SSL CRYPTOGRAPHIC SEAL DETECTED. ALL DATA HIGHLY PRIVATIZED.
          </p>
        </div>

        {cart.length === 0 ? (
          /* Empty basket state */
          <div className="text-center py-20 bg-[#070708] border border-zinc-900 rounded select-none max-w-xl mx-auto">
            <span className="text-zinc-700 font-mono text-[10px] tracking-[0.3em] uppercase block mb-2">// YOUR BAG IS EMPTIED</span>
            <p className="text-zinc-500 font-mono text-xs uppercase tracking-wider mb-6">No premium street spec has been claimed yet.</p>
            <button
              onClick={() => {
                const catalogButton = document.getElementById("mobile-nav-toggle");
                if (catalogButton) {
                  window.location.reload();
                } else {
                  // Fallback
                  window.location.reload();
                }
              }}
              className="py-2.5 px-6 bg-white text-black font-semibold hover:bg-purple-600 hover:text-white transition-all font-mono text-[10px] tracking-[0.2em] uppercase rounded-sm cursor-pointer"
            >
              BROWSE SELECTION DROPS
            </button>
          </div>
        ) : (
          /* MAIN CHECKOUT SPLIT VIEW GRID */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Column: Form Elements (Simulated Direct Checkout) */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="bg-[#070708] border border-zinc-900 p-6 rounded-sm relative">
                <div className="absolute top-0 left-4 transform -translate-y-1/2 bg-brand-black px-2 py-0.5 border border-zinc-900 text-[8px] font-mono tracking-widest text-zinc-500 uppercase">
                  SECTION 01 // SHIP DESTINATION SPECS
                </div>

                <form onSubmit={handleSimulatePaymentPlacement} className="space-y-5" id="secure-placed-checkout-form">
                  
                  {/* Personal entries */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-[8px] font-mono text-zinc-500 tracking-widest uppercase font-bold">First Name</label>
                      <input
                        type="text"
                        required
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="FIRST NAME"
                        className="w-full bg-brand-black border border-zinc-900 px-3.5 py-2 text-xs font-mono text-white tracking-widest outline-none focus:border-purple-600 rounded-sm uppercase"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[8px] font-mono text-zinc-500 tracking-widest uppercase font-bold">Last Name</label>
                      <input
                        type="text"
                        required
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="LAST NAME"
                        className="w-full bg-brand-black border border-zinc-900 px-3.5 py-2 text-xs font-mono text-white tracking-widest outline-none focus:border-purple-600 rounded-sm uppercase"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[8px] font-mono text-zinc-500 tracking-widest uppercase font-bold">Email</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="EMAIL FOR SHIPMENT DISPATCHES"
                      className="w-full bg-brand-black border border-zinc-900 px-3.5 py-2 text-xs font-mono text-white tracking-widest outline-none focus:border-purple-600 rounded-sm uppercase"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[8px] font-mono text-zinc-500 tracking-widest uppercase font-bold">Physical Destination Address</label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="STREET ADDRESS"
                      className="w-full bg-brand-black border border-zinc-900 px-3.5 py-2 text-xs font-mono text-white tracking-widest outline-none focus:border-purple-600 rounded-sm uppercase"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-[8px] font-mono text-zinc-500 tracking-widest uppercase font-bold">City Location</label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="CITY"
                        className="w-full bg-brand-black border border-zinc-900 px-3.5 py-2 text-xs font-mono text-white tracking-widest outline-none focus:border-purple-600 rounded-sm uppercase"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[8px] font-mono text-zinc-500 tracking-widest uppercase font-bold">Postal System Code</label>
                      <input
                        type="text"
                        required
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        placeholder="POSTCODE"
                        className="w-full bg-brand-black border border-zinc-900 px-3.5 py-2 text-xs font-mono text-white tracking-widest outline-none focus:border-purple-600 rounded-sm uppercase"
                      />
                    </div>
                  </div>

                  {/* Operational Gateway card details section */}
                  <div className="space-y-4 pt-4 border-t border-zinc-950 mt-4">
                    <div className="flex items-center gap-2 mb-1">
                      <CreditCard size={13} className="text-purple-400" />
                      <span className="font-mono text-[8.5px] font-bold tracking-widest text-zinc-400 uppercase">SYS_SECURED STRIPE CHROME PROCESSING CARD</span>
                    </div>

                    <div className="space-y-3">
                      <div className="space-y-1">
                        <label className="block text-[8px] font-mono text-zinc-500 tracking-widest uppercase font-bold">Card Number</label>
                        <input
                          type="text"
                          required
                          value={cardNumber}
                          onChange={(e) => {
                            // Quick formatter
                            const v = e.target.value.replace(/\D/g, '').substring(0, 16);
                            setCardNumber(v ? v.match(/.{1,4}/g)!.join(' ') : "");
                          }}
                          placeholder="4111 2222 3333 4444 (SIMULATED PAYMENTS)"
                          className="w-full bg-[#050505] border border-zinc-900 px-3.5 py-2 text-xs font-mono text-white tracking-widest outline-none focus:border-purple-600 rounded-sm"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4 mt-2">
                        <div className="space-y-1">
                          <label className="block text-[8px] font-mono text-zinc-500 tracking-widest uppercase font-bold">Expiry Date</label>
                          <input
                            type="text"
                            required
                            value={cardExpiry}
                            onChange={(e) => {
                              const v = e.target.value.replace(/\D/g, '').substring(0, 4);
                              setCardExpiry(v.length > 2 ? `${v.substring(0, 2)}/${v.substring(2)}` : v);
                            }}
                            placeholder="MM/YY"
                            className="w-full bg-[#050505] border border-zinc-900 px-3.5 py-2.5 text-xs font-mono text-white tracking-widest outline-none focus:border-purple-600 rounded-sm"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="block text-[8px] font-mono text-zinc-500 tracking-widest uppercase font-bold">Security CVC</label>
                          <input
                            type="password"
                            required
                            maxLength={3}
                            value={cardCvc}
                            onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, ''))}
                            placeholder="777"
                            className="w-full bg-[#050505] border border-zinc-900 px-3.5 py-2.5 text-xs font-mono text-white tracking-widest outline-none focus:border-purple-600 rounded-sm"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Simulated placement toggle with live indicators */}
                  <div className="pt-4 mt-4 border-t border-zinc-950 flex flex-col gap-2.5">
                    
                    <button
                      type="submit"
                      disabled={paymentProcessing}
                      className={`w-full py-3.5 bg-white hover:bg-purple-600 hover:text-white text-black font-semibold transition-all duration-300 font-mono text-[10.5px] tracking-[0.25em] uppercase rounded-sm cursor-pointer flex items-center justify-center gap-2.5 ${
                        paymentProcessing ? "cursor-not-allowed opacity-60 bg-zinc-850 text-zinc-500" : ""
                      }`}
                    >
                      {paymentProcessing ? (
                        <>
                          <Clock className="animate-spin text-purple-400" size={14} />
                          <span>CONTACTING MERCHANTS SECURELY...</span>
                        </>
                      ) : (
                        <>
                          <span>COMMIT TRANSACTION SPECS (${cartGrandTotal})</span>
                          <ArrowRight size={13} />
                        </>
                      )}
                    </button>

                    <div className="flex items-center justify-center gap-1.5 text-[8.5px] font-mono text-zinc-500">
                      <ShieldCheck size={11} className="text-purple-500" />
                      <span>ENCRYPTED SSL PROTOCOL INTEGRATION ACTIVE. SHIELDS LIVE.</span>
                    </div>
                  </div>

                </form>
              </div>

            </div>

            {/* Right Column: Bag Item summaries, Coupon Application */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Box 1: Basket list summary */}
              <div className="bg-[#0a0a0b] border border-zinc-900 p-5 rounded-sm relative">
                <div className="absolute top-0 right-4 transform -translate-y-1/2 bg-brand-black px-2 py-0.5 border border-zinc-900 text-[8px] font-mono tracking-widest text-zinc-500 uppercase">
                  ACTIVE_BAG_ITEMS
                </div>

                <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">
                  {cart.map((item, idx) => (
                    <div key={idx} className="flex gap-3 pb-3 border-b border-zinc-950/60 items-center justify-between">
                      <div className="flex items-center gap-3">
                        {/* Visual thumbnail color block */}
                        <div 
                          className="w-10 h-11 bg-[#151516] border border-zinc-850 rounded flex items-center justify-center font-bold text-[10px] text-zinc-650 tracking-tighter"
                          style={{ borderColor: item.product.printGraphicColor }}
                        >
                          {item.size}
                        </div>
                        <div>
                          <h4 className="font-mono font-bold text-[11px] text-white tracking-widest uppercase">{item.product.name}</h4>
                          <span className="text-[9px] font-mono text-zinc-500 uppercase">SPEC: {item.product.sku} ({item.size})</span>
                          
                          {/* Increments buttons */}
                          <div className="flex items-center gap-1.5 mt-1.5 font-mono">
                            <button
                              onClick={() => updateCartQty(item.product.sku, item.size, item.quantity - 1)}
                              className="w-5 h-5 bg-brand-black border border-zinc-900 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer rounded-sm"
                            >
                              <Minus size={10} />
                            </button>
                            <span className="text-[10px] text-white font-bold w-6 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateCartQty(item.product.sku, item.size, item.quantity + 1)}
                              className="w-5 h-5 bg-brand-black border border-zinc-900 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer rounded-sm"
                            >
                              <Plus size={10} />
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="text-right flex flex-col items-end gap-1 font-mono">
                        <span className="text-[11px] font-bold text-white">${item.product.price * item.quantity}</span>
                        <button
                          onClick={() => removeFromCart(item.product.sku, item.size)}
                          className="text-zinc-600 hover:text-red-400 transition-colors p-1 cursor-pointer"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Box 2: Conversions Coupon / VIP Code validation (High-converting reward system) */}
              <div className="bg-[#0a0a0b] border border-zinc-900 p-5 rounded-sm relative">
                <div className="absolute top-0 left-4 transform -translate-y-1/2 bg-brand-black px-2 py-0.5 border border-zinc-900 text-[8px] font-mono tracking-widest text-zinc-500 uppercase">
                  SECTION 02 // VIP DEDUCTION KEY
                </div>

                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder={vipDropCode ? `PASTE VIP: ${vipDropCode}` : "ENTER STAIN-X VIP KEY..."}
                    className="bg-brand-black text-xs font-mono flex-grow border border-zinc-900 focus:border-zinc-750 px-3 py-2 text-white outline-none rounded-sm uppercase placeholder:text-zinc-750"
                  />
                  <button
                    type="submit"
                    className="py-2 px-4 bg-zinc-900 hover:bg-purple-600 text-white font-bold font-mono text-[9px] tracking-widest uppercase transition-colors rounded-sm cursor-pointer border border-zinc-800"
                  >
                    RESOLVE
                  </button>
                </form>

                {couponError && (
                  <div className="text-red-450 font-mono text-[9px] mt-2 uppercase font-semibold">✕ {couponError}</div>
                )}
                {couponAppliedText && (
                  <div className="text-emerald-400 font-mono text-[9px] mt-2 uppercase font-bold animate-pulse">✓ {couponAppliedText}</div>
                )}

                <div className="text-[8.5px] font-mono text-zinc-600 mt-3 leading-relaxed uppercase">
                  PROtip: Operatives get code strings when submitting their email addresses on the main site navigation bar. Try code <span className="font-bold text-zinc-400 uppercase">\"LEAVEAMARK\"</span> as well.
                </div>
              </div>

              {/* Box 3: Total ledger summaries */}
              <div className="p-5 bg-brand-dark/40 border border-zinc-950 rounded-sm space-y-3.5 font-mono text-xs text-zinc-400 select-none">
                
                <div className="flex justify-between">
                  <span>SPEC SUB_TOTAL:</span>
                  <span className="text-white">${cartSubtotal}</span>
                </div>

                {discountPercent > 0 && (
                  <div className="flex justify-between text-purple-400 font-bold">
                    <span>VIP EXCLUSIVE KEY ({discountPercent}% OFF):</span>
                    <span>-${discountReductionAmount}</span>
                  </div>
                )}

                {/* Shipping choice */}
                <div className="pb-2 border-b border-zinc-950" />

                <div className="space-y-1.5 pt-1.5">
                  <div className="text-[8px] text-zinc-550 tracking-wider font-bold">// EXPEDITION DELIVER CHANNELS</div>
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => setExpressShipping(false)}
                      className={`py-2 px-3 text-[9px] font-bold tracking-wider rounded border text-left flex justify-between items-center cursor-pointer transition-all ${
                        !expressShipping ? "bg-[#0a0a0b] border-white text-white" : "bg-[#060607] border-zinc-900 text-zinc-500 hover:text-zinc-300"
                      }`}
                    >
                      <span>STANDARD STEALTH ROUTING (FREE)</span>
                      <span>3-5 DAYS</span>
                    </button>
                    <button
                      onClick={() => setExpressShipping(true)}
                      className={`py-2 px-3 text-[9px] font-bold tracking-wider rounded border text-left flex justify-between items-center cursor-pointer transition-all ${
                        expressShipping ? "bg-[#0a0a0b] border-white text-white shadow-md shadow-zinc-950/40" : "bg-[#060607] border-zinc-900 text-zinc-500 hover:text-zinc-300"
                      }`}
                    >
                      <span>DHL EXPRESS FLIGHT ($25.00)</span>
                      <span>1-2 DAYS</span>
                    </button>
                  </div>
                </div>

                <div className="pt-2 border-t border-zinc-950 uppercase flex justify-between font-display text-sm font-black text-white">
                  <span>TOTAL SPECS:</span>
                  <span className="text-glow-silver">${cartGrandTotal}</span>
                </div>

              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
};
