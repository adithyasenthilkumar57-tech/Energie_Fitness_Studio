"use client";

import Image from "next/image";
import React from "react";

export default function HeroSection({ isLight, toggleTheme, isAutoScrolling, toggleAutoScroll }) {
  const getHref = (item) => {
    if (item === "Home") return "#";
    return `#${item.toLowerCase().replace(" ", "-")}`;
  };

  return (
    <section id="home" className="relative w-full min-h-screen flex items-center justify-center p-4 sm:p-6 md:p-8 lg:p-12 overflow-hidden bg-transparent">
      
      {/* Background ambient light blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-theme-brand/5 blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-theme-accent/5 blur-[120px] pointer-events-none z-0"></div>

      {/* Main Container Card */}
      <div className="relative w-full max-w-7xl bg-gradient-to-br from-[#121d16] via-[#0e1611] to-[#070b08] border border-white/[0.06] rounded-[2.5rem] p-6 sm:p-8 md:p-10 lg:p-14 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.9)] shadow-theme-brand/[0.02] overflow-hidden lg:overflow-visible flex flex-col justify-between min-h-[650px] lg:min-h-[700px] z-10 transition-colors duration-500">
        
        {/* Inner Card Light Glow Behind Athlete */}
        <div className="absolute right-0 bottom-0 top-0 w-full lg:w-1/2 bg-[radial-gradient(circle_at_70%_75%,var(--theme-lunge-glow)_0%,transparent_60%)] pointer-events-none z-0"></div>

        {/* 1. Header/Navigation */}
        <header className="flex items-center justify-between w-full z-30 pb-10 md:pb-14 border-b border-white/[0.03]">
          {/* Logo */}
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-theme-brand to-theme-dark flex items-center justify-center shadow-lg shadow-theme-brand/20 transition-all duration-300 group-hover:scale-105">
              {/* Lightning bolt logo icon */}
              <svg className="w-5 h-5 text-theme-text-title fill-current" viewBox="0 0 24 24">
                <path d="M13 2L3 14h9v8l10-12h-9z" />
              </svg>
            </div>
            <span className="text-theme-text-title font-black text-xl tracking-wider select-none">
              ENERGIE<span className="text-theme-brand font-light">FIT</span>
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-theme-text-muted">
            {["Home", "About Us", "Services", "Project", "FAQ"].map((item) => (
              <a
                key={item}
                href={getHref(item)}
                className="hover:text-theme-text-title transition-colors duration-300 relative group py-1"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-theme-brand transition-all duration-300 group-hover:w-full rounded-full"></span>
              </a>
            ))}
            <a href="#contact" className="hover:text-theme-text-title transition-colors duration-300 relative group py-1">
              Contact
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-theme-brand transition-all duration-300 group-hover:w-full rounded-full"></span>
            </a>
          </nav>

          {/* CTA & Controls wrap */}
          <div className="flex items-center gap-2.5 sm:gap-4 z-40">
            
            {/* Auto Scroll Toggle Button */}
            <button 
              onClick={toggleAutoScroll}
              className={`px-3 py-1.5 rounded-full border text-[11px] sm:text-xs font-bold flex items-center gap-1.5 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer select-none ${
                isAutoScrolling 
                  ? "bg-theme-brand text-theme-dark border-theme-brand" 
                  : "bg-white/[0.03] border-white/[0.06] text-theme-text-muted hover:border-theme-brand/40"
              }`}
              title={isAutoScrolling ? "Pause Auto Scroll" : "Start Auto Scroll"}
            >
              <span className="relative flex h-2 w-2">
                {isAutoScrolling && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-theme-dark opacity-75"></span>}
                <span className={`relative inline-flex rounded-full h-2 w-2 ${isAutoScrolling ? "bg-theme-dark" : "bg-theme-brand"}`}></span>
              </span>
              {isAutoScrolling ? "Scrolling" : "Auto Scroll"}
            </button>

            {/* Theme Selector Toggle (Light/Dark switch) */}
            <button 
              onClick={toggleTheme}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/[0.03] border border-white/[0.06] hover:border-theme-brand/40 flex items-center justify-center shadow-md transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer z-40"
              aria-label="Toggle Color Theme"
              title={isLight ? "Switch to Dark Mode" : "Switch to Light Mode"}
            >
              {isLight ? (
                /* Moon Icon representing switch to dark mode */
                <svg className="w-4.5 h-4.5 text-theme-brand fill-current" viewBox="0 0 24 24">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              ) : (
                /* Sun Icon representing switch to light mode */
                <svg className="w-4.5 h-4.5 text-theme-brand fill-none stroke-current" strokeWidth={2.5} viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="5" />
                  <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                </svg>
              )}
            </button>

            <a 
              href="#contact"
              className="bg-theme-text-title hover:bg-theme-brand text-theme-dark font-bold px-4 py-2 sm:px-6 sm:py-2.5 rounded-full shadow-md transition-all duration-300 hover:scale-105 active:scale-95 text-xs sm:text-sm select-none"
            >
              Free Trial
            </a>
          </div>
        </header>

        {/* 2. Hero Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full my-auto z-20 pt-8 lg:pt-0">
          
          {/* Left Side: Content & Copy */}
          <div className="lg:col-span-7 flex flex-col items-start text-left z-20">
            {/* Promo Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-theme-brand text-xs font-bold uppercase tracking-wider mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-theme-brand animate-ping"></span>
              ⚡ Unleash Peak Performance
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-theme-text-title leading-[1.1] mb-6 tracking-tight">
              Push{" "}
              <span className="relative inline-block text-theme-brand">
                Your
                <svg className="absolute -top-3 -right-5 w-6 h-6 text-theme-light animate-pulse-slow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </span>{" "}
              Limits with Us
            </h1>

            {/* Description */}
            <p className="text-theme-text-muted text-sm sm:text-base md:text-lg mb-8 max-w-lg leading-relaxed">
              From beginner to advanced, experience workouts designed to help you achieve peak performance and exceed your fitness goals.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-5 sm:gap-6 mb-10 w-full">
              <a 
                href="#contact"
                className="bg-gradient-to-r from-theme-brand to-theme-dark text-theme-dark hover:text-white font-black px-7 py-3.5 sm:px-8 sm:py-4 rounded-full flex items-center gap-2 shadow-lg shadow-theme-brand/10 hover:shadow-theme-brand/20 transition-all duration-300 hover:scale-105 active:scale-95 group text-sm sm:text-base cursor-pointer"
              >
                Join Now
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
                  <svg className="w-4 h-4 fill-current text-current" viewBox="0 0 24 24">
                    <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
                    <path d="M16 6l-1.41 1.41L19.17 12l-4.58 4.59L16 18l6-6z" />
                  </svg>
                </span>
              </a>

              <a 
                href="#services"
                className="flex items-center gap-3 text-theme-text-title hover:text-theme-brand font-bold transition-all duration-300 group text-sm sm:text-base cursor-pointer"
              >
                <span className="relative flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] transition-all duration-300 group-hover:scale-110 group-hover:border-theme-brand/50 group-hover:bg-theme-brand/10">
                  <span className="absolute inset-0 animate-pulse rounded-full border border-theme-brand/20 opacity-75"></span>
                  <svg className="w-4.5 h-4.5 text-theme-text-title fill-current ml-0.5 group-hover:text-theme-brand transition-colors" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
                Watch Video
              </a>
            </div>

            {/* Social Proof */}
            <div className="flex flex-wrap items-center gap-4 border-t border-white/[0.04] pt-6 w-full max-w-md">
              {/* Stacked avatars */}
              <div className="flex -space-x-3 overflow-hidden">
                <img 
                  className="inline-block h-9 w-9 sm:h-10 sm:w-10 rounded-full ring-2 ring-theme-dark object-cover" 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80" 
                  alt="Member 1" 
                />
                <img 
                  className="inline-block h-9 w-9 sm:h-10 sm:w-10 rounded-full ring-2 ring-theme-dark object-cover" 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80" 
                  alt="Member 2" 
                />
                <img 
                  className="inline-block h-9 w-9 sm:h-10 sm:w-10 rounded-full ring-2 ring-theme-dark object-cover" 
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80" 
                  alt="Member 3" 
                />
                <div className="flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-white/[0.04] border border-white/10 ring-2 ring-theme-dark text-theme-text-title id-xs font-bold">
                  +
                </div>
              </div>

              {/* Reviews score */}
              <div className="flex flex-col">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-amber-500 fill-current drop-shadow-[0_0_4px_rgba(245,158,11,0.2)]" viewBox="0 0 24 24">
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                  ))}
                </div>
                <span className="text-xs text-theme-text-muted mt-1 font-medium">
                  <span className="text-theme-text-title font-bold">1.7k</span> reviews
                </span>
              </div>
            </div>
          </div>
          
          {/* Right Side: Image with 3D Overhang effect */}
          <div className="lg:col-span-5 relative w-full h-[350px] md:h-[450px] lg:h-full lg:min-h-[500px] flex items-end justify-center lg:justify-end z-10 mt-8 lg:mt-0">
            
            {/* Soft Ambient light behind athlete */}
            <div className="absolute bottom-[20%] right-[10%] w-[250px] h-[250px] rounded-full bg-theme-brand/10 blur-[60px] pointer-events-none z-0 animate-pulse-slow"></div>
            
            {/* Image Container with Custom Overlays and Overhang */}
            <div className="relative w-full h-[380px] md:h-[480px] lg:h-[600px] lg:absolute lg:-bottom-24 lg:-right-24 lg:w-[135%] max-w-md lg:max-w-none flex items-end justify-center overflow-hidden lg:overflow-visible">
              <div className="relative w-full h-full select-none">
                <Image
                  src="/gym-lunge.jpg"
                  alt="Energie Fitness Athlete"
                  fill
                  className="object-cover object-bottom lg:object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />

                {/* Fade overlays to blend the dark gym image seamlessly into the card container */}
                
                {/* 1. Left blend overlay */}
                <div className="absolute inset-y-0 left-0 w-[20%] bg-gradient-to-r from-theme-dark via-theme-dark/30 to-transparent pointer-events-none z-20"></div>
                
                {/* 2. Bottom blend overlay */}
                <div className="absolute bottom-0 inset-x-0 h-[25%] bg-gradient-to-t from-theme-dark via-theme-dark/80 to-transparent pointer-events-none z-20"></div>
                
                {/* 3. Radial blend overlays */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_80%,transparent_10%,var(--theme-dark)_90%)] mix-blend-multiply opacity-80 pointer-events-none z-20"></div>
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--theme-dark)_95%)] pointer-events-none z-20"></div>
              </div>
            </div>
            
          </div>
          
        </div>
        
      </div>
    </section>
  );
}
