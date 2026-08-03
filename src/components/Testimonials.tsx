import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Testimonial } from '../types';
import { Star, ChevronLeft, ChevronRight, Quote, Sparkles, ShieldCheck } from 'lucide-react';

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export const Testimonials: React.FC<TestimonialsProps> = ({ testimonials }) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const activeTestimonial = testimonials[currentIndex];

  return (
    <section id="testimonials" className="py-24 bg-[#FAFAFA] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-200 text-xs font-bold uppercase tracking-widest text-[#0F172A] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#6B8050]" />
            Client Endorsements
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-[#0F172A] tracking-tight">
            Trusted By High-Performing <br className="hidden sm:inline" />
            <span className="gold-gradient-text italic font-serif-luxury font-normal">
              Industry Leaders.
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 font-sans-body">
            Real feedback from business owners and directors whose revenue was transformed by Apex web architecture.
          </p>
        </div>

        {/* Testimonials Carousel Stage */}
        <div className="max-w-4xl mx-auto relative">
          <motion.div
            key={activeTestimonial.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="glass-panel p-8 sm:p-12 rounded-3xl border border-slate-200/90 shadow-2xl relative overflow-hidden"
          >
            <Quote className="w-20 h-20 text-[#6B8050]/10 absolute top-6 right-6 pointer-events-none" />

            {/* Rating Stars & Metric Pill */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-1">
                {[...Array(activeTestimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#6B8050] text-[#6B8050]" />
                ))}
              </div>

              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100/80 border border-emerald-200 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                Verified Impact: {activeTestimonial.metric}
              </span>
            </div>

            {/* Testimonial Quote */}
            <blockquote className="text-lg sm:text-2xl font-serif-luxury italic text-[#0F172A] leading-relaxed mb-8">
              "{activeTestimonial.quote}"
            </blockquote>

            {/* Client Bio Footer */}
            <div className="flex items-center justify-between gap-4 pt-6 border-t border-slate-200/80">
              <div className="flex items-center gap-4">
                <img
                  src={activeTestimonial.avatar}
                  alt={activeTestimonial.clientName}
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#6B8050] shadow-md"
                />
                <div>
                  <h4 className="text-base font-bold font-display text-[#0F172A]">
                    {activeTestimonial.clientName}
                  </h4>
                  <p className="text-xs text-slate-500 font-medium">
                    {activeTestimonial.role}, <span className="text-[#0F172A] font-bold">{activeTestimonial.company}</span>
                  </p>
                  <span className="text-[10px] uppercase tracking-wider text-[#6B8050] font-bold">
                    {activeTestimonial.industry}
                  </span>
                </div>
              </div>

              {/* Navigation Arrows */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  className="p-3 rounded-full bg-white border border-slate-200 text-slate-700 hover:text-[#0F172A] hover:border-[#6B8050] transition-all shadow-sm"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-3 rounded-full bg-[#0F172A] text-white hover:bg-slate-800 transition-all shadow-sm"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5 text-[#6B8050]" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  currentIndex === idx ? 'w-8 bg-[#0F172A]' : 'w-2 bg-slate-300'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
