import React from 'react';
import { ArrowUp, Sparkles, RefreshCw, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onReplayIntro: () => void;
  onOpenConsultation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onReplayIntro, onOpenConsultation }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-white pt-20 pb-12 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b border-slate-900">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0F172A] border border-[#C8A96A] flex items-center justify-center shadow-md">
                <span className="font-serif-luxury text-xl font-bold text-[#C8A96A]">A</span>
              </div>
              <span className="font-display text-xl font-bold tracking-tight text-white">
                APEX <span className="text-[#C8A96A] font-serif-luxury font-normal italic">Studio</span>
              </span>
            </div>

            <p className="text-xs text-slate-400 font-sans-body leading-relaxed max-w-sm">
              Award-winning digital agency specializing in high-converting web architecture, luxury UI/UX design, and sub-second performance engineering for ambitious service businesses.
            </p>

            <div className="pt-2 flex items-center gap-3 text-xs text-slate-400 font-medium">
              <span className="flex items-center gap-1.5 text-[#C8A96A]">
                <ShieldCheck className="w-4 h-4" /> Global Client Footprint
              </span>
              <span>• London • New York • Dubai • Singapore</span>
            </div>
          </div>

          {/* Nav Column 1 */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A] font-display block">
              Navigation
            </span>
            <ul className="space-y-2 text-xs font-semibold text-slate-400">
              <li><a href="#hero" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#projects" className="hover:text-white transition-colors">Featured Projects</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Services & Pricing</a></li>
              <li><a href="#process" className="hover:text-white transition-colors">The Agency Blueprint</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Alex Morgan</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">Client Endorsements</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Inquire</a></li>
            </ul>
          </div>

          {/* Action Column 2 */}
          <div className="md:col-span-4 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A] font-display block">
              Experience
            </span>
            <p className="text-xs text-slate-400 leading-relaxed">
              Want to re-watch the cinematic logo reveal opening sequence?
            </p>
            <button
              onClick={onReplayIntro}
              className="px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-bold uppercase tracking-wider text-[#C8A96A] flex items-center gap-2 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Replay Cinematic Intro
            </button>

            <div className="pt-2">
              <button
                onClick={onOpenConsultation}
                className="w-full py-3 px-5 text-xs font-bold uppercase tracking-widest text-slate-950 bg-[#C8A96A] hover:bg-amber-300 rounded-full shadow transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Book Free Strategy Call
              </button>
            </div>
          </div>
        </div>

        {/* Metadata Banner from Theme */}
        <div className="py-6 my-8 border-y border-slate-900 grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest text-[#C8A96A] font-bold mb-1">
              Current Project
            </span>
            <span className="text-xs font-semibold text-slate-300">Aurelia Travel & Verdant Cove</span>
          </div>

          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">
              Location
            </span>
            <span className="text-xs font-semibold text-slate-300">London / Remote</span>
          </div>

          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">
              Service Focus
            </span>
            <span className="text-xs font-semibold text-slate-300">Strategic Web Architecture</span>
          </div>

          <div className="flex items-center bg-[#0F172A] border border-slate-800 text-white py-2.5 px-4 rounded-full gap-2.5 shrink-0 w-fit">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Available for new projects
            </span>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Apex Digital Web Architecture Studio. All rights reserved.</p>

          {/* Socials & Back to Top */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-slate-400">
            <a href="https://wa.me/15550192831" target="_blank" rel="noopener noreferrer" className="hover:text-[#C8A96A] transition-colors">WHATSAPP</a>
            <span className="w-1.5 h-1.5 bg-[#C8A96A] rounded-full" />
            <a href="mailto:hello@apexdesign.agency" className="hover:text-[#C8A96A] transition-colors">EMAIL</a>
            <span className="w-1.5 h-1.5 bg-[#C8A96A] rounded-full" />
            <a href="#contact" className="hover:text-[#C8A96A] transition-colors">INQUIRE</a>

            <button
              onClick={scrollToTop}
              className="ml-4 flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors font-bold uppercase text-[10px] tracking-widest bg-slate-900 py-1.5 px-3 rounded-full border border-slate-800"
            >
              Back To Top
              <ArrowUp className="w-3.5 h-3.5 text-[#C8A96A]" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
