import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star, Shield, TrendingUp, Sparkles, Monitor, Smartphone, Laptop, ExternalLink } from 'lucide-react';
import { ThreeCanvas } from './ThreeCanvas';

interface HeroProps {
  onOpenConsultation: () => void;
  onSelectFeaturedProject: (projectId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenConsultation, onSelectFeaturedProject }) => {
  const [activeTab, setActiveTab] = useState<'desktop' | 'mobile'>('desktop');

  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-[#FAFAFA]">
      {/* Three.js Floating 3D Elements Canvas Overlay (Non-distracting, stable background) */}
      <ThreeCanvas intensity="hero" className="opacity-90" />

      {/* Subtle Background Lighting Accent */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-tr from-[#C8A96A]/10 via-blue-500/5 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Trust Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center mb-6"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-panel border border-slate-200 shadow-sm text-xs font-semibold text-slate-800">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="uppercase tracking-[0.15em] text-[10px] font-extrabold text-slate-700">
              Award-Winning Web Architecture Studio
            </span>
            <span className="text-slate-300">|</span>
            <span className="text-[#C8A96A] flex items-center gap-1 font-bold text-[11px]">
              <Star className="w-3.5 h-3.5 fill-[#C8A96A]" /> 4.98/5 Rating
            </span>
          </div>
        </motion.div>

        {/* Gold Horizontal Accent Line from Professional Polish Theme */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.6 }}
          className="w-20 h-[2px] bg-[#C8A96A] mb-8 mx-auto"
        />

        {/* Main Headline */}
        <div className="text-center max-w-4xl mx-auto mb-8">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-[70px] leading-[1.02] font-extrabold font-display tracking-tight text-[#0F172A]"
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
            className="mt-6 text-base sm:text-lg text-slate-600 font-sans-body max-w-2xl mx-auto leading-relaxed"
          >
            Every digital experience is meticulously crafted to build trust, generate high-quality leads, and scale your business to new heights.
          </motion.p>

          {/* CTA Buttons - Professional Polish styling */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#projects"
              className="w-full sm:w-auto px-10 py-4 text-xs font-extrabold uppercase tracking-widest text-white bg-[#0F172A] hover:bg-[#C8A96A] hover:text-[#0F172A] transition-colors shadow-lg flex items-center justify-center gap-3 group active:scale-98"
            >
              <span>View Portfolio</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <button
              onClick={onOpenConsultation}
              className="w-full sm:w-auto px-10 py-4 text-xs font-extrabold uppercase tracking-widest text-[#0F172A] bg-white border border-slate-200 hover:border-[#C8A96A] transition-colors shadow-sm flex items-center justify-center gap-2 group active:scale-98"
            >
              <span>Our Process</span>
              <Sparkles className="w-4 h-4 text-[#C8A96A]" />
            </button>
          </motion.div>
        </div>

        {/* Floating Interactive 3D Laptop Device Mockup Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.45 }}
          className="mt-12 relative max-w-5xl mx-auto"
        >
          {/* Device Viewport Toggle Pills */}
          <div className="flex justify-center mb-4 gap-2">
            <button
              onClick={() => setActiveTab('desktop')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
                activeTab === 'desktop'
                  ? 'bg-[#0F172A] text-white shadow-md'
                  : 'bg-white/80 text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <Laptop className="w-3.5 h-3.5 text-[#C8A96A]" />
              Desktop View
            </button>
            <button
              onClick={() => setActiveTab('mobile')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
                activeTab === 'mobile'
                  ? 'bg-[#0F172A] text-white shadow-md'
                  : 'bg-white/80 text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5 text-[#C8A96A]" />
              Mobile View
            </button>
          </div>

          {/* Laptop Mockup Frame */}
          <div className="relative mx-auto transition-all duration-500 max-w-4xl">
            {activeTab === 'desktop' ? (
              <div className="bg-slate-900 rounded-t-2xl p-2 md:p-3 shadow-2xl border border-slate-800 relative group overflow-hidden">
                {/* Laptop Top Camera dot */}
                <div className="flex items-center justify-between px-3 py-1.5 mb-1 text-xs text-slate-400 bg-slate-950/80 rounded-t-xl border-b border-slate-800">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 inline-block" />
                  </div>
                  <span className="font-mono text-[11px] text-slate-400 truncate max-w-[200px] md:max-w-none">
                    https://aetheria-resorts.apexstudio.agency
                  </span>
                  <button
                    onClick={() => onSelectFeaturedProject('luxury-resort')}
                    className="text-xs text-[#C8A96A] hover:underline flex items-center gap-1 font-semibold"
                  >
                    Case Study <ExternalLink className="w-3 h-3" />
                  </button>
                </div>

                {/* Laptop Display Content Image */}
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-slate-950 shadow-inner group">
                  <img
                    src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1600&q=85"
                    alt="Aetheria Luxury Resort Flagship Website"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                  />

                  {/* Glass Interactive Badge Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent flex flex-col justify-end p-6 md:p-8 text-white">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A]">
                          Featured Flagship Concept
                        </span>
                        <h3 className="text-xl md:text-2xl font-bold font-display text-white mt-0.5">
                          Aetheria Private Island & Villas
                        </h3>
                        <p className="text-xs md:text-sm text-slate-300 hidden md:line-clamp-1 mt-1">
                          Ultra-luxury direct villa booking platform generating $4.2M in direct reservations.
                        </p>
                      </div>

                      <button
                        onClick={() => onSelectFeaturedProject('luxury-resort')}
                        className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-900 bg-[#C8A96A] hover:bg-amber-300 rounded-full shadow-lg transition-colors whitespace-nowrap"
                      >
                        Explore Project
                      </button>
                    </div>
                  </div>
                </div>

                {/* Laptop Keyboard Base Bar */}
                <div className="h-4 bg-slate-800 rounded-b-xl border-t border-slate-700 flex justify-center items-center">
                  <div className="w-16 h-1 bg-slate-600 rounded-full" />
                </div>
              </div>
            ) : (
              /* Mobile Viewport */
              <div className="w-[300px] sm:w-[340px] mx-auto bg-slate-900 p-3 rounded-[36px] shadow-2xl border-4 border-slate-800 relative">
                <div className="w-28 h-4 bg-slate-950 rounded-full mx-auto mb-2" />
                <div className="aspect-[9/18] rounded-[24px] overflow-hidden relative bg-slate-950">
                  <img
                    src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=85"
                    alt="Aetheria Mobile Experience"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-4 inset-x-4 p-3 bg-slate-900/90 backdrop-blur-md rounded-xl text-center border border-slate-800">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#C8A96A] block">
                      100% Touch Ergonomics
                    </span>
                    <span className="text-xs text-white font-semibold block mt-0.5">
                      Sub-second Mobile Loading
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Statistics Bar below Hero */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto">
          <div className="glass-panel p-5 rounded-2xl text-center border border-slate-200/80 hover:border-[#C8A96A]/50 transition-colors">
            <div className="text-2xl md:text-3xl font-extrabold font-display text-[#0F172A] flex items-center justify-center gap-1">
              <span>$12M+</span>
            </div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">
              Client Revenue Generated
            </p>
          </div>

          <div className="glass-panel p-5 rounded-2xl text-center border border-slate-200/80 hover:border-[#C8A96A]/50 transition-colors">
            <div className="text-2xl md:text-3xl font-extrabold font-display text-[#0F172A] flex items-center justify-center gap-1">
              <span>3.4x</span>
              <TrendingUp className="w-5 h-5 text-emerald-500" />
            </div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">
              Avg Conversion Lift
            </p>
          </div>

          <div className="glass-panel p-5 rounded-2xl text-center border border-slate-200/80 hover:border-[#C8A96A]/50 transition-colors">
            <div className="text-2xl md:text-3xl font-extrabold font-display text-[#0F172A]">
              <span>99.4%</span>
            </div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">
              Client Satisfaction
            </p>
          </div>

          <div className="glass-panel p-5 rounded-2xl text-center border border-slate-200/80 hover:border-[#C8A96A]/50 transition-colors">
            <div className="text-2xl md:text-3xl font-extrabold font-display text-[#0F172A] flex items-center justify-center gap-1">
              <span>99/100</span>
            </div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">
              Lighthouse Performance
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
