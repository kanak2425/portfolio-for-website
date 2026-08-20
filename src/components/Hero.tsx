import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star, Sparkles } from 'lucide-react';

interface HeroProps {
  onOpenConsultation: () => void;
  onSelectFeaturedProject: (projectId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenConsultation }) => {

  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-[#38462B] text-white">
      {/* Background Ambient 3D Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#A3BC81]/15 rounded-full blur-[140px] pointer-events-none -z-0" />
      <div className="absolute top-1/2 -left-20 w-[450px] h-[450px] bg-[#6B8050]/20 rounded-full blur-[120px] pointer-events-none -z-0" />
      <div className="absolute top-1/3 -right-20 w-[450px] h-[450px] bg-[#CCDBC0]/10 rounded-full blur-[120px] pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Trust Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center mb-6"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#1C2513]/85 backdrop-blur-md border border-[#6B8050]/50 shadow-xl text-xs font-semibold text-slate-200">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="uppercase tracking-[0.15em] text-[10px] font-extrabold text-white">
              Award-Winning Web Architecture Studio
            </span>
            <span className="text-[#6B8050]">|</span>
            <span className="text-[#CCDBC0] flex items-center gap-1 font-bold text-[11px]">
              <Star className="w-3.5 h-3.5 fill-[#A3BC81] text-[#A3BC81]" /> 4.98/5 Rating
            </span>
          </div>
        </motion.div>

        {/* Gold Horizontal Accent Line */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.6 }}
          className="w-20 h-[2px] bg-[#A3BC81] mb-8 mx-auto"
        />

        {/* Main Headline */}
        <div className="text-center max-w-4xl mx-auto mb-8">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-[70px] leading-[1.02] font-extrabold font-display tracking-tight text-white"
          >
            Premium Websites <br />
            That Turn Visitors <br className="hidden sm:inline" />
            <span className="gold-gradient-text italic font-serif-luxury font-normal">
              Into Customers.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-6 text-base sm:text-lg text-[#D5DFCA] font-sans-body max-w-2xl mx-auto leading-relaxed"
          >
            Every digital experience is meticulously crafted to build trust, generate high-quality leads, and scale your business to new heights.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#projects"
              className="w-full sm:w-auto px-10 py-4 text-xs font-extrabold uppercase tracking-widest text-[#1C2513] bg-white hover:bg-[#A3BC81] hover:text-[#111827] transition-colors shadow-xl flex items-center justify-center gap-3 group active:scale-98"
            >
              <span>View Portfolio</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <button
              onClick={onOpenConsultation}
              className="w-full sm:w-auto px-10 py-4 text-xs font-extrabold uppercase tracking-widest text-white bg-[#1C2513]/80 border border-[#6B8050]/60 hover:bg-[#344225] hover:border-[#A3BC81] transition-colors shadow-sm flex items-center justify-center gap-2 group active:scale-98"
            >
              <span>Book Strategy Call</span>
              <Sparkles className="w-4 h-4 text-[#A3BC81]" />
            </button>
          </motion.div>
        </div>

        {/* Statistics Bar below Hero */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto">
          <div className="bg-[#1C2513]/70 backdrop-blur-md p-5 rounded-2xl text-center border border-[#6B8050]/40 hover:border-[#A3BC81] transition-colors shadow-xl">
            <div className="text-2xl md:text-3xl font-extrabold font-display text-white flex items-center justify-center gap-1">
              <span>$12M+</span>
            </div>
            <p className="text-xs font-semibold text-[#CCDBC0] uppercase tracking-wider mt-1">
              Client Revenue Generated
            </p>
          </div>

          <div className="bg-[#1C2513]/70 backdrop-blur-md p-5 rounded-2xl text-center border border-[#6B8050]/40 hover:border-[#A3BC81] transition-colors shadow-xl">
            <div className="text-2xl md:text-3xl font-extrabold font-display text-white flex items-center justify-center gap-1">
              <span>3.4x</span>
              <span className="text-xs text-emerald-400 font-bold">LIFT</span>
            </div>
            <p className="text-xs font-semibold text-[#CCDBC0] uppercase tracking-wider mt-1">
              Avg Conversion Lift
            </p>
          </div>

          <div className="bg-[#1C2513]/70 backdrop-blur-md p-5 rounded-2xl text-center border border-[#6B8050]/40 hover:border-[#A3BC81] transition-colors shadow-xl">
            <div className="text-2xl md:text-3xl font-extrabold font-display text-white">
              <span>99.4%</span>
            </div>
            <p className="text-xs font-semibold text-[#CCDBC0] uppercase tracking-wider mt-1">
              Client Satisfaction
            </p>
          </div>

          <div className="bg-[#1C2513]/70 backdrop-blur-md p-5 rounded-2xl text-center border border-[#6B8050]/40 hover:border-[#A3BC81] transition-colors shadow-xl">
            <div className="text-2xl md:text-3xl font-extrabold font-display text-white flex items-center justify-center gap-1">
              <span>99/100</span>
            </div>
            <p className="text-xs font-semibold text-[#CCDBC0] uppercase tracking-wider mt-1">
              Lighthouse Performance
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
