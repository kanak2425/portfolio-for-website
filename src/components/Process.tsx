import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ProcessStep } from '../types';
import { Search, Compass, Palette, Code, Zap, Rocket, ShieldCheck, CheckCircle2, Sparkles } from 'lucide-react';

interface ProcessProps {
  steps: ProcessStep[];
  onOpenConsultation: () => void;
}

export const Process: React.FC<ProcessProps> = ({ steps, onOpenConsultation }) => {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Search':
        return <Search className="w-5 h-5 text-[#6B8050]" />;
      case 'Compass':
        return <Compass className="w-5 h-5 text-[#6B8050]" />;
      case 'Palette':
        return <Palette className="w-5 h-5 text-[#6B8050]" />;
      case 'Code':
        return <Code className="w-5 h-5 text-[#6B8050]" />;
      case 'Zap':
        return <Zap className="w-5 h-5 text-[#6B8050]" />;
      case 'Rocket':
        return <Rocket className="w-5 h-5 text-[#6B8050]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-[#6B8050]" />;
      default:
        return <Search className="w-5 h-5 text-[#6B8050]" />;
    }
  };

  return (
    <section id="process" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-xs font-bold uppercase tracking-widest text-[#0F172A] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#6B8050]" />
            The Agency Blueprint
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-[#0F172A] tracking-tight">
            An Award-Winning Process <br className="hidden sm:inline" />
            <span className="gold-gradient-text italic font-serif-luxury font-normal">
              Engineered For Perfection.
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 font-sans-body">
            From initial positioning strategy to launch day and beyond, every milestone is executed with surgical precision.
          </p>
        </div>

        {/* Horizontal Timeline Bar on Desktop */}
        <div className="hidden lg:block mb-12 relative">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 -translate-y-1/2 z-0" />

          <div className="grid grid-cols-7 gap-2 relative z-10">
            {steps.map((step, idx) => {
              const isActive = activeStepIndex === idx;
              return (
                <button
                  key={step.number}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`group flex flex-col items-center text-center p-3 rounded-2xl transition-all ${
                    isActive ? 'scale-105' : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-display font-extrabold text-sm mb-2 shadow-md transition-all ${
                      isActive
                        ? 'bg-[#0F172A] text-[#6B8050] border-2 border-[#6B8050] ring-4 ring-[#6B8050]/20'
                        : 'bg-white text-slate-700 border border-slate-300'
                    }`}
                  >
                    {step.number}
                  </div>
                  <span className={`text-xs font-bold font-display truncate max-w-full ${isActive ? 'text-[#0F172A]' : 'text-slate-500'}`}>
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Highlight Showcase Card */}
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-slate-200/90 shadow-xl max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-200">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#0F172A] border border-[#6B8050]/50 flex items-center justify-center shadow-lg">
                {getIcon(steps[activeStepIndex].icon)}
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#6B8050] font-display">
                  Phase {steps[activeStepIndex].number} of 07
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold font-display text-[#0F172A]">
                  {steps[activeStepIndex].title}
                </h3>
              </div>
            </div>

            <span className="px-4 py-1.5 rounded-full text-xs font-bold text-slate-800 bg-slate-100 border border-slate-200">
              Phase Artifact: <span className="text-[#2563EB]">{steps[activeStepIndex].output}</span>
            </span>
          </div>

          <p className="text-base text-slate-700 leading-relaxed font-sans-body mb-8">
            {steps[activeStepIndex].description}
          </p>

          <div className="space-y-3 mb-8">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Deliverables & Verification Steps
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {steps[activeStepIndex].details.map((detail, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-800 font-medium">{detail}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
            <div className="flex gap-2">
              <button
                disabled={activeStepIndex === 0}
                onClick={() => setActiveStepIndex(Math.max(0, activeStepIndex - 1))}
                className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-[#0F172A] disabled:opacity-30 disabled:pointer-events-none"
              >
                ← Previous Step
              </button>
              <button
                disabled={activeStepIndex === steps.length - 1}
                onClick={() => setActiveStepIndex(Math.min(steps.length - 1, activeStepIndex + 1))}
                className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#2563EB] hover:underline disabled:opacity-30 disabled:pointer-events-none font-bold"
              >
                Next Step →
              </button>
            </div>

            <button
              onClick={onOpenConsultation}
              className="px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-white bg-[#0F172A] hover:bg-slate-800 rounded-full shadow transition-all"
            >
              Start Phase 01 Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
