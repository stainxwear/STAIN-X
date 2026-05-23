import React, { useState } from "react";
import { useSTAINX } from "../context/STAINXContext";
import { Key, Sparkles, ShieldCheck, MailCheck, HardDrive, RefreshCw } from "lucide-react";

export const AccountView: React.FC = () => {
  const { 
    isEarlyVIP, 
    claimVIPEarlyAccess, 
    vipEmail, 
    vipDropCode, 
    submittedOrders 
  } = useSTAINX();

  const [inputEmail, setInputEmail] = useState("");
  const [successCode, setSuccessCode] = useState("");
  const [showStatusCheck, setShowStatusCheck] = useState<string | null>(null);

  const handleSubmitVIP = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputEmail.trim()) return;

    const code = claimVIPEarlyAccess(inputEmail);
    setSuccessCode(code);
    setInputEmail("");
  };

  return (
    <div className="min-h-screen bg-brand-black pt-[104px] pb-24 px-4 sm:px-6 lg:px-8 relative select-none">
      
      {/* Corner Line Accents - Professional Polish */}
      <div className="absolute top-[104px] left-4 w-4 h-4 border-t border-l border-white/20"></div>
      <div className="absolute top-[104px] right-4 w-4 h-4 border-t border-r border-white/20"></div>

      <div className="max-w-4xl mx-auto">
        
        {/* Account Header */}
        <div className="text-center mb-12 border-b border-zinc-900 pb-8">
          <div className="text-purple-400 font-mono text-[9px] tracking-[0.3em] uppercase mb-1.5 font-bold">// MEMBER ACCESS TERMINAL</div>
          <h1 className="font-display font-black text-3xl sm:text-5xl tracking-[0.12em] text-white">VIP STATIONS</h1>
          <p className="font-mono text-zinc-500 text-[10px] sm:text-xs tracking-[0.16em] mt-3 uppercase">SECURE PASSCODES FOR ADVANCED DROPS AND VERIED LOGISTICS SHIPMENTS</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Section 1: VIP early access gate */}
          <div className="md:col-span-5 bg-[#09090a] border border-zinc-900 p-6 rounded relative">
            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/10" />
            
            <h2 className="font-display font-extrabold text-sm text-white tracking-widest uppercase mb-4 flex items-center gap-2">
              <Key size={14} className="text-purple-500" />
              <span>// VIP PASSWORD DROP</span>
            </h2>

            {isEarlyVIP ? (
              <div className="space-y-4 font-mono text-[10px] tracking-wide uppercase">
                <div className="p-4 bg-purple-950/15 border border-purple-950/40 rounded text-center">
                  <MailCheck size={28} className="text-purple-400 mx-auto mb-3 animate-pulse" />
                  <span className="font-bold text-white tracking-widest text-[11px]">ACCESS CODE DEPLOYED</span>
                  
                  <div className="bg-brand-black border border-zinc-900 py-2.5 px-3 rounded text-sm text-purple-300 font-extrabold tracking-widest mt-3 cursor-pointer hover:border-purple-500 select-all transition-all">
                    {vipDropCode || successCode}
                  </div>
                  <div className="text-[8px] text-zinc-500 mt-2">USE AT SECURE CHECKOUT FOR 15% DROPS PROTECTION EXTRAS</div>
                </div>

                <div className="space-y-1 text-zinc-500">
                  <div>MEMBER EMAIL: <span className="text-zinc-300">{vipEmail}</span></div>
                  <div>SECURITY TIERS: LEVEL_01_PASS</div>
                  <div>STATUS: ACCESS_GRANTED</div>
                </div>

                <p className="text-[9px] text-zinc-650 leading-relaxed uppercase pt-2 border-t border-zinc-950">
                  You are registered on our priority telemetry list. All upcoming limited physical streetwear experiments will populate into your correspondence box 12 hours prior to public clearance.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitVIP} className="space-y-4 font-mono text-xs">
                <p className="text-[10px] text-zinc-500 tracking-wider leading-relaxed uppercase mb-4">
                  ENTER SENDER EMAIL FOR EXCLUSIVE IMMERSIVE PASSCODES TO UNLOCK EARLY SHOREDITCH STOCK AND ACCOMPANY CHEAPER DISPATCH SERVICES.
                </p>

                <div>
                  <input
                    type="email"
                    required
                    value={inputEmail}
                    onChange={(e) => setInputEmail(e.target.value)}
                    placeholder="ENTER SENDER EMAIL..."
                    className="w-full bg-brand-black border border-zinc-900 focus:border-purple-600 outline-none text-white py-3 px-4 text-[10px] tracking-wider placeholder:text-zinc-650 uppercase rounded transition-all"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-white hover:bg-zinc-200 text-black py-3.5 px-4.5 font-bold text-[10px] tracking-[0.25em] uppercase rounded transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Sparkles size={11} />
                  <span>DECRYPT ACCESS CAPSULE</span>
                </button>
              </form>
            )}

          </div>

          {/* Section 2: Simulated physical shipments tracker */}
          <div className="md:col-span-7 bg-[#09090a] border border-zinc-900 p-6 rounded relative">
            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/10" />

            <h2 className="font-display font-extrabold text-sm text-white tracking-widest uppercase mb-4 flex items-center gap-2">
              <HardDrive size={14} className="text-emerald-500" />
              <span>// TELEMETRY SHIPPINGS STATUS</span>
            </h2>

            {submittedOrders.length > 0 ? (
              <div className="space-y-6 font-mono text-[10px]">
                <p className="text-zinc-550 uppercase tracking-widest text-[9px]">LATEST TRANSACTIONS DETECTED IN STORAGE LABS:</p>
                
                {submittedOrders.map((order) => {
                  const checkActive = showStatusCheck === order.id;
                  
                  return (
                    <div key={order.id} className="border border-zinc-900 p-4.5 rounded bg-brand-black relative">
                      
                      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 border-b border-zinc-950 pb-2.5 mb-2.5 uppercase">
                        <div>
                          <span className="text-zinc-550 font-bold">SHIPMENT NO:</span>{" "}
                          <span className="text-white font-extrabold text-glow-silver">{order.id}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-glow-purple text-emerald-400 font-bold bg-emerald-950/10 px-2.5 py-0.5 rounded border border-emerald-950/40">
                          <RefreshCw size={10} className="animate-spin" />
                          <span>PROCESSING DISPATCH</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[9px] font-mono tracking-widest text-zinc-500 uppercase">
                        <div>
                          <div>DESTINATION:</div>
                          <div className="text-zinc-300 font-bold mt-0.5">{order.city}, {order.postalCode}</div>
                        </div>
                        <div>
                          <div>TIMESTAMP:</div>
                          <div className="text-zinc-300 font-bold mt-0.5">{order.date}</div>
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <div>TRANSMITTED TOTAL:</div>
                          <div className="text-purple-400 font-bold text-glow-purple mt-0.5">${order.total}</div>
                        </div>
                      </div>

                      {/* Items expanded layout details snippet */}
                      <div className="mt-3.5 pt-3.5 border-t border-zinc-950 space-y-2">
                        <button
                          onClick={() => setShowStatusCheck(checkActive ? null : order.id)}
                          className="text-zinc-400 hover:text-white font-bold tracking-widest text-[9px] uppercase border-b border-dashed border-zinc-500 cursor-pointer"
                        >
                          {checkActive ? "[ HIDE ITEMS LIST ]" : "[ REVEAL ITEMS LIST ]"}
                        </button>

                        {checkActive && (
                          <div className="space-y-1.5 pt-2 animate-slide-down">
                            {order.items.map((item, idx) => (
                              <div key={idx} className="flex justify-between items-center text-zinc-400 uppercase font-mono text-[9px]">
                                <span>{item.product.name} ({item.size}) x {item.quantity}</span>
                                <span className="text-white">${item.product.price * item.quantity}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-10 text-center border border-zinc-950 rounded bg-brand-black uppercase">
                <HardDrive size={24} className="text-zinc-700 mx-auto mb-4" />
                <div className="text-zinc-500 font-mono tracking-widest text-[10px] uppercase">QUERY_STATUS: ARCHIVE_EMPTY</div>
                <p className="text-zinc-600 font-mono text-[9px] tracking-wider mt-2">NO HISTORIC TELEMETRY TRANSACTIONS OR PACKAGE DISPATCH LINES DETECTED IN LOCALSTORAGE PORTAL.</p>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
