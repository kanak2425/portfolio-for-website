import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ServiceItem } from '../types';
import { Layout, Target, CalendarCheck, Building2, Sparkles, RefreshCw, TrendingUp, CheckCircle2, ArrowRight, Calculator, DollarSign } from 'lucide-react';

interface ServicesProps {
  services: ServiceItem[];
  onOpenConsultation: (serviceTitle?: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ services, onOpenConsultation }) => {
  // ROI Calculator State
  const [monthlyTraffic, setMonthlyTraffic] = useState<number>(5000);
  const [currentConversionRate, setCurrentConversionRate] = useState<number>(1.2);
  const [avgDealValue, setAvgDealValue] = useState<number>(4500);

  // Calculations
  const currentLeads = Math.round(monthlyTraffic * (currentConversionRate / 100));
  const currentRevenue = currentLeads * avgDealValue;

  // Expected Apex Lift (typically 3.4x or +2.2% absolute conversion rate)
  const estimatedConversionRate = Math.min(Math.round((currentConversionRate * 2.8) * 10) / 10, 8.0);
  const estimatedLeads = Math.round(monthlyTraffic * (estimatedConversionRate / 100));
  const estimatedRevenue = estimatedLeads * avgDealValue;
  const monthlyRevenueLift = estimatedRevenue - currentRevenue;
  const annualRevenueLift = monthlyRevenueLift * 12;

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layout':
        return <Layout className="w-6 h-6 text-[#C8A96A]" />;
      case 'Target':
        return <Target className="w-6 h-6 text-[#C8A96A]" />;
      case 'CalendarCheck':
        return <CalendarCheck className="w-6 h-6 text-[#C8A96A]" />;
      case 'Building2':
        return <Building2 className="w-6 h-6 text-[#C8A96A]" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-[#C8A96A]" />;
      case 'RefreshCw':
        return <RefreshCw className="w-6 h-6 text-[#C8A96A]" />;
      case 'TrendingUp':
        return <TrendingUp className="w-6 h-6 text-[#C8A96A]" />;
      default:
        return <Layout className="w-6 h-6 text-[#C8A96A]" />;
    }
  };

  return (
    <section id="services" className="py-24 bg-[#FAFAFA] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-200/80 text-xs font-bold uppercase tracking-widest text-[#0F172A] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C8A96A]" />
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-20">
          {services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
              className="glass-panel p-8 rounded-3xl border border-slate-200/90 hover:border-[#C8A96A]/60 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                {/* Icon Header */}
                <div className="w-12 h-12 rounded-2xl bg-[#0F172A] border border-[#C8A96A]/40 flex items-center justify-center mb-6 shadow-md group-hover:scale-105 transition-transform">
                  {getIcon(service.iconName)}
                </div>

                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#C8A96A] font-display">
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
                  <ArrowRight className="w-3.5 h-3.5 text-[#C8A96A] group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Revenue & ROI Conversion Calculator */}
        <div className="bg-[#0F172A] text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden border border-slate-800">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#C8A96A]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 text-[#C8A96A] text-xs font-bold uppercase tracking-widest border border-slate-700 mb-3">
              <Calculator className="w-3.5 h-3.5" />
              Interactive ROI Estimator
            </div>
            <h3 className="text-2xl sm:text-4xl font-extrabold font-display text-white">
              Calculate Your Revenue Growth Potential
            </h3>
            <p className="text-sm sm:text-base text-slate-300 mt-2">
              See what a high-converting Apex website design can unlock for your monthly bottom line.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Input Controls */}
            <div className="space-y-6 bg-slate-900/80 p-6 rounded-2xl border border-slate-800">
              {/* Slider 1: Monthly Traffic */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Monthly Website Traffic
                  </label>
                  <span className="text-sm font-bold text-[#C8A96A] font-mono">
                    {monthlyTraffic.toLocaleString()} visitors
                  </span>
                </div>
                <input
                  type="range"
                  min="500"
                  max="50000"
                  step="500"
                  value={monthlyTraffic}
                  onChange={(e) => setMonthlyTraffic(Number(e.target.value))}
                  className="w-full accent-[#C8A96A] cursor-pointer"
                />
              </div>

              {/* Slider 2: Current Conversion Rate */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Current Conversion Rate
                  </label>
                  <span className="text-sm font-bold text-[#C8A96A] font-mono">
                    {currentConversionRate}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="4.0"
                  step="0.1"
                  value={currentConversionRate}
                  onChange={(e) => setCurrentConversionRate(Number(e.target.value))}
                  className="w-full accent-[#C8A96A] cursor-pointer"
                />
              </div>

              {/* Slider 3: Average Client Deal Value */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Avg Client Deal Value ($)
                  </label>
                  <span className="text-sm font-bold text-[#C8A96A] font-mono">
                    ${avgDealValue.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min="1000"
                  max="30000"
                  step="500"
                  value={avgDealValue}
                  onChange={(e) => setAvgDealValue(Number(e.target.value))}
                  className="w-full accent-[#C8A96A] cursor-pointer"
                />
              </div>
            </div>

            {/* Results Display */}
            <div className="bg-gradient-to-br from-[#1E293B] to-[#0F172A] p-8 rounded-2xl border border-[#C8A96A]/40 text-center space-y-6 shadow-xl relative">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A] block">
                  Projected Annual Revenue Lift
                </span>
                <span className="text-4xl sm:text-5xl font-extrabold font-display text-white gold-gradient-text block mt-1">
                  +${annualRevenueLift.toLocaleString()}
                </span>
                <span className="text-xs text-slate-400 block mt-1">
                  (+${monthlyRevenueLift.toLocaleString()} per month)
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-800 text-xs text-left">
                <div className="p-3 bg-slate-900 rounded-xl">
                  <span className="text-slate-400 block text-[10px] uppercase">Current Leads/Mo</span>
                  <span className="text-base font-bold text-slate-200">{currentLeads} leads</span>
                </div>
                <div className="p-3 bg-slate-900 rounded-xl">
                  <span className="text-[#C8A96A] block text-[10px] uppercase font-bold">Apex Redesign Leads</span>
                  <span className="text-base font-bold text-emerald-400">{estimatedLeads} leads</span>
                </div>
              </div>

              <button
                onClick={() => onOpenConsultation('ROI Conversion Redesign')}
                className="w-full py-3.5 px-6 text-xs font-bold uppercase tracking-widest text-slate-900 bg-[#C8A96A] hover:bg-amber-300 rounded-full shadow-lg transition-transform hover:scale-102 flex items-center justify-center gap-2"
              >
                <span>Unlock This Revenue Potential</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
