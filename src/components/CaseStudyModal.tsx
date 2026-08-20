import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';
import { X, CheckCircle2, TrendingUp, ShieldCheck, ArrowRight, ExternalLink, Quote, Sparkles } from 'lucide-react';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenLivePreview: (project: Project) => void;
  onOpenConsultation: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  onOpenLivePreview,
  onOpenConsultation,
}) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto bg-slate-950/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.4 }}
          className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[90vh] flex flex-col"
        >
          {/* Modal Header */}
          <div className="p-6 md:p-8 bg-[#0F172A] text-white relative shrink-0">
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-full bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-3">
              <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-[#6B8050] bg-[#6B8050]/10 border border-[#6B8050]/30">
                {project.industry} Case Study
              </span>
              <span className="text-xs text-slate-400">Client: {project.clientName}</span>
            </div>

            <h2 className="text-2xl md:text-4xl font-extrabold font-display tracking-tight text-white">
              {project.title}
            </h2>
            <p className="text-sm md:text-base text-slate-300 mt-2 max-w-2xl font-sans-body">
              {project.tagline}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#1C2513] bg-white hover:bg-slate-100 rounded-full shadow-lg transition-all flex items-center gap-2"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Visit Live Vercel App
                </a>
              )}

              <button
                onClick={() => {
                  onClose();
                  onOpenLivePreview(project);
                }}
                className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#6B8050] hover:bg-[#7D945F] rounded-full shadow transition-all flex items-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Launch Interactive Simulator
              </button>

              <button
                onClick={() => {
                  onClose();
                  onOpenConsultation();
                }}
                className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-slate-800 hover:bg-slate-700 rounded-full border border-slate-700 transition-all flex items-center gap-2"
              >
                <ArrowRight className="w-3.5 h-3.5 text-[#6B8050]" />
                Build Similar Website
              </button>
            </div>
          </div>

          {/* Modal Scrollable Body */}
          <div className="p-6 md:p-8 overflow-y-auto space-y-8 divide-y divide-slate-100">
            {/* Key Metrics Banner */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              {project.metrics.map((metric, idx) => (
                <div key={idx} className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 text-center">
                  <span className="text-2xl md:text-3xl font-extrabold font-display text-[#0F172A] block">
                    {metric.value}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#6B8050] block mt-1">
                    {metric.label}
                  </span>
                  <span className="text-[11px] text-slate-500 block mt-0.5">
                    {metric.subtext}
                  </span>
                </div>
              ))}
            </div>

            {/* Challenge vs Solution */}
            <div className="pt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-rose-700 font-bold text-xs uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-rose-600" />
                  The Business Challenge
                </div>
                <p className="text-sm text-slate-700 leading-relaxed font-sans-body">
                  {project.challenge}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-emerald-600" />
                  The Strategic Solution
                </div>
                <p className="text-sm text-slate-700 leading-relaxed font-sans-body">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Conversion Tactics */}
            <div className="pt-8 space-y-4">
              <h3 className="text-lg font-bold font-display text-[#0F172A] flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#6B8050]" />
                High-Converting UX Architecture
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {project.conversionStrategy.map((strategy, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-700 font-medium leading-relaxed">
                      {strategy}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Client Testimonial Quote */}
            <div className="pt-8 bg-slate-900 text-white p-6 rounded-2xl relative overflow-hidden">
              <Quote className="w-12 h-12 text-[#6B8050]/20 absolute top-4 right-4" />
              <p className="text-base md:text-lg italic font-serif-luxury text-slate-200 relative z-10">
                "{project.clientQuote.quote}"
              </p>
              <div className="mt-4 flex items-center gap-3 relative z-10">
                <img
                  src={project.clientQuote.avatar}
                  alt={project.clientQuote.author}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border border-[#6B8050]"
                />
                <div>
                  <span className="block text-xs font-bold text-white font-display">
                    {project.clientQuote.author}
                  </span>
                  <span className="block text-[11px] text-[#6B8050]">
                    {project.clientQuote.role}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="p-6 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
            <span className="text-xs font-semibold text-slate-600">
              Ready to elevate your business with an award-winning web design?
            </span>
            <button
              onClick={() => {
                onClose();
                onOpenConsultation();
              }}
              className="w-full sm:w-auto px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#0F172A] hover:bg-slate-800 rounded-full shadow transition-all flex items-center justify-center gap-2"
            >
              <span>Schedule Strategy Call</span>
              <ArrowRight className="w-4 h-4 text-[#6B8050]" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
