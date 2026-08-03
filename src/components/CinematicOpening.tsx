import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { soundFX } from '../lib/soundFx';

interface CinematicOpeningProps {
  onComplete: () => void;
  isReplay?: boolean;
}

export const CinematicOpening: React.FC<CinematicOpeningProps> = ({ onComplete }) => {
  // Steps:
  // 0: Empty deep olive screen + soft spotlight + sphere emerges with golden energy circuits
  // 1: Sphere separates into floating glass fragments -> reorganizes into monogram logo
  // 2: Name fades in + Typing effect title "AI Website Designer • Premium Digital Experiences" + golden underline
  // 3: Scale down towards navigation bar & transition smoothly to hero
  const [step, setStep] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [typedTitle, setTypedTitle] = useState<string>('');
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const fullTitle = 'AI Website Designer • Premium Digital Experiences';

  // Mouse interaction for subtle 3D tilt & particle response (max 3 degrees)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Timeline choreography
  useEffect(() => {
    soundFX.playGoldenChime();

    // 0.0s - 1.8s: Sphere emerges & rotates with golden circuits
    const timer1 = setTimeout(() => {
      setStep(1); // Sphere separates into fragments & forms Logo
    }, 1800);

    // 1.8s - 3.4s: Logo formed, Name fades in + typing starts
    const timer2 = setTimeout(() => {
      setStep(2);
    }, 3400);

    // 3.4s - 5.5s: Hold title & underline animation, then transition logo toward navbar
    const timer3 = setTimeout(() => {
      setStep(3);
    }, 5500);

    // 5.5s - 6.4s: Seamless completion
    const timer4 = setTimeout(() => {
      setIsFinished(true);
      onComplete();
    }, 6400);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [onComplete]);

  // Typing effect for the title during step 2
  useEffect(() => {
    if (step === 2) {
      let index = 0;
      setTypedTitle('');
      const typeInterval = setInterval(() => {
        if (index <= fullTitle.length) {
          setTypedTitle(fullTitle.slice(0, index));
          index++;
        } else {
          clearInterval(typeInterval);
        }
      }, 32); // fast, refined typing speed
      return () => clearInterval(typeInterval);
    }
  }, [step]);

  // Subtle luxury dust particles & specks on stable deep olive background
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

    // 28 luxury dust specks (no excessive particles)
    const particles = Array.from({ length: 28 }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.8 + 0.4,
      speedY: -(Math.random() * 0.35 + 0.1),
      speedX: (Math.random() - 0.5) * 0.25,
      opacity: Math.random() * 0.6 + 0.2,
      pulseSpeed: Math.random() * 0.02 + 0.008,
      color: Math.random() > 0.4 ? '#CCDBC0' : '#FFFFFF',
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const mouseDeltaX = (mousePos.x - 0.5) * 8;
      const mouseDeltaY = (mousePos.y - 0.5) * 8;

      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX + mouseDeltaX * 0.01;
        p.opacity += Math.sin(Date.now() * p.pulseSpeed) * 0.004;

        if (p.y < -10) p.y = height + 10;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0.1, Math.min(0.85, p.opacity));
        ctx.shadowBlur = 6;
        ctx.shadowColor = '#A3BC81';
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [mousePos]);

  const handleToggleSound = () => {
    const muted = soundFX.toggleMute();
    setIsMuted(muted);
    if (!muted) {
      soundFX.playClick();
    }
  };

  const handleSkip = () => {
    soundFX.playClick();
    setIsFinished(true);
    onComplete();
  };

  // Calculate subtle 3D tilt based on cursor position (maximum 3 degrees)
  const tiltX = (0.5 - mousePos.y) * 6; // max +-3 deg
  const tiltY = (mousePos.x - 0.5) * 6; // max +-3 deg

  // Generate 18 floating glass fragments for step 1 transition
  const fragments = Array.from({ length: 18 }).map((_, i) => {
    const angle = (i / 18) * Math.PI * 2;
    const radius = 90 + (i % 3) * 35;
    return {
      id: i,
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
      rotate: (i * 45) % 360,
      size: 10 + (i % 4) * 6,
    };
  });

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02, filter: 'blur(8px)' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#38462B] text-white overflow-hidden select-none"
        >
          {/* Subtle Dust & Floating Specks Canvas */}
          <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />

          {/* Soft Cinematic Spotlight from Center */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2.2, ease: 'easeOut' }}
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(163,188,129,0.22)_0%,transparent_65%)] pointer-events-none z-0"
          />

          {/* Sound Control Button (Top Left) */}
          <button
            onClick={handleToggleSound}
            className="absolute top-8 left-8 z-50 flex items-center gap-2.5 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-[#CCDBC0] hover:text-white border border-[#A3BC81]/30 rounded-full bg-[#2D3A20]/80 backdrop-blur-md transition-all hover:border-[#A3BC81] shadow-xl group"
          >
            {isMuted ? (
              <>
                <VolumeX className="w-4 h-4 text-rose-300" />
                <span className="hidden sm:inline">Sound: OFF</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4 text-[#A3BC81] animate-pulse" />
                <span className="hidden sm:inline">Sound: ON</span>
              </>
            )}
          </button>

          {/* Skip Intro Button (Top Right) */}
          <button
            onClick={handleSkip}
            className="absolute top-8 right-8 z-50 flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#CCDBC0] hover:text-white border border-[#A3BC81]/30 rounded-full bg-[#2D3A20]/80 backdrop-blur-md transition-all hover:border-[#A3BC81] hover:scale-105 shadow-xl group"
          >
            Enter Studio
            <ArrowRight className="w-3.5 h-3.5 text-[#A3BC81] group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Center Luxury Stage with Subtle 3D Mouse Tilt (Max 3 degrees) */}
          <motion.div
            style={{
              transform: `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
              transformStyle: 'preserve-3d',
            }}
            className="relative z-10 flex flex-col items-center justify-center max-w-4xl px-6 text-center transition-transform duration-300 ease-out"
          >
            {/* STEP 0: Metallic Glass Sphere Emerging with Golden Energy Circuits */}
            {step === 0 && (
              <motion.div
                key="sphere-stage"
                initial={{ scale: 0.4, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 1.1, opacity: 0 }}
                transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex items-center justify-center"
              >
                {/* Soft bloom glow behind sphere */}
                <div className="absolute w-64 h-64 rounded-full bg-[#A3BC81]/25 blur-3xl -z-10 animate-pulse" />

                {/* Metallic Glass Sphere */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                  className="w-40 h-40 md:w-48 md:h-48 rounded-full relative overflow-hidden flex items-center justify-center border border-[#A3BC81]/40 shadow-[0_20px_50px_rgba(0,0,0,0.5),inset_0_0_30px_rgba(204,219,192,0.3)] bg-gradient-to-tr from-[#1C2513] via-[#38462B] to-[#6B8050]/60 backdrop-blur-2xl"
                >
                  {/* Highly detailed specular reflection highlight */}
                  <div className="absolute top-4 left-6 w-20 h-10 rounded-full bg-gradient-to-b from-white/40 to-transparent -rotate-45 blur-[2px]" />
                  <div className="absolute bottom-4 right-6 w-16 h-8 rounded-full bg-[#A3BC81]/20 rotate-12 blur-sm" />

                  {/* Golden energy circuits traveling across surface */}
                  <svg className="absolute inset-0 w-full h-full opacity-80" viewBox="0 0 100 100">
                    <motion.circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#CCDBC0"
                      strokeWidth="0.8"
                      strokeDasharray="15 30"
                      animate={{ strokeDashoffset: [0, 90] }}
                      transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                    />
                    <motion.circle
                      cx="50"
                      cy="50"
                      r="30"
                      fill="none"
                      stroke="#A3BC81"
                      strokeWidth="1.2"
                      strokeDasharray="25 40"
                      animate={{ strokeDashoffset: [90, 0] }}
                      transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
                    />
                    <motion.path
                      d="M 15 50 Q 50 15 85 50 Q 50 85 15 50"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="0.6"
                      strokeDasharray="10 20"
                      animate={{ strokeDashoffset: [0, -60] }}
                      transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                    />
                  </svg>
                </motion.div>
              </motion.div>
            )}

            {/* STEP 1: Glass Fragments Separating Outward & Reorganizing into Logo */}
            {step === 1 && (
              <div className="relative flex items-center justify-center w-64 h-64">
                {/* Dozens of tiny glass fragments floating outward smoothly */}
                {fragments.map((frag) => (
                  <motion.div
                    key={frag.id}
                    initial={{ x: 0, y: 0, scale: 0.2, opacity: 0, rotate: 0 }}
                    animate={{
                      x: [0, frag.x * 1.1, 0],
                      y: [0, frag.y * 1.1, 0],
                      scale: [0.3, 1, 1],
                      opacity: [0, 0.9, 0],
                      rotate: [0, frag.rotate, 0],
                    }}
                    transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      width: `${frag.size}px`,
                      height: `${frag.size}px`,
                    }}
                    className="absolute rounded-md bg-gradient-to-br from-white/50 via-[#A3BC81]/40 to-[#38462B]/80 border border-[#CCDBC0]/60 backdrop-blur-md shadow-lg"
                  />
                ))}

                {/* Gracefully reorganizing into personal logo / monogram */}
                <motion.div
                  initial={{ scale: 0.3, opacity: 0, filter: 'blur(10px)' }}
                  animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
                  transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#1C2513] via-[#2D3A20] to-[#38462B] border border-[#CCDBC0]/60 flex items-center justify-center shadow-[0_0_50px_rgba(163,188,129,0.35)] relative overflow-hidden"
                >
                  <span className="font-serif-luxury text-4xl font-bold text-white tracking-wider z-10">
                    A
                  </span>
                  <Sparkles className="w-5 h-5 text-[#CCDBC0] absolute top-2 right-2 opacity-90 animate-pulse z-10" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/15 to-transparent animate-pulse" />
                </motion.div>
              </div>
            )}

            {/* STEP 2 & 3: Logo formed, Name Fading In, Title Typing Effect, and Move to Navbar */}
            {(step === 2 || step === 3) && (
              <motion.div
                animate={
                  step === 3
                    ? {
                        y: -240,
                        scale: 0.65,
                        opacity: 0,
                      }
                    : {
                        y: 0,
                        scale: 1,
                        opacity: 1,
                      }
                }
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center justify-center"
              >
                {/* Monogram Emblem */}
                <div className="w-24 h-24 mb-6 rounded-2xl bg-gradient-to-br from-[#1C2513] via-[#2D3A20] to-[#38462B] border border-[#CCDBC0]/60 flex items-center justify-center shadow-[0_0_50px_rgba(163,188,129,0.35)] relative overflow-hidden">
                  <span className="font-serif-luxury text-4xl font-bold text-white tracking-wider z-10">
                    A
                  </span>
                  <Sparkles className="w-5 h-5 text-[#CCDBC0] absolute top-2 right-2 opacity-90 animate-pulse z-10" />
                </div>

                {/* Name fading in with premium font */}
                <motion.h1
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-display tracking-tight text-white mb-4"
                >
                  APEX STUDIO
                </motion.h1>

                {/* Typing Effect Title */}
                <div className="min-h-[32px] flex flex-col items-center justify-center">
                  <p className="text-sm md:text-lg text-[#CCDBC0] font-mono tracking-wide">
                    {typedTitle}
                    <span className="inline-block w-2 h-4 ml-1 bg-[#A3BC81] animate-pulse" />
                  </p>
                  {/* Subtle golden underline animating beneath text */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="w-48 h-[2px] bg-gradient-to-r from-transparent via-[#CCDBC0] to-transparent mt-3"
                  />
                </div>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
