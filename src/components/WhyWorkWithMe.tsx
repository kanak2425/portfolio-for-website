import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Sparkles, ShieldCheck, Zap, Gauge, Search, Smartphone, Award, Trophy, CheckCircle2 } from 'lucide-react';

interface CounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
}

const CountUp: React.FC<CounterProps> = ({ end, suffix = '', prefix = '' }) => {
  const [count, setCount] = useState<number>(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000;
    const stepTime = 30;
    const steps = duration / stepTime;
    const increment = end / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, end]);

  return (
    <span ref={ref} className="font-display font-extrabold text-3xl sm:text-5xl text-[#0F172A]">
      {prefix}{count}{suffix}
    </span>
  );
};

interface WhyWorkWithMeProps {
  onOpenConsultation: () => void;
}

export const WhyWorkWithMe: React.FC<WhyWorkWithMeProps> = ({ onOpenConsultation }) => {
  const statsList = [
    {
      label: '10+ Premium Designs',
      number: 10,
      suffix: '+',
      description: 'Bespoke, award-winning flagship concepts',
      icon: <Award className="w-6 h-6 text-[#C8A96A]" />,
    },
    {
      label: '100% Responsive',
      number: 100,
      suffix: '%',
      description: 'Fluid touch ergonomics across all devices',
      icon: <Smartphone className="w-6 h-6 text-[#C8A96A]" />,
    },
    {
      label: 'Lightning Fast Performance',
      number: 99,
      suffix: '/100',
      description: 'Google Lighthouse page speed rating',
      icon: <Zap className="w-6 h-6 text-[#C8A96A]" />,
    },
    {
      label: 'SEO Ready',
      number: 100,
      suffix: '%',
      description: 'Structured schema data & technical markup',
      icon: <Search className="w-6 h-6 text-[#C8A96A]" />,
    },
    {
      label: 'Modern Animations',
      number: 60,
      suffix: ' FPS',
      description: 'GSAP & WebGL hardware-accelerated interactions',
      icon: <Sparkles className="w-6 h-6 text-[#C8A96A]" />,
    },
    {
      label: 'Conversion Focused',
      number: 3.4,
      suffix: 'x',
      description: 'Average client conversion rate multiplication',
      icon: <Trophy className="w-6 h-6 text-[#C8A96A]" />,
    },
    {
      label: 'Premium User Experience',
      number: 99.8,
      suffix: '%',
      description: 'Client approval & post-launch satisfaction',
      icon: <ShieldCheck className="w-6 h-6 text-[#C8A96A]" />,
    },
  ];

  return (
    <section className="py-24 bg-[#FAFAFA] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-200 text-xs font-bold uppercase tracking-widest text-[#0F172A] mb-3">
            <Trophy className="w-3.5 h-3.5 text-[#C8A96A]" />
            Uncompromising Quality
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-[#0F172A] tracking-tight">
            Why Ambitious Brands <br className="hidden sm:inline" />
            <span className="gold-gradient-text italic font-serif-luxury font-normal">
              Choose Apex Studio.
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 font-sans-body">
            I don't build generic template sites. I engineer high-performing digital flagships designed to position your business at the absolute top of your industry.
          </p>
        </div>

        {/* Animated Statistics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {statsList.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-panel p-6 rounded-3xl border border-slate-200/80 hover:border-[#C8A96A]/60 shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#0F172A] border border-[#C8A96A]/30 flex items-center justify-center mb-4 shadow-sm">
                {stat.icon}
              </div>

              <div className="mb-2">
                <CountUp end={stat.number} suffix={stat.suffix} />
              </div>

              <h3 className="text-base font-bold font-display text-[#0F172A] mb-1">
                {stat.label}
              </h3>
              <p className="text-xs text-slate-500 font-sans-body leading-relaxed">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Comparison Table (Freelancer vs Typical Agency vs Apex) */}
        <div className="glass-panel p-8 rounded-3xl border border-slate-200/90 shadow-xl max-w-4xl mx-auto overflow-x-auto">
          <h3 className="text-xl font-bold font-display text-[#0F172A] mb-6 text-center">
            How Apex Compares To Traditional Options
          </h3>

          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-bold uppercase text-slate-400">
                <th className="py-3 px-4">Feature / Standard</th>
                <th className="py-3 px-4">Generic Freelancer</th>
                <th className="py-3 px-4">Large Bloated Agency</th>
                <th className="py-3 px-4 text-[#C8A96A] bg-[#0F172A] rounded-t-xl">Apex Studio</th>
              </tr>
            </thead>
            <tbody className="text-xs text-slate-700 font-medium divide-y divide-slate-100">
              <tr>
                <td className="py-3.5 px-4 font-semibold text-[#0F172A]">Direct Founder Communication</td>
                <td className="py-3.5 px-4 text-slate-500">Hit or miss</td>
                <td className="py-3.5 px-4 text-slate-500">Passed to junior reps</td>
                <td className="py-3.5 px-4 text-emerald-600 font-bold bg-[#0F172A]/5">✓ 100% Direct access</td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-[#0F172A]">Conversion-First Copy & Strategy</td>
                <td className="py-3.5 px-4 text-slate-500">Not included</td>
                <td className="py-3.5 px-4 text-slate-500">Expensive add-on</td>
                <td className="py-3.5 px-4 text-emerald-600 font-bold bg-[#0F172A]/5">✓ Built into core process</td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-[#0F172A]">Awwwards-Level Custom 3D & UX</td>
                <td className="py-3.5 px-4 text-slate-500">Uses cheap templates</td>
                <td className="py-3.5 px-4 text-slate-500">$50k+ entry price</td>
                <td className="py-3.5 px-4 text-emerald-600 font-bold bg-[#0F172A]/5">✓ High-end luxury craftsmanship</td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-[#0F172A]">Page Speed Guarantee</td>
                <td className="py-3.5 px-4 text-slate-500">Slow (40-60/100)</td>
                <td className="py-3.5 px-4 text-slate-500">Average (65-80/100)</td>
                <td className="py-3.5 px-4 text-emerald-600 font-bold bg-[#0F172A]/5">✓ Guaranteed 95-100/100</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
