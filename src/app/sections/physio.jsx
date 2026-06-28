"use client";

import React, { useState } from "react";

const treatments = [
  {
    id: "runners-knee",
    title: "Runners Knee & Patellar Therapy",
    short: "Joint tracking alignment, quadriceps balancing, and impact-absorption drills.",
    full: "Runners knee (Patellofemoral Pain Syndrome) is highly common. Our clinic treats it by fixing patellar tracking. We run targeted strengthening of the vastus medialis, release tight IT bands, and retrain hip control to prevent future tracking strain.",
    badge: "Joint Health"
  },
  {
    id: "paralysis",
    title: "Paralysis Mobility Rehab",
    short: "Neuromuscular facilitation, movement path retraining, and passive range exercises.",
    full: "Our physical therapists work closely with recovery patients to stimulate neuromuscular pathways. We utilize Proprioceptive Neuromuscular Facilitation (PNF), custom active-assisted exercises, and joint articulation to restore mobility and independence.",
    badge: "Neuromuscular"
  },
  {
    id: "arthritis",
    title: "Arthritis Pain Management",
    short: "Impact-free active mobilization, synovial circulation enhancement, and joint bracing.",
    full: "Manage joint stiffness without load. We guide you through targeted, impact-free mobilization routines designed to stimulate synovial fluid circulation, preserve joint spacing, and strengthen surrounding stabilizer muscles to reduce load strain.",
    badge: "Mobility Care"
  },
  {
    id: "orthopedic",
    title: "Orthopedic Injury Recovery",
    short: "Post-fracture restoration, muscle atrophy prevention, and flexibility gains.",
    full: "Recover fully from orthopedic trauma, sprains, or surgery. We focus on rebuilding lost ranges of motion, strengthening muscles weakened by casting or immobilization, and progressively loading joints back to peak performance.",
    badge: "Bone & Joint"
  },
  {
    id: "natal",
    title: "Pre & Post Natal Wellness",
    short: "Core floor stability, pelvic health support, and safe functional lifting guidance.",
    full: "Specially designed safe regimens for expecting and new mothers. We focus on core floor integration, maintaining pelvic posture, reducing pregnancy-related lower back compression, and easing transition back to regular active lifting.",
    badge: "Maternity Care"
  }
];

export default function PhysioSection() {
  const [activeId, setActiveId] = useState("runners-knee");
  const activeTreatment = treatments.find(t => t.id === activeId) || treatments[0];

  return (
    <section id="physio-clinic-&-wellness" className="relative w-full py-20 px-4 sm:px-6 md:px-8 lg:px-12 z-20 flex justify-center bg-transparent">
      <div className="relative w-full max-w-7xl bg-gradient-to-br from-[#121d16] to-[#070b08] border border-white/[0.04] rounded-[2.5rem] p-6 sm:p-10 md:p-14 shadow-2xl overflow-hidden fade-in-section">
        
        {/* Soft light blob */}
        <div className="absolute top-0 right-1/2 translate-x-1/2 w-[350px] h-[350px] rounded-full bg-theme-brand/5 blur-[90px] pointer-events-none z-0"></div>

        <div className="relative z-10">
          {/* Header */}
          <div className="max-w-2xl mb-12 sm:mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-theme-brand mb-4 inline-block">🌿 Physio Clinic & Wellness</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight">
              Comprehensive <span className="text-theme-brand">Therapy</span> Care
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-4">
              Our clinical facility is staffed by certified therapists delivering targeted joint, nerve, and recovery solutions. 
            </p>
          </div>

          {/* Interactive Split view */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            
            {/* List side */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {treatments.map((treatment) => (
                <button
                  key={treatment.id}
                  onClick={() => setActiveId(treatment.id)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 flex flex-col items-start gap-1 cursor-pointer ${
                    activeId === treatment.id
                      ? "bg-theme-card border-theme-brand text-white shadow-lg"
                      : "bg-[#0b110c]/30 border-white/[0.03] text-slate-400 hover:border-white/[0.08] hover:text-white"
                  }`}
                >
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                    activeId === treatment.id 
                      ? "bg-theme-brand text-theme-dark" 
                      : "bg-white/[0.03] text-slate-500"
                  }`}>
                    {treatment.badge}
                  </span>
                  <span className="font-bold text-sm sm:text-base mt-2">{treatment.title}</span>
                </button>
              ))}
            </div>

            {/* Details side */}
            <div className="lg:col-span-7 bg-theme-card border border-white/[0.03] p-8 sm:p-10 rounded-[2rem] flex flex-col justify-between items-start relative min-h-[300px]">
              
              <div className="w-full">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-theme-brand/10 border border-theme-brand/20 text-theme-brand px-3 py-1 rounded-full">
                  🔬 Clinical Protocol
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-white mt-4 mb-4">
                  {activeTreatment.title}
                </h3>
                <p className="text-theme-light text-sm font-semibold mb-6 leading-relaxed">
                  {activeTreatment.short}
                </p>
                <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                  {activeTreatment.full}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/[0.04] w-full flex items-center justify-between">
                <span className="text-xs text-slate-500">Contact our clinic for appointment slot availability.</span>
                <a 
                  href="tel:+919994896600" 
                  className="bg-gradient-to-r from-theme-brand to-[#5e755b] hover:from-[#a7bda1] hover:to-theme-brand text-theme-dark font-bold px-6 py-2.5 rounded-full text-xs shadow-md transition-all duration-300 hover:scale-105 active:scale-95"
                >
                  Book Appointment
                </a>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
