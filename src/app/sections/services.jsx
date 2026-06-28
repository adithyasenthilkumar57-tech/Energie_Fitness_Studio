"use client";

import React from "react";

const services = [
  {
    title: "Personal Training",
    description: "Custom, one-on-one sessions led by certified elite trainers focusing on your exact goals, form correction, and steady progression.",
    icon: (
      <svg className="w-6 h-6 text-theme-brand" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    badge: "1-on-1 Coaching"
  },
  {
    title: "Group Classes",
    description: "High-energy classes including CrossFit, Cardio Training, Aerobics, and Strength Conditioning designed to challenge and inspire.",
    icon: (
      <svg className="w-6 h-6 text-theme-brand" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    badge: "Community Energy"
  },
  {
    title: "Food & Nutrition",
    description: "Evidence-backed diet designs from professional nutritionists to fuel workouts, accelerate recovery, and support metabolic health.",
    icon: (
      <svg className="w-6 h-6 text-theme-brand" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    badge: "Dietary Guidance"
  },
  {
    title: "Physio Clinic & Wellness",
    description: "Specialized clinical therapy for paralysis, arthritis, joint problems, runners knee recovery, and customized prenatal regimens.",
    icon: (
      <svg className="w-6 h-6 text-theme-brand" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    badge: "Clinical Therapy"
  },
  {
    title: "Luxury Spa Services",
    description: "Premium wellness amenities including clean steam rooms, hot dry saunas, and therapy massages to relieve muscular tension.",
    icon: (
      <svg className="w-6 h-6 text-theme-brand" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
      </svg>
    ),
    badge: "Muscle Recovery"
  },
  {
    title: "Olympic Flooring",
    description: "Special anti-shock air flooring engineered to reduce impact on joints, providing a safe, top-tier environment for heavy lifts.",
    icon: (
      <svg className="w-6 h-6 text-theme-brand" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
      </svg>
    ),
    badge: "Injury Prevention"
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="relative w-full py-20 px-4 sm:px-6 md:px-8 lg:px-12 z-20 flex flex-col items-center justify-center bg-transparent">
      
      {/* Title block */}
      <div className="text-center max-w-2xl mb-16 fade-in-section">
        <span className="text-xs font-bold uppercase tracking-widest text-theme-brand mb-4 inline-block">🌿 Comprehensive Programs</span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight">
          Services We <span className="text-theme-brand">Deliver</span>
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-4">
          From the latest equipment used in the Olympics to customized therapy, we structure dynamic regimens to match every fitness level.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl relative z-10">
        {services.map((service, index) => (
          <div 
            key={index} 
            className="group bg-gradient-to-br from-[#121d16] to-[#070b08] hover:from-theme-card hover:to-[#0c120e] border border-white/[0.04] hover:border-theme-brand/20 p-8 rounded-[2rem] shadow-xl flex flex-col justify-between min-h-[280px] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-theme-brand/5 fade-in-section"
          >
            <div>
              {/* Header inside card */}
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/[0.06] group-hover:border-theme-brand/40 group-hover:bg-theme-brand/10 flex items-center justify-center transition-all duration-300">
                  {service.icon}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-white/[0.02] border border-white/[0.04] px-2.5 py-1 rounded-full group-hover:text-theme-brand group-hover:border-theme-brand/10 transition-colors">
                  {service.badge}
                </span>
              </div>

              {/* Title & Desc */}
              <h3 className="text-lg sm:text-xl font-bold text-white mb-3 group-hover:text-theme-brand transition-colors">
                {service.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#a4b4a6] leading-relaxed">
                {service.description}
              </p>
            </div>

            {/* Bottom link inside card */}
            <div className="pt-6 border-t border-white/[0.03] mt-6 flex items-center justify-between text-slate-400 group-hover:text-white transition-colors">
              <span className="text-xs font-semibold">Explore Program</span>
              <svg className="w-4 h-4 transform transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        ))}
      </div>
      
    </section>
  );
}
