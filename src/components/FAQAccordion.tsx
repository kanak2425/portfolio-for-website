import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQItem } from '../types';
import { Plus, Minus, HelpCircle, Sparkles } from 'lucide-react';

interface FAQAccordionProps {
  faqs: FAQItem[];
  onOpenConsultation: () => void;
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({ faqs, onOpenConsultation }) => {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-white relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-xs font-bold uppercase tracking-widest text-[#0F172A] mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-[#C8A96A]" />
            Frequently Asked Questions
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-[#0F172A] tracking-tight">
            Clear Answers to <br className="hidden sm:inline" />
            <span className="gold-gradient-text italic font-serif-luxury font-normal">
              Your Key Questions.
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 font-sans-body">
            Everything you need to know about partnering with Apex Web Studio.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="glass-panel rounded-2xl border border-slate-200/90 overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-display font-bold text-base sm:text-lg text-[#0F172A] hover:text-[#2563EB] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-widest text-[#C8A96A] bg-[#0F172A]">
                      {faq.category}
                    </span>
                    <span>{faq.question}</span>
                  </div>

                  <div className="p-2 rounded-full bg-slate-100 text-slate-700 shrink-0">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-2 text-sm text-slate-600 font-sans-body leading-relaxed border-t border-slate-100">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Card */}
        <div className="mt-12 text-center p-8 bg-slate-50 rounded-3xl border border-slate-200">
          <h3 className="text-lg font-bold font-display text-[#0F172A]">
            Have a question not covered here?
          </h3>
          <p className="text-xs text-slate-600 mt-1 mb-4">
            I'm happy to walk through your project requirements, technical strategy, and investment structure on a free 15-minute call.
          </p>
          <button
            onClick={onOpenConsultation}
            className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#0F172A] hover:bg-slate-800 rounded-full shadow transition-all inline-flex items-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C8A96A]" />
            Ask Me Directly
          </button>
        </div>
      </div>
    </section>
  );
};
