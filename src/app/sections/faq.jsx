"use client";

import React, { useState } from "react";

const faqs = [
  {
    question: "What are the operating hours of Energie Fitness Studio?",
    answer: "We open early and close late to accommodate busy schedules. Our Dharapuram Road and Court Street branches operate Monday to Saturday from 5:00 AM to 9:30 PM, and on Sundays from 6:00 AM to 12:00 PM."
  },
  {
    question: "How do I claim my Free 2-Day Trial Pass?",
    answer: "It's easy! You can call us directly at +91 99948 96600 or visit our main desk. Your free pass grants you 2 days of full gym access, an introduction to the facilities, and a brief consultation with our coaches."
  },
  {
    question: "Are your trainers certified?",
    answer: "Yes, absolutely. All fitness trainers and specialized coaches at Energie are professionally certified. Our nutritionists hold qualifications in clinical/sports nutrition, and our clinic physiotherapists are fully licensed."
  },
  {
    question: "What equipment do you use?",
    answer: "Our gym is powered by world-class Technogym equipment. We feature professional resistance machines, cardio modules, air flooring for shock-absorption, and specialised rigs used in Olympic training settings."
  },
  {
    question: "Where are the branches located in Tirupur?",
    answer: "We have three main hubs in Tirupur: Court Street (Kingsberry City Centre, above Kingsberry Luxury Supermarket), Dharapuram Road (Eveready Complex, opp GH), and our upcoming branches at Whitefield and Avinashi Road."
  }
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative w-full py-20 px-4 sm:px-6 md:px-8 lg:px-12 z-20 flex justify-center bg-transparent">
      <div className="relative w-full max-w-4xl bg-gradient-to-br from-[#121d16] to-[#070b08] border border-white/[0.04] rounded-[2.5rem] p-6 sm:p-10 md:p-14 shadow-2xl overflow-hidden fade-in-section">
        
        {/* Glow */}
        <div className="absolute bottom-0 left-0 w-[200px] h-[200px] rounded-full bg-theme-brand/5 blur-[70px] pointer-events-none z-0"></div>

        <div className="relative z-10 flex flex-col items-center">
          {/* Header */}
          <div className="text-center max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-theme-brand mb-4 inline-block">🌿 Got Questions?</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight">
              Frequently Asked <span className="text-theme-brand">Questions</span>
            </h2>
          </div>

          {/* Accordion List */}
          <div className="w-full flex flex-col gap-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="bg-[#0b110c]/30 border border-white/[0.03] rounded-2xl overflow-hidden transition-all duration-300 hover:border-white/[0.06]"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full p-6 text-left flex items-center justify-between text-white font-bold text-sm sm:text-base cursor-pointer"
                >
                  <span className={openIndex === index ? "text-theme-brand" : "text-white"}>
                    {faq.question}
                  </span>
                  <span className={`w-6 h-6 rounded-full bg-white/[0.03] flex items-center justify-center text-xs transition-transform duration-300 ${
                    openIndex === index ? "rotate-180 text-theme-brand bg-theme-brand/10" : "text-slate-400"
                  }`}>
                    ▼
                  </span>
                </button>

                <div 
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    openIndex === index ? "max-h-[200px] border-t border-white/[0.02]" : "max-h-0"
                  }`}
                >
                  <p className="p-6 text-xs sm:text-sm text-slate-400 leading-relaxed bg-[#060a07]/20">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
