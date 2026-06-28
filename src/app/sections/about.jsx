"use client";

import React from "react";
import Image from "next/image";

export default function AboutSection() {
  return (
    <section id="about-us" className="relative w-full py-20 px-4 sm:px-6 md:px-8 lg:px-12 z-20 flex justify-center bg-transparent">
      <div className="relative w-full max-w-7xl bg-gradient-to-br from-[#121d16] to-[#070b08] border border-white/[0.04] rounded-[2.5rem] p-6 sm:p-10 md:p-14 shadow-2xl overflow-hidden transition-colors duration-500 fade-in-section">
        
        {/* Soft Background Light */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-theme-brand/5 blur-[80px] pointer-events-none z-0"></div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          {/* Left Column: Visual highlights card */}
          <div className="flex flex-col gap-6 order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              
              {/* Card 1 */}
              <div className="bg-theme-card border border-white/[0.04] p-6 rounded-3xl transition-transform duration-300 hover:scale-[1.02] flex flex-col gap-2">
                <span className="text-3xl md:text-4xl font-black text-theme-brand">18,000+</span>
                <span className="text-xs uppercase tracking-wider text-theme-text-title font-bold">Square Feet</span>
                <p className="text-xs text-theme-text-muted leading-relaxed">India's largest single-location fitness studio with world-class air flooring.</p>
              </div>

              {/* Card 2 */}
              <div className="bg-theme-card border border-white/[0.04] p-6 rounded-3xl transition-transform duration-300 hover:scale-[1.02] flex flex-col gap-2">
                <span className="text-3xl md:text-4xl font-black text-theme-brand">15+ Yrs</span>
                <span className="text-xs uppercase tracking-wider text-theme-text-title font-bold">Market Leadership</span>
                <p className="text-xs text-theme-text-muted leading-relaxed">Delivering comprehensive, results-driven fitness solutions since 2011.</p>
              </div>

              {/* Card 3 */}
              <div className="bg-theme-card border border-white/[0.04] p-6 rounded-3xl transition-transform duration-300 hover:scale-[1.02] flex flex-col gap-2">
                <span className="text-3xl md:text-4xl font-black text-theme-brand">Olympic</span>
                <span className="text-xs uppercase tracking-wider text-theme-text-title font-bold">Grade Equipment</span>
                <p className="text-xs text-theme-text-muted leading-relaxed">Fully equipped with premium Technogym rigs used by Olympic athletes.</p>
              </div>

              {/* Card 4 */}
              <div className="bg-theme-card border border-white/[0.04] p-6 rounded-3xl transition-transform duration-300 hover:scale-[1.02] flex flex-col gap-2">
                <span className="text-3xl md:text-4xl font-black text-theme-brand">3 Branches</span>
                <span className="text-xs uppercase tracking-wider text-theme-text-title font-bold">In Tirupur</span>
                <p className="text-xs text-theme-text-muted leading-relaxed">Court Street, Dharapuram Road, and opening shortly at Whitefield & Avinashi Road.</p>
              </div>

            </div>

            <div className="bg-theme-dark/30 border border-white/[0.02] p-6 rounded-3xl">
              <p className="text-xs sm:text-sm text-theme-text-muted italic">
                "Energie was inaugurated on March 22, 2011, by Coimbatore City Police Commissioner C. Sylendra Babu, launching a new era of world-class fitness in South India."
              </p>
            </div>
          </div>

          {/* Right Column: Copy text */}
          <div className="flex flex-col items-start text-left order-1 lg:order-2">
            <span className="text-xs font-bold uppercase tracking-widest text-theme-brand mb-4">🌿 Who We Are</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-theme-text-title mb-6 leading-tight tracking-tight">
              South India's Premier <br />
              <span className="text-theme-brand">Fitness Studio</span>
            </h2>
            <p className="text-theme-text-muted text-sm sm:text-base leading-relaxed mb-6">
              Promoted by Kingsberry Enterprise Private Limited, Energie Fitness Studio has earned its reputation as the best gym in Southern India. We spare no expense in curating the ultimate health club experience.
            </p>
            <p className="text-theme-text-muted text-sm sm:text-base leading-relaxed mb-8">
              We go beyond standard exercise routines. Our expert team of certified coaches, professional nutritionists, and licensed physiotherapists deliver total fitness solutions, showing you how to adopt regimens that dramatically improve your quality of life.
            </p>
            
            <a 
              href="#contact"
              className="inline-flex items-center gap-2 border border-theme-brand text-theme-brand hover:bg-theme-brand hover:text-theme-dark font-bold px-6 py-3 rounded-full transition-all duration-300 text-sm"
            >
              Get a Free 2-Day Pass
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Equipment Visual Showcase */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 w-full border-t border-white/[0.04] pt-12 relative z-10">
          
          {/* Treadmill Card */}
          <div className="group relative rounded-[2rem] overflow-hidden border border-white/[0.04] h-72 bg-slate-900 shadow-lg">
            <Image 
              src="/gym-treadmill.png" 
              alt="Technogym Olympic Treadmill" 
              fill 
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b110c] via-[#0b110c]/40 to-transparent flex flex-col justify-end p-6 sm:p-8">
              <span className="text-[10px] font-bold uppercase tracking-wider text-theme-brand mb-1">Olympic Standard</span>
              <h4 className="text-white font-black text-lg sm:text-xl">Technogym Cardio Suite</h4>
              <p className="text-slate-300 text-xs sm:text-sm mt-1.5 leading-relaxed max-w-sm">
                Advanced impact-absorption treadmill deck featuring real-time biometric tracking and running analysis.
              </p>
            </div>
          </div>

          {/* Dumbbell Card */}
          <div className="group relative rounded-[2rem] overflow-hidden border border-white/[0.04] h-72 bg-slate-900 shadow-lg">
            <Image 
              src="/gym-dumbbells.png" 
              alt="Precision Dumbbell Rack" 
              fill 
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b110c] via-[#0b110c]/40 to-transparent flex flex-col justify-end p-6 sm:p-8">
              <span className="text-[10px] font-bold uppercase tracking-wider text-theme-brand mb-1">Free Weight Zone</span>
              <h4 className="text-white font-black text-lg sm:text-xl">Heavy-Duty Iron Racks</h4>
              <p className="text-slate-300 text-xs sm:text-sm mt-1.5 leading-relaxed max-w-sm">
                Ergonomically balanced polyurethane-coated steel weights to build serious mass, power, and structural strength.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
