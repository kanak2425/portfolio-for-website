import React from 'react';
import { motion } from 'motion/react';
import { ServiceItem } from '../types';
import { Layout, Target, CalendarCheck, Building2, Sparkles, RefreshCw, TrendingUp, CheckCircle2, ArrowRight } from 'lucide-react';

interface ServicesProps {
  services: ServiceItem[];
  onOpenConsultation: (serviceTitle?: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ services, onOpenConsultation }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layout':
        return <Layout className="w-6 h-6 text-[#6B8050]" />;
      case 'Target':
        return <Target className="w-6 h-6 text-[#6B8050]" />;
      case 'CalendarCheck':
        return <CalendarCheck className="w-6 h-6 text-[#6B8050]" />;
      case 'Building2':
        return <Building2 className="w-6 h-6 text-[#6B8050]" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-[#6B8050]" />;
      case 'RefreshCw':
        return <RefreshCw className="w-6 h-6 text-[#6B8050]" />;
      case 'TrendingUp':
        return <TrendingUp className="w-6 h-6 text-[#6B8050]" />;
      default:
        return <Layout className="w-6 h-6 text-[#6B8050]" />;
    }
  };

  return (
    <section id="services" className="py-24 bg-[#FAFAFA] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-200/80 text-xs font-bold uppercase tracking-widest text-[#0F172A] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#6B8050]" />
            High-Converting Solutions
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-[#0F172A] tracking-tight">
            Specialized Services For <br className="hidden sm:inline" />
            <span className="gold-gradient-text italic font-serif-luxury font-normal">
              High-Ticket Service Businesses.
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 font-sans-body">
            Every service is tailored to eliminate friction, convey uncompromising quality, and drive high-intent inquiries.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
              className="glass-panel p-8 rounded-3xl border border-slate-200/90 hover:border-[#6B8050]/60 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                {/* Icon Header */}
                <div className="w-12 h-12 rounded-2xl bg-[#0F172A] border border-[#6B8050]/40 flex items-center justify-center mb-6 shadow-md group-hover:scale-105 transition-transform">
                  {getIcon(service.iconName)}
                </div>

                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#6B8050] font-display">
                    {service.typicalTimeline}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    {service.priceRange}
                  </span>
                </div>

                <h3 className="text-2xl font-bold font-display text-[#0F172A] mb-2 group-hover:text-[#2563EB] transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-600 font-sans-body mb-6 leading-relaxed">
                  {service.subtitle}
                </p>

                {/* Deliverables Checklist */}
                <div className="space-y-2 mb-6 pt-4 border-t border-slate-100">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                    Key Deliverables
                  </span>
                  {service.deliverables.map((item, dIdx) => (
                    <div key={dIdx} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Action */}
              <div className="pt-4 border-t border-slate-100">
                <button
                  onClick={() => onOpenConsultation(service.title)}
                  className="w-full py-3 px-4 text-xs font-bold uppercase tracking-wider text-[#0F172A] bg-slate-100 hover:bg-[#0F172A] hover:text-white rounded-full shadow-sm transition-all duration-300 flex items-center justify-center gap-2 group/btn"
                >
                  <span>Explore {service.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#6B8050] group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
