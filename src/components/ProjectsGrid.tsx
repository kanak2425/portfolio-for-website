import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Project } from '../types';
import { ExternalLink, Eye, ArrowUpRight, CheckCircle2, Smartphone, Monitor, Sparkles } from 'lucide-react';

interface ProjectsGridProps {
  projects: Project[];
  onOpenCaseStudy: (project: Project) => void;
  onOpenLivePreview: (project: Project) => void;
}

export const ProjectsGrid: React.FC<ProjectsGridProps> = ({
  projects,
  onOpenCaseStudy,
  onOpenLivePreview,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Hospitality', 'Travel', 'Medical', 'Real Estate', 'Sports', 'Arts', 'Luxury Services'];

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-xs font-bold uppercase tracking-widest text-[#0F172A] mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#C8A96A]" />
              Featured Flagship Works
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-[#0F172A] tracking-tight">
              Awwwards-Quality <br className="hidden sm:inline" />
              <span className="gold-gradient-text italic font-serif-luxury font-normal">
                Case Studies & Concepts.
              </span>
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all ${
                  selectedCategory === category
                    ? 'bg-[#0F172A] text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* 8 Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="group glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200/90 hover:border-[#C8A96A]/60 shadow-lg hover:shadow-2xl transition-all duration-500 flex flex-col justify-between"
            >
              <div>
                {/* Device Showcase Stage (Desktop Mockup + Mobile Overlay) */}
                <div className="relative rounded-2xl overflow-hidden bg-slate-950 mb-6 aspect-[16/10] border border-slate-800 shadow-md group-hover:shadow-2xl transition-all">
                  {/* Desktop Screen Image */}
                  <img
                    src={project.heroImage}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                  />

                  {/* Top Bar Mockup Chrome */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between px-3 py-1.5 bg-slate-950/80 backdrop-blur-md rounded-lg border border-slate-800 text-[11px] font-mono text-slate-300">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-red-400" />
                      <span className="w-2 h-2 rounded-full bg-amber-400" />
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    </div>
                    <span className="truncate max-w-[180px] sm:max-w-none text-slate-400">
                      {project.liveUrl || `https://${project.id}.apexstudio.agency`}
                    </span>
                    <span className="text-[10px] uppercase tracking-widest text-[#C8A96A] font-bold">
                      {project.category}
                    </span>
                  </div>

                  {/* Floating Mobile Device Overlay Mockup */}
                  <div className="absolute bottom-3 right-3 w-28 sm:w-36 aspect-[9/18] rounded-xl overflow-hidden border-2 border-slate-800 shadow-2xl hidden sm:block group-hover:scale-105 transition-transform duration-500">
                    <img
                      src={project.mobileImage}
                      alt={`${project.title} Mobile View`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Hover Actions Quick Bar */}
                  <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 p-4">
                    <button
                      onClick={() => onOpenCaseStudy(project)}
                      className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-900 bg-[#C8A96A] hover:bg-amber-300 rounded-full shadow-lg transition-transform hover:scale-105 flex items-center gap-2"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      View Case Study
                    </button>

                    <button
                      onClick={() => onOpenLivePreview(project)}
                      className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-slate-900/90 hover:bg-slate-900 rounded-full shadow-lg border border-slate-700 transition-transform hover:scale-105 flex items-center gap-2"
                    >
                      <Monitor className="w-3.5 h-3.5 text-[#C8A96A]" />
                      Interactive Demo
                    </button>
                  </div>
                </div>

                {/* Project Header Meta */}
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A] font-display">
                    {project.industry}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    Client: {project.clientName}
                  </span>
                </div>

                {/* Project Title & Tagline */}
                <h3 className="text-2xl font-bold text-[#0F172A] font-display mb-2 group-hover:text-[#2563EB] transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-600 font-sans-body mb-4 leading-relaxed">
                  {project.tagline}
                </p>

                {/* Metrics Highlight Pills */}
                <div className="grid grid-cols-3 gap-2 mb-6 bg-slate-50 p-3 rounded-2xl border border-slate-200/80">
                  {project.metrics.map((m, idx) => (
                    <div key={idx} className="text-center">
                      <span className="block text-sm sm:text-base font-extrabold text-[#0F172A] font-display">
                        {m.value}
                      </span>
                      <span className="block text-[10px] font-semibold text-slate-500 uppercase tracking-tight">
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Key Features List */}
                <div className="space-y-1.5 mb-6">
                  {project.keyFeatures.slice(0, 3).map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span className="truncate">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer Action Buttons */}
              <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between gap-3">
                <button
                  onClick={() => onOpenCaseStudy(project)}
                  className="text-xs font-bold uppercase tracking-wider text-[#0F172A] hover:text-[#2563EB] flex items-center gap-1.5 group/btn"
                >
                  <span>Read Case Study</span>
                  <ArrowUpRight className="w-4 h-4 text-[#C8A96A] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </button>

                <div className="flex items-center gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-800 bg-amber-100 hover:bg-[#C8A96A] hover:text-slate-900 rounded-full transition-colors flex items-center gap-1"
                      title="Open Live Deployed Site in New Tab"
                    >
                      <span>Live Site</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  <button
                    onClick={() => onOpenLivePreview(project)}
                    className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-white bg-[#0F172A] hover:bg-slate-800 rounded-full shadow transition-all flex items-center gap-1.5"
                  >
                    <span>Simulator</span>
                    <Monitor className="w-3 h-3 text-[#C8A96A]" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
