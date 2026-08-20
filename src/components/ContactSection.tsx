import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { motion } from 'motion/react';
import { Mail, MessageSquare, Calendar, Send, CheckCircle2, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

interface ContactSectionProps {
  onOpenConsultation: () => void;
  prefillService?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  onOpenConsultation,
  prefillService = '',
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    serviceNeeded: prefillService || 'Website Design',
    budget: '$10k - $25k',
    timeline: 'Within 30 Days',
    message: '',
  });

  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email) return;

    setSubmitted(true);

    // Launch luxury gold confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#6B8050', '#A3BC81', '#CCDBC0', '#FAFAFA'],
      });
    } catch (err) {
      // ignore
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#243019] text-white relative overflow-hidden border-t border-[#6B8050]/20">
      {/* Background Lighting Glow */}
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-[#A3BC81]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-[#6B8050]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Inquiries & Calendar Booking */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1C2513]/80 text-[#A3BC81] text-xs font-bold uppercase tracking-widest border border-[#6B8050]/40 mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                Inquire For Availability
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-white tracking-tight leading-tight">
                Let's Build Something <br />
                <span className="gold-gradient-text italic font-serif-luxury font-normal">
                  Exceptional.
                </span>
              </h2>
              <p className="mt-4 text-base text-slate-300 font-sans-body leading-relaxed">
                I take on a strictly limited number of flagship projects each quarter to ensure maximum dedicated focus and exceptional return on investment.
              </p>
            </div>

            {/* Quick Contact Buttons */}
            <div className="space-y-4 pt-2">
              {/* Email */}
              <a
                href="mailto:hello@apexdesign.agency"
                className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-[#6B8050] transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#0F172A] border border-slate-700 flex items-center justify-center text-[#6B8050] group-hover:scale-105 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Direct Email
                  </span>
                  <span className="text-sm font-bold text-white group-hover:text-[#6B8050] transition-colors font-mono">
                    hello@apexdesign.agency
                  </span>
                </div>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/15550192831"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-950 border border-emerald-800 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Instant WhatsApp Chat
                  </span>
                  <span className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors">
                    Chat with Principal Designer
                  </span>
                </div>
              </a>

              {/* Calendar Booking Trigger */}
              <button
                onClick={onOpenConsultation}
                className="w-full flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-slate-900 to-[#1E293B] border border-[#6B8050]/40 hover:border-[#6B8050] transition-all group text-left shadow-lg"
              >
                <div className="w-12 h-12 rounded-xl bg-[#6B8050] flex items-center justify-center text-[#0F172A] group-hover:scale-105 transition-transform">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B8050] block">
                    15-Min Strategy Call
                  </span>
                  <span className="text-sm font-bold text-white group-hover:underline">
                    Schedule Free Discovery Call
                  </span>
                </div>
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center gap-3 text-xs text-slate-300">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>Strict NDA confidentiality guaranteed for all client inquiries.</span>
            </div>
          </div>

          {/* Right Column: Luxury Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel-dark p-8 sm:p-10 rounded-3xl border border-slate-800 shadow-2xl relative">
              {submitted ? (
                <div className="text-center py-12 space-y-4 animate-in fade-in">
                  <div className="w-16 h-16 rounded-full bg-emerald-950 border border-emerald-500 flex items-center justify-center mx-auto text-emerald-400">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold font-display text-white">
                    Project Proposal Received!
                  </h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="text-[#6B8050] font-bold">{formData.fullName}</span>. I have received your project details and will review your requirements within 4 business hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#6B8050] hover:bg-[#7D945F] rounded-full transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className="text-xl font-bold font-display text-white mb-2">
                    Start Your Project Inquiry
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Julian Vance"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder:text-slate-500 text-sm focus:border-[#6B8050] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="julian@resort.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder:text-slate-500 text-sm focus:border-[#6B8050] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                        Company / Brand Name
                      </label>
                      <input
                        type="text"
                        placeholder="Aetheria Resorts"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder:text-slate-500 text-sm focus:border-[#6B8050] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                        Service Required
                      </label>
                      <select
                        value={formData.serviceNeeded}
                        onChange={(e) => setFormData({ ...formData, serviceNeeded: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white text-sm focus:border-[#6B8050] focus:outline-none transition-colors"
                      >
                        <option value="Website Design">Website Design</option>
                        <option value="Landing Pages">Landing Pages</option>
                        <option value="Booking Websites">Booking Websites</option>
                        <option value="Business Websites">Business Websites</option>
                        <option value="Portfolio Websites">Portfolio Websites</option>
                        <option value="Website Redesign">Website Redesign</option>
                        <option value="Lead Generation Websites">Lead Generation Websites</option>
                      </select>
                    </div>
                  </div>

                  {/* Budget Selector Pills */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                      Project Investment Budget
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {['$5k - $10k', '$10k - $25k', '$25k+'].map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setFormData({ ...formData, budget: b })}
                          className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all ${
                            formData.budget === b
                              ? 'bg-[#6B8050] text-white shadow-md'
                              : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                      Project Details & Goals
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Tell me about your current website challenges, conversion goals, and target launch timeline..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder:text-slate-500 text-sm focus:border-[#6B8050] focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 text-xs font-bold uppercase tracking-widest text-white bg-[#6B8050] hover:bg-[#7D945F] rounded-full shadow-xl transition-transform hover:scale-102 flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Submit Proposal Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
