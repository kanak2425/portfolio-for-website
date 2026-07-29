import React from 'react';
import { motion } from 'motion/react';
import { Shield, Sparkles, Award, CheckCircle2, ArrowRight } from 'lucide-react';

interface AboutProps {
  onOpenConsultation: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenConsultation }) => {
  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Designer Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 shadow-2xl group">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=85"
                alt="Alex Morgan - Principal Designer"
                referrerPolicy="no-referrer"
                className="w-full h-[520px] object-cover object-top group-hover:scale-102 transition-transform duration-700 filter brightness-95 contrast-105"
              />

              {/* Glass Badge Badge Overlay */}
              <div className="absolute bottom-6 left-6 right-6 p-5 glass-panel-dark rounded-2xl border border-slate-700/80 backdrop-blur-md">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#C8A96A] block">
                  Principal Design Director & Founder
                </span>
                <h4 className="text-xl font-extrabold font-display text-white mt-0.5">
                  Alex Morgan
                </h4>
                <p className="text-xs text-slate-300 mt-1">
                  Ex-Lead Digital Architect | 10+ Years Building High-Converting Websites
                </p>
              </div>
            </div>

            {/* Decorative Gold Frame Corner Accent */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b-2 border-l-2 border-[#C8A96A]/60 rounded-bl-3xl pointer-events-none" />
            <div className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-[#C8A96A]/60 rounded-tr-3xl pointer-events-none" />
          </motion.div>

          {/* Right Column: Philosophy & Bio */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-xs font-bold uppercase tracking-widest text-[#0F172A]">
              <Sparkles className="w-3.5 h-3.5 text-[#C8A96A]" />
              The Design Philosophy
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-[#0F172A] tracking-tight leading-tight">
              "I build premium digital experiences that help businesses establish trust, impress visitors, and convert more customers."
            </h2>

            <p className="text-base text-slate-600 font-sans-body leading-relaxed">
              In today's digital landscape, your website is often the first and most critical touchpoint for potential high-ticket clients. A cheap or outdated website instantly erodes trust, driving your ideal buyers directly into the hands of competitors.
            </p>

            <p className="text-base text-slate-600 font-sans-body leading-relaxed">
              My approach merges psychological conversion strategy with Apple-level aesthetic minimalism. I obsess over every detail—from sub-second page speeds to micro-interactions—to ensure your website looks like an industry-leading flagship.
            </p>

            {/* 3 Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <span className="text-xs font-bold uppercase tracking-wider text-[#C8A96A] block mb-1">
                  01. Trust-First
                </span>
                <p className="text-xs text-slate-700 font-medium">
                  Instant credibility through editorial typography & proof.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <span className="text-xs font-bold uppercase tracking-wider text-[#C8A96A] block mb-1">
                  02. Psychology
                </span>
                <p className="text-xs text-slate-700 font-medium">
                  User paths structured specifically to trigger conversion intent.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <span className="text-xs font-bold uppercase tracking-wider text-[#C8A96A] block mb-1">
                  03. Sub-Second
                </span>
                <p className="text-xs text-slate-700 font-medium">
                  Zero lag, 99+ Lighthouse speed scores globally.
                </p>
              </div>
            </div>

            {/* Elegant Signature Styling SVG */}
            <div className="pt-6 flex items-center justify-between gap-6 border-t border-slate-200">
              <div className="space-y-1">
                <svg
                  viewBox="0 0 320 80"
                  className="w-48 h-12 text-[#0F172A] fill-none stroke-current stroke-2"
                  aria-label="Alex Morgan Signature"
                >
                  <path d="M10,50 Q30,10 50,40 T90,20 Q120,60 140,30 T180,50 Q210,15 240,45 T290,25" />
                  <path d="M20,65 C60,60 180,70 280,60" className="stroke-[#C8A96A] stroke-1" />
                </svg>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-500 block">
                  Alex Morgan — Principal Founder & Lead Architect
                </span>
              </div>

              <button
                onClick={onOpenConsultation}
                className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#0F172A] hover:bg-slate-800 rounded-full shadow transition-all flex items-center gap-2 shrink-0"
              >
                <span>Book Consultation</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C8A96A]" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
