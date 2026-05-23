import React, { useState } from "react";
import { useSTAINX } from "../context/STAINXContext";
import { Send, MapPin, Mail, Sparkles, ShieldCheck } from "lucide-react";

export const ContactView: React.FC = () => {
  const { soundOn, toggleSound } = useSTAINX();
  const [formEmail, setFormEmail] = useState("");
  const [formSubject, setFormSubject] = useState("shipping");
  const [formMessage, setFormMessage] = useState("");
  const [ticketStatus, setTicketStatus] = useState<{ id: string; email: string; timestamp: string } | null>(null);

  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formEmail || !formMessage) return;

    // Simulate high-tech automated support ticket generation
    const mockId = `STX-TK-${Math.floor(100000 + Math.random() * 900000)}`;
    setTicketStatus({
      id: mockId,
      email: formEmail.trim().toUpperCase(),
      timestamp: new Date().toLocaleTimeString("en-US", { hour12: false })
    });

    setFormEmail("");
    setFormMessage("");
  };

  const faqs = [
    {
      q: "WHAT ARE THE SHIPPING METHODS?",
      a: "WE SHIP EXCLUSIVELY VIA DHL EXPRESS INTEGRATED TELEMETRY LINES. PARCELS LEAVE THE LONDON DISPATCH TERMINAL WITHIN 48 HOURS."
    },
    {
      q: "CAN I CANCEL AN ORDER?",
      a: "DUE TO EXTREME INSTANT FLOW AND DROP SCARCITIES, TRADING IS FINALIZED IMMEDIATELY UPON SECURE CHECKOUT CLEARANCE."
    },
    {
      q: "FABRIC AND SIZING CRITERIA?",
      a: "SIZING IS CRITICALLY SHAPED TO SITS CROPPED AND BOXY. TO ACCOMPANY EXTRA STACKED STYLING, SECURE ONE SIZE HIGHER THAN YOUR TRADITIONAL SELECTION."
    }
  ];

  return (
    <div className="min-h-screen bg-brand-black pt-[104px] pb-24 px-4 sm:px-6 lg:px-8 relative select-none">
      
      {/* Corner Line Accents - Professional Polish */}
      <div className="absolute top-[104px] left-4 w-4 h-4 border-t border-l border-white/20"></div>
      <div className="absolute top-[104px] right-4 w-4 h-4 border-t border-r border-white/20"></div>

      <div className="max-w-7xl mx-auto">
        
        {/* Contact Header */}
        <div className="text-center mb-12 border-b border-zinc-900 pb-8">
          <div className="text-purple-400 font-mono text-[9px] tracking-[0.3em] uppercase mb-1.5 font-bold">// COMMUNICATIONS PORTAL</div>
          <h1 className="font-display font-black text-3xl sm:text-5xl tracking-[0.12em] text-white">SUPPORT & TERMINAL</h1>
          <p className="font-mono text-zinc-500 text-[10px] sm:text-xs tracking-[0.16em] mt-3 uppercase">ESTABLISH CHANNELS FOR SECURE LOGISTICS PROTOCOLS AND WARRANTY INQUIRIES</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Support Form Column */}
          <div className="lg:col-span-7 bg-[#09090a] border border-zinc-900 p-6 sm:p-8 rounded relative">
            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/20"></div>
            
            <h2 className="font-display font-extrabold text-base sm:text-lg text-white tracking-widest uppercase mb-6">// TICKET COMMUNICATOR</h2>
            
            {ticketStatus ? (
              <div className="p-6 bg-purple-950/15 border border-purple-900 rounded-sm text-center font-mono">
                <ShieldCheck size={32} className="text-purple-400 mx-auto mb-4 animate-bounce" />
                <h3 className="text-sm font-bold tracking-widest text-white uppercase">TICKET LOGGED SECURELY</h3>
                <div className="text-[10px] text-zinc-400 mt-4 space-y-2 uppercase">
                  <div>TICKET ID: <span className="text-purple-300 font-bold">{ticketStatus.id}</span></div>
                  <div>SENDER: {ticketStatus.email}</div>
                  <div>DISPATCH_TIMESTAMP: {ticketStatus.timestamp} UTC</div>
                  <div className="text-zinc-500 border-t border-zinc-900 mt-4 pt-3 leading-relaxed">STAIN-X CORE SECURITY MONITOR HAS DISPATCHED YOUR TELEMETRY INQUIRY TO THE HUMAN RESPONSE CORPS. WE RESPOND WITHIN 12 HOURS.</div>
                </div>
                <button
                  onClick={() => setTicketStatus(null)}
                  className="mt-6 py-2 px-5 bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-800 text-[9px] font-mono tracking-widest uppercase rounded cursor-pointer"
                >
                  OPEN NEW CORRESPONDENCE
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitTicket} className="space-y-4 font-mono text-xs">
                
                <div>
                  <label className="block text-zinc-500 mb-2 tracking-widest text-[9px] uppercase">// ENCRYPTED EMAIL ADDRESS</label>
                  <input
                    type="email"
                    required
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    placeholder="ENTER SENDER EMAIL..."
                    className="w-full bg-brand-black border border-zinc-900 focus:border-purple-600 outline-none text-white py-3 px-4 text-xs tracking-widest placeholder:text-zinc-700 uppercase transition-all rounded"
                  />
                </div>

                <div>
                  <label className="block text-zinc-500 mb-2 tracking-widest text-[9px] uppercase">// TOPIC CLASSIFICATION</label>
                  <select
                    value={formSubject}
                    onChange={(e) => setFormSubject(e.target.value)}
                    className="w-full bg-brand-black border border-zinc-900 focus:border-purple-600 outline-none text-white py-3 px-4 text-xs tracking-widest uppercase transition-all rounded cursor-pointer"
                  >
                    <option value="shipping">LOGISTICS / DELAYED STATUS</option>
                    <option value="returns">RETURNS / REBOOT EXCHANGE</option>
                    <option value="vip">VIP ACCESS PASSWORD PROBLEM</option>
                    <option value="other">GENERAL SPEC INQUIRY</option>
                  </select>
                </div>

                <div>
                  <label className="block text-zinc-500 mb-2 tracking-widest text-[9px] uppercase">// SECURE CORRESPONDENCE MESSAGE</label>
                  <textarea
                    rows={4}
                    required
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    placeholder="REASON FOR COMMUNICATIONS..."
                    className="w-full bg-brand-black border border-zinc-900 focus:border-purple-600 outline-none text-white py-3 px-4 text-xs tracking-widest placeholder:text-zinc-700 uppercase transition-all rounded resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-white hover:bg-zinc-200 text-black py-4.5 px-6 font-extrabold text-[10px] tracking-[0.3em] uppercase rounded transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send size={12} />
                  <span>TRANSMIT LOG TO SERVERS</span>
                </button>
              </form>
            )}

          </div>

          {/* FAQ and Info Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Coordinates / Address info */}
            <div className="bg-[#09090a] border border-zinc-900 p-6 rounded relative">
              <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/20"></div>
              <h2 className="font-display font-extrabold text-xs tracking-[0.2em] text-zinc-400 uppercase mb-4">// CORE DISPATCH COORDINATES</h2>
              
              <div className="space-y-4 font-mono text-[10px] tracking-widest text-zinc-500 uppercase">
                <div className="flex items-start gap-3 border-b border-zinc-900 pb-3">
                  <MapPin size={14} className="text-purple-400 mt-0.5" />
                  <div>
                    <div className="font-extrabold text-white">STAIN-X STUDIO LABS</div>
                    <div>BUILDING 4B, SUB-GROUND ROAD</div>
                    <div>SHOREDITCH, LONDON EC2</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail size={14} className="text-purple-400 mt-0.5" />
                  <div>
                    <div className="font-extrabold text-white">COMMUNITY TELEMETRY EMAIL</div>
                    <div>SECURE@STAIN-X.COM</div>
                    <div>WORK HOURS: 10:00 - 18:00 UTC</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick dynamic FAQ panel */}
            <div className="bg-[#09090a] border border-zinc-900 p-6 rounded flex-grow">
              <h2 className="font-display font-extrabold text-xs tracking-[0.2em] text-zinc-400 uppercase mb-4">// FREQUENT TELEMETRY ISSUES</h2>
              
              <div className="space-y-4 font-mono text-[9px] sm:text-[10px] tracking-wider uppercase">
                {faqs.map((f, i) => (
                  <div key={i} className="space-y-1.5 border-b border-zinc-900/50 pb-3">
                    <div className="font-bold text-white flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                      {f.q}
                    </div>
                    <p className="text-zinc-500 leading-relaxed pl-3">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
