"use client";

import React from "react";

const stages = [
  {
    num: "01",
    title: "Nutritional Screening",
    desc: "Detailed screening of your dietary habits, calorie expenditure, and metabolic baseline to structure a healthy caloric deficit without sacrificing muscle."
  },
  {
    num: "02",
    title: "Fitness Evaluation",
    desc: "A thorough check of your flexibility, cardiorespiratory stamina, muscular strength, and posture. We identify your starting parameters."
  },
  {
    num: "03",
    title: "Tailored Exercise",
    desc: "Direct guidance using custom heart-rate zone workouts and resistance routines specifically programmed to optimize fat mobilization and lean retention."
  },
  {
    num: "04",
    title: "Continuous Monitoring",
    desc: "Frequent check-ins, weight charting, bioelectrical impedance analysis, and progressive load adjustments to break past plateaus."
  }
];

export default function TrimSection() {
  return (
    <section id="project" className="relative w-full py-20 px-4 sm:px-6 md:px-8 lg:px-12 z-20 flex justify-center bg-transparent">
      <div className="relative w-full max-w-7xl bg-gradient-to-br from-[#121d16] to-[#070b08] border border-white/[0.04] rounded-[2.5rem] p-6 sm:p-10 md:p-14 shadow-2xl overflow-hidden fade-in-section">
        
        {/* Ambient Glow */}
        <div className="absolute bottom-0 right-0 w-[300px] h-[300px] rounded-full bg-theme-brand/5 blur-[80px] pointer-events-none z-0"></div>

        <div className="relative z-10 flex flex-col items-center">
          
          {/* Header */}
          <div className="text-center max-w-3xl mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-theme-brand mb-4 inline-block">🌿 TRIM Scientific weight loss</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight">
              Lose Weight The <span className="text-theme-brand">Right Way</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-4 max-w-2xl mx-auto leading-relaxed">
              Obesity is a serious health risk, not just a cosmetic concern. Avoid shortcuts, crash diets, and pay-per-kilo schemes. Our TRIM program focuses on body fat loss while increasing strength and vitality.
            </p>
          </div>

          {/* Timeline Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full relative">
            {/* Horizontal line for desktop connecting timeline */}
            <div className="hidden lg:block absolute top-[44px] left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent z-0"></div>

            {stages.map((stage, index) => (
              <div 
                key={index} 
                className="group relative bg-[#0b110c]/40 border border-white/[0.03] p-8 rounded-3xl transition-all duration-300 hover:border-theme-brand/20 hover:bg-[#121b14]/50 z-10 flex flex-col items-start"
              >
                {/* Stage Index bubble */}
                <div className="w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/[0.05] group-hover:bg-theme-brand group-hover:text-theme-dark flex items-center justify-center font-black text-slate-300 group-hover:scale-105 transition-all duration-300 mb-6 text-sm">
                  {stage.num}
                </div>

                <h3 className="text-base sm:text-lg font-bold text-white mb-3 group-hover:text-theme-brand transition-colors">
                  {stage.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#a4b4a6] leading-relaxed">
                  {stage.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="mt-14 p-6 sm:px-10 bg-white/[0.02] border border-white/[0.04] rounded-3xl text-center max-w-xl">
            <h4 className="text-white font-bold text-sm sm:text-base mb-2">Ready to take control of your health?</h4>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Get an expert consultation. Our TRIM coaches will guide you through custom fitness and nutritional plans designed for long-term health.
            </p>
            <a 
              href="tel:+919994896600" 
              className="inline-flex items-center gap-2 text-xs font-black text-theme-brand hover:text-white transition-colors"
            >
              📞 Call +91 99948 96600
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
