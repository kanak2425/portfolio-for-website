import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, ShieldCheck, Globe, Volume2, VolumeX, Zap, Radio } from 'lucide-react';
import { soundFX } from '../lib/soundFx';

interface CinematicOpeningProps {
  onComplete: () => void;
  isReplay?: boolean;
}

const FEATURED_BRANDS = [
  { name: 'Verdant Cove', tag: 'Resort' },
  { name: 'Apex Shine', tag: 'Luxury Detailing' },
  { name: 'Augusta Crest', tag: 'Golf Academy' },
  { name: 'Aurelia Escapes', tag: 'Luxury Travel' },
  { name: 'Bushido BJJ', tag: 'Executive Fitness' },
  { name: 'PawLuxe Spa', tag: 'Pet Care' },
  { name: 'PulseCast', tag: 'Podcast Studio' },
  { name: 'Aura Luxe', tag: 'Cosmetic Surgery' },
];

export const CinematicOpening: React.FC<CinematicOpeningProps> = ({ onComplete }) => {
  const [step, setStep] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Play initial golden chime sound
  useEffect(() => {
    soundFX.playGoldenChime();
    soundFX.playAmbientSwell();

    // Step 0 -> Step 1 (1.8s)
    const timer1 = setTimeout(() => {
      setStep(1);
      soundFX.playWhoosh();
    }, 1800);

    // Step 1 -> Step 2 (4.2s)
    const timer2 = setTimeout(() => {
      setStep(2);
      soundFX.playWhoosh();
    }, 4200);

    // Step 2 -> Step 3: Transition to main site (7.2s)
    const timer3 = setTimeout(() => {
      setStep(3);
      setIsFinished(true);
      soundFX.playResolution();
      setTimeout(onComplete, 800);
    }, 7200);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onComplete]);

  // Particle Canvas Animation VFX
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Create 45 ambient floating gold dust particles
    const particles = Array.from({ length: 45 }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2.2 + 0.6,
      speedY: -(Math.random() * 0.6 + 0.2),
      speedX: (Math.random() - 0.5) * 0.4,
      opacity: Math.random() * 0.7 + 0.2,
      pulseSpeed: Math.random() * 0.02 + 0.01,
      color: Math.random() > 0.3 ? '#C8A96A' : '#FFFFFF',
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.opacity += Math.sin(Date.now() * p.pulseSpeed) * 0.005;

        if (p.y < -10) p.y = height + 10;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0.1, Math.min(0.9, p.opacity));
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#C8A96A';
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleToggleSound = () => {
    const muted = soundFX.toggleMute();
    setIsMuted(muted);
    if (!muted) {
      soundFX.playClick();
    }
  };

  const handleSkip = () => {
    soundFX.playClick();
    soundFX.playResolution();
    setIsFinished(true);
    setTimeout(onComplete, 300);
  };

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05, filter: 'blur(12px)' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070B14] text-white overflow-hidden select-none"
        >
          {/* Particle VFX Canvas */}
          <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />

          {/* Ambient Glow Gradient VFX Background */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(200,169,106,0.18),transparent_75%)] pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(37,99,235,0.12),transparent_60%)] pointer-events-none" />

          {/* Grid line texture overlay */}
          <div className="absolute inset-0 opacity-15 pointer-events-none subtle-grid" />

          {/* Horizontal Lens Flare Laser Sweep Effect */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '200%' }}
            transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 1, ease: 'easeInOut' }}
            className="absolute top-1/2 left-0 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#C8A96A] to-transparent shadow-[0_0_15px_#C8A96A] opacity-60 pointer-events-none"
          />

          {/* 3D Floating Geometrical Orbs */}
          <motion.div
            animate={{
              y: [0, -25, 0],
              rotate: [0, 15, 0],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/4 left-12 w-28 h-28 rounded-3xl bg-gradient-to-tr from-[#C8A96A]/20 via-[#C8A96A]/5 to-transparent border border-[#C8A96A]/30 backdrop-blur-xl pointer-events-none shadow-2xl hidden md:block"
          />

          <motion.div
            animate={{
              y: [0, 30, 0],
              rotate: [0, -20, 0],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-1/4 right-14 w-36 h-36 rounded-full bg-gradient-to-br from-blue-500/15 via-amber-500/10 to-transparent border border-slate-700/60 backdrop-blur-xl pointer-events-none shadow-2xl hidden md:block"
          />

          {/* Sound Controls Button (Top Left) */}
          <button
            onClick={handleToggleSound}
            className="absolute top-8 left-8 z-50 flex items-center gap-2.5 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-slate-300 hover:text-white border border-slate-700/80 rounded-full bg-slate-900/80 backdrop-blur-md transition-all hover:border-[#C8A96A] shadow-xl group"
          >
            {isMuted ? (
              <>
                <VolumeX className="w-4 h-4 text-rose-400" />
                <span className="hidden sm:inline">Sound: OFF</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4 text-[#C8A96A] animate-pulse" />
                <span className="hidden sm:inline">Sound: ON</span>
                {/* Audio Equalizer Bars Animation */}
                <div className="flex items-end gap-0.5 h-3 ml-1">
                  <span className="w-0.5 bg-[#C8A96A] animate-[ping_1s_infinite_0.1s] h-full" />
                  <span className="w-0.5 bg-[#C8A96A] animate-[ping_1.2s_infinite_0.3s] h-2/3" />
                  <span className="w-0.5 bg-[#C8A96A] animate-[ping_0.8s_infinite_0.2s] h-5/6" />
                </div>
              </>
            )}
          </button>

          {/* Skip / Enter Studio Button (Top Right) */}
          <button
            onClick={handleSkip}
            className="absolute top-8 right-8 z-50 flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-slate-300 hover:text-white border border-slate-700/80 rounded-full bg-slate-900/80 backdrop-blur-md transition-all hover:border-[#C8A96A] hover:scale-105 shadow-xl group"
          >
            Enter Studio
            <ArrowRight className="w-3.5 h-3.5 text-[#C8A96A] group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Center Stage Container */}
          <div className="relative z-10 max-w-4xl px-6 text-center flex flex-col items-center">
            {/* Logo Emblem Reveal with Glowing Shockwave VFX Ring */}
            <motion.div
              initial={{ scale: 0.7, opacity: 0, y: 25 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6 relative"
            >
              {/* Expanding Shockwave Ring VFX */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0.8 }}
                animate={{ scale: 2.2, opacity: 0 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                className="absolute inset-0 rounded-2xl border-2 border-[#C8A96A]/60 pointer-events-none"
              />

              <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-gradient-to-br from-[#1E293B] via-[#0F172A] to-[#070B14] border border-[#C8A96A]/50 flex items-center justify-center shadow-[0_0_40px_rgba(200,169,106,0.3)] relative overflow-hidden group">
                <span className="font-serif-luxury text-3xl md:text-4xl font-bold text-[#C8A96A] tracking-wider z-10">
                  A
                </span>
                <Sparkles className="w-4 h-4 text-[#C8A96A] absolute top-2 right-2 opacity-90 animate-pulse z-10" />

                {/* Internal Light Sweep Sweep VFX */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </div>

              {/* Soft Golden Aura Glow */}
              <div className="absolute inset-0 rounded-2xl bg-[#C8A96A]/25 blur-2xl -z-10" />
            </motion.div>

            {/* Brand Title */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mb-6 flex items-center gap-2"
            >
              <Zap className="w-3.5 h-3.5 text-[#C8A96A]" />
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#C8A96A] font-display">
                APEX™ DIGITAL STUDIO
              </span>
            </motion.div>

            {/* Main Animated Headline Reveal */}
            <div className="min-h-[160px] flex flex-col items-center justify-center">
              {step >= 1 && step < 2 && (
                <motion.h1
                  key="headline-1"
                  initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -20, filter: 'blur(6px)' }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  className="text-3xl md:text-5xl lg:text-6xl font-extrabold font-display tracking-tight text-white leading-tight"
                >
                  Designing Websites <br className="hidden md:inline" />
                  That <span className="gold-gradient-text italic font-serif-luxury font-normal">Build Trust & Convert.</span>
                </motion.h1>
              )}

              {step >= 2 && (
                <motion.div
                  key="headline-2"
                  initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4"
                >
                  <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold font-display text-white leading-tight">
                    8 Deployed Flagship Client Websites{' '}
                    <span className="text-[#C8A96A] underline decoration-[#C8A96A]/40 underline-offset-8">
                      Ready To Explore.
                    </span>
                  </h2>

                  {/* Creative Grid Pill Badge Row */}
                  <div className="flex flex-wrap items-center justify-center gap-2 pt-3 max-w-2xl mx-auto">
                    {FEATURED_BRANDS.map((item, index) => (
                      <motion.span
                        key={item.name}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.08 * index }}
                        className="px-3 py-1 rounded-full bg-slate-900/90 border border-slate-700/80 text-[11px] font-medium text-slate-300 flex items-center gap-1.5 shadow-md hover:border-[#C8A96A]/60 transition-colors cursor-default"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C8A96A]" />
                        <span>{item.name}</span>
                        <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono">({item.tag})</span>
                      </motion.span>
                    ))}
                  </div>

                  <div className="flex items-center justify-center gap-3 pt-3 text-xs font-semibold text-slate-400">
                    <span className="flex items-center gap-1.5 text-emerald-400">
                      <ShieldCheck className="w-4 h-4" /> Live Vercel Deployments Integrated
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
                    <span className="flex items-center gap-1 text-amber-300">
                      <Globe className="w-3.5 h-3.5" /> Interactive Live View
                    </span>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Progress Bar Indicator with Golden Sparkle Light Sweep */}
            <div className="w-64 h-1.5 bg-slate-800/80 rounded-full mt-8 overflow-hidden relative border border-slate-700/50 shadow-inner">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 7.2, ease: 'linear' }}
                className="h-full bg-gradient-to-r from-[#C8A96A] via-amber-400 to-[#2563EB] relative"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

