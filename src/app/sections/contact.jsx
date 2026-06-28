"use client";

import React, { useState } from "react";

export default function ContactSection() {
  const [formState, setFormState] = useState({ name: "", phone: "", email: "", branch: "court-street", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormState({ name: "", phone: "", email: "", branch: "court-street", message: "" });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section id="contact" className="relative w-full py-20 px-4 sm:px-6 md:px-8 lg:px-12 z-20 flex flex-col items-center justify-center bg-transparent">
      <div className="relative w-full max-w-7xl bg-gradient-to-br from-[#121d16] to-[#070b08] border border-white/[0.04] rounded-[2.5rem] p-6 sm:p-10 md:p-14 shadow-2xl overflow-hidden fade-in-section">
        
        {/* Glow */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-theme-brand/5 blur-[90px] pointer-events-none z-0"></div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
          {/* Left Column: Contact details & branches */}
          <div className="flex flex-col text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-theme-brand mb-4">🌿 Connect With Us</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight mb-8">
              Find Your Nearest <br />
              <span className="text-theme-brand">Energie Studio</span>
            </h2>

            {/* Contact Items */}
            <div className="flex flex-col gap-6 mb-10">
              {/* Telephones */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-theme-brand flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">Call/WhatsApp</h4>
                  <a href="tel:+919994896600" className="text-xs sm:text-sm text-[#a4b4a6] hover:text-theme-brand block mt-1">+91 99948 96600</a>
                  <a href="tel:+919355619999" className="text-xs sm:text-sm text-[#a4b4a6] hover:text-theme-brand block">+91 93556 19999</a>
                </div>
              </div>

              {/* Branch 1 */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-theme-brand flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">Court Street Branch (Main Hub)</h4>
                  <p className="text-xs sm:text-sm text-[#a4b4a6] leading-relaxed mt-1">
                    2nd Floor, Kingsberry City Centre, Court Street, Tirupur - 641601 <br />
                    <span className="text-[10px] text-slate-500 uppercase font-semibold">Above Kingsberry Luxury Supermarket | Below Liquid Rooftop</span>
                  </p>
                </div>
              </div>

              {/* Branch 2 */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-theme-brand flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">Dharapuram Road Branch</h4>
                  <p className="text-xs sm:text-sm text-[#a4b4a6] leading-relaxed mt-1">
                    Eveready Complex, Opposite GH, Dharapuram Road, Tirupur.
                  </p>
                </div>
              </div>

              {/* New Branches */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-[#facc15] flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-[#facc15] font-bold text-sm">Opening Shortly</h4>
                  <p className="text-xs text-[#a4b4a6] leading-relaxed mt-1">
                    - Whitefield Branch (Near SAP Cinema, Tirupur)<br />
                    - Avinashi Road Branch (Shree Natraja Ginning Factory Campus, Tirupur)
                  </p>
                </div>
              </div>
            </div>

            <div className="text-[10px] text-slate-500 font-semibold border-t border-white/[0.03] pt-6 uppercase tracking-wider">
              Promoted by Kingsberry Enterprise Private Limited
            </div>
          </div>

          {/* Right Column: Contact form */}
          <div className="bg-theme-card border border-white/[0.03] p-8 sm:p-10 rounded-[2.5rem] text-left">
            <h3 className="text-xl font-bold text-white mb-2">Claim Your Trial Pass</h3>
            <p className="text-xs text-slate-400 mb-6">Leave your details below and our team will get back to you to activate your free 2-day pass.</p>

            {submitted ? (
              <div className="bg-theme-brand/10 border border-theme-brand/20 p-8 rounded-2xl text-center flex flex-col items-center gap-3 my-8">
                <div className="w-12 h-12 rounded-full bg-theme-brand flex items-center justify-center text-theme-dark text-lg font-bold">✓</div>
                <h4 className="text-white font-bold text-base">Request Submitted!</h4>
                <p className="text-xs text-slate-400">Our coaches will contact you shortly to activate your free 2-day pass.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-400">Full Name</label>
                  <input 
                    type="text" 
                    required 
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Enter your name"
                    className="bg-[#0b110c]/40 border border-white/[0.05] focus:border-theme-brand/50 rounded-xl p-3 text-sm text-white placeholder-slate-600 outline-none transition-colors"
                  />
                </div>

                {/* Mobile */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-400">Phone Number</label>
                  <input 
                    type="tel" 
                    required 
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    placeholder="Enter your phone number"
                    className="bg-[#0b110c]/40 border border-white/[0.05] focus:border-theme-brand/50 rounded-xl p-3 text-sm text-white placeholder-slate-600 outline-none transition-colors"
                  />
                </div>

                {/* Preferred Branch */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-400">Preferred Branch</label>
                  <select 
                    value={formState.branch}
                    onChange={(e) => setFormState({ ...formState, branch: e.target.value })}
                    className="bg-[#0b110c]/40 border border-white/[0.05] focus:border-theme-brand/50 rounded-xl p-3 text-sm text-white outline-none transition-colors"
                  >
                    <option value="court-street" className="bg-[#0e1611]">Court Street</option>
                    <option value="dharapuram-road" className="bg-[#0e1611]">Dharapuram Road</option>
                    <option value="whitefield" className="bg-[#0e1611]">Whitefield (Opening Shortly)</option>
                    <option value="avinashi-road" className="bg-[#0e1611]">Avinashi Road (Opening Shortly)</option>
                  </select>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-400">Message / Goals (Optional)</label>
                  <textarea 
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="E.g., I want to lose weight / gain muscle"
                    rows={3}
                    className="bg-[#0b110c]/40 border border-white/[0.05] focus:border-theme-brand/50 rounded-xl p-3 text-sm text-white placeholder-slate-600 outline-none transition-colors resize-none"
                  />
                </div>

                {/* Submit */}
                <button 
                  type="submit" 
                  className="bg-gradient-to-r from-theme-brand to-[#5e755b] hover:from-[#a7bda1] hover:to-theme-brand text-theme-dark font-black py-4 rounded-xl mt-4 shadow-lg shadow-theme-brand/10 transition-all duration-300 hover:scale-[1.02] active:scale-98 cursor-pointer text-sm"
                >
                  Activate Pass Now
                </button>
              </form>
            )}
          </div>
        </div>

      </div>

      {/* Mini footer */}
      <footer className="mt-16 text-center text-slate-600 text-xs flex flex-col gap-2">
        <p>© 2026 Energie Fitness Studio. All Rights Reserved. Promoted by Kingsberry Enterprise Private Limited.</p>
        <p className="text-[10px] text-slate-700">Developed in partnership with Ayana Healthcare Private Limited.</p>
      </footer>
    </section>
  );
}
