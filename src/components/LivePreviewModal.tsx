import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';
import { X, Laptop, Tablet, Smartphone, ExternalLink, ArrowRight, CheckCircle, Sparkles, Star } from 'lucide-react';

interface LivePreviewModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenConsultation: () => void;
}

export const LivePreviewModal: React.FC<LivePreviewModalProps> = ({
  project,
  onClose,
  onOpenConsultation,
}) => {
  if (!project) return null;

  const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [submittedForm, setSubmittedForm] = useState<boolean>(false);

  const getContainerWidth = () => {
    switch (device) {
      case 'desktop':
        return 'w-full max-w-6xl';
      case 'tablet':
        return 'w-[768px] max-w-full';
      case 'mobile':
        return 'w-[375px] max-w-full';
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex flex-col bg-slate-950/95 backdrop-blur-xl text-white">
        {/* Top Control Header */}
        <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-[#C8A96A] inline-block animate-pulse" />
            <div>
              <h3 className="text-sm font-bold text-white font-display flex items-center gap-2">
                {project.title}
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-800 text-[#C8A96A] border border-slate-700 uppercase">
                  Interactive Demo
                </span>
              </h3>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Industry: {project.industry} | Designed by Apex Studio
              </p>
            </div>
          </div>

          {/* Viewport Device Switcher */}
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-full border border-slate-800">
            <button
              onClick={() => setDevice('desktop')}
              className={`p-1.5 rounded-full text-xs transition-colors ${
                device === 'desktop' ? 'bg-[#0F172A] text-[#C8A96A] shadow' : 'text-slate-400 hover:text-white'
              }`}
              title="Desktop View"
            >
              <Laptop className="w-4 h-4" />
            </button>
            <button
              onClick={() => setDevice('tablet')}
              className={`p-1.5 rounded-full text-xs transition-colors ${
                device === 'tablet' ? 'bg-[#0F172A] text-[#C8A96A] shadow' : 'text-slate-400 hover:text-white'
              }`}
              title="Tablet View"
            >
              <Tablet className="w-4 h-4" />
            </button>
            <button
              onClick={() => setDevice('mobile')}
              className={`p-1.5 rounded-full text-xs transition-colors ${
                device === 'mobile' ? 'bg-[#0F172A] text-[#C8A96A] shadow' : 'text-slate-400 hover:text-white'
              }`}
              title="Mobile View"
            >
              <Smartphone className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-white bg-blue-600 hover:bg-blue-500 rounded-full shadow transition-all flex items-center gap-1.5"
              >
                <span>Open Live Vercel Site</span>
                <ExternalLink className="w-3.5 h-3.5 text-white" />
              </a>
            )}

            <button
              onClick={() => {
                onClose();
                onOpenConsultation();
              }}
              className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-900 bg-[#C8A96A] hover:bg-amber-300 rounded-full shadow transition-all hidden sm:flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Build My Website
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
              aria-label="Exit preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Viewport Simulation Stage */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 flex justify-center items-start bg-slate-950">
          <motion.div
            layout
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className={`${getContainerWidth()} bg-white text-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-slate-800 transition-all duration-300 my-auto`}
          >
            {/* Simulated Website Navigation Bar */}
            <div className="px-6 py-3 bg-[#0F172A] text-white flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="text-xs font-mono text-slate-300 ml-2">
                  {project.liveUrl || `https://${project.id}.apexstudio.agency`}
                </span>
              </div>

              <div className="flex items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-[#C8A96A] hover:underline flex items-center gap-1"
                  >
                    Launch <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                <button
                  onClick={() => setSubmittedForm(true)}
                  className="px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-900 rounded-full bg-[#C8A96A] hover:bg-amber-300 transition-colors"
                >
                  {project.demoContent.ctaText}
                </button>
              </div>
            </div>

            {/* Embedded Live Iframe or Fallback Interactive Stage */}
            {project.liveUrl ? (
              <div className="w-full h-[650px] relative bg-slate-900">
                <iframe
                  src={project.liveUrl}
                  title={project.title}
                  className="w-full h-full border-0"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                />
              </div>
            ) : (
              <>
                {/* Simulated Hero Section */}
                <div className="relative p-8 md:p-12 text-white overflow-hidden bg-slate-950 min-h-[400px] flex flex-col justify-center">
                  <img
                    src={project.heroImage}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover opacity-30"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />

                  <div className="relative z-10 max-w-2xl space-y-4">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A] font-display">
                      {project.industry} Flagship Experience
                    </span>
                    <h1 className="text-3xl md:text-5xl font-extrabold font-display leading-tight text-white">
                      {project.demoContent.heroTitle}
                    </h1>
                    <p className="text-sm md:text-base text-slate-300 leading-relaxed font-sans-body">
                      {project.demoContent.heroSubtitle}
                    </p>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <button
                        onClick={() => setSubmittedForm(true)}
                        className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-slate-900 bg-[#C8A96A] hover:bg-amber-300 rounded-full shadow-lg transition-transform hover:scale-105 flex items-center gap-2"
                      >
                        <span>{project.demoContent.ctaText}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => setSubmittedForm(true)}
                        className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-slate-900/80 border border-slate-700 hover:bg-slate-800 rounded-full transition-colors"
                      >
                        {project.demoContent.secondaryText}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Simulated Section Cards */}
                <div className="p-8 bg-slate-50 space-y-6">
                  <h3 className="text-lg font-bold font-display text-[#0F172A] border-b pb-2 border-slate-200">
                    Core Service Pillars
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {project.demoContent.sections.map((sec, idx) => (
                      <div key={idx} className="p-5 bg-white rounded-xl border border-slate-200 shadow-sm">
                        <h4 className="font-bold text-sm text-[#0F172A] mb-2 font-display">
                          {sec.title}
                        </h4>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {sec.content}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

              {/* Interactive Booking Simulator Box */}
              <div className="p-6 bg-[#0F172A] text-white rounded-2xl relative overflow-hidden border border-slate-800">
                {submittedForm ? (
                  <div className="text-center py-6 space-y-2 animate-in fade-in">
                    <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto" />
                    <h4 className="text-xl font-bold font-display text-white">
                      Reservation Request Received!
                    </h4>
                    <p className="text-xs text-slate-300 max-w-md mx-auto">
                      This simulates the instant lead capture flow built for {project.clientName}. It routes directly into CRM with automated SMS confirmation.
                    </p>
                    <button
                      onClick={() => setSubmittedForm(false)}
                      className="mt-2 text-xs font-semibold text-[#C8A96A] underline"
                    >
                      Test Again
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A]">
                        High-Converting Conversion Trigger
                      </span>
                      <h4 className="text-lg font-bold font-display text-white mt-1">
                        Test The Direct Reservation & Lead Capture Flow
                      </h4>
                      <p className="text-xs text-slate-300 mt-1 max-w-lg">
                        Click below to simulate how prospective clients take immediate financial or booking action on this website.
                      </p>
                    </div>

                    <button
                      onClick={() => setSubmittedForm(true)}
                      className="px-6 py-3 text-xs font-bold uppercase tracking-widest text-slate-900 bg-[#C8A96A] hover:bg-amber-300 rounded-full shadow-lg shrink-0 transition-transform hover:scale-105"
                    >
                      Simulate Direct Conversion
                    </button>
                  </div>
                )}
              </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
