"use client";

import React from "react";
import { ArrowRight, ArrowUp, Star, Sun } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function BimbinganMutlak() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section
      id="section-2"
      className="w-full relative bg-gradient-to-br from-[var(--color-guidance-gradient-start)] via-[var(--color-guidance-gradient-mid)] to-[var(--color-guidance-gradient-end)] flex flex-col md:flex-row-reverse items-center justify-center px-6 md:px-24 pt-20 overflow-hidden min-h-screen"
    >
      {/* Background Elements (Warm) */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-white/10 rounded-full blur-[100px] animate-float"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-2/3 h-2/3 bg-[var(--color-guidance-orange-deep)]/10 rounded-full blur-3xl animate-float-delayed"></div>
        {/* Sun Rays Effect */}
        <div className="absolute top-1/2 left-1/4 w-[1000px] h-[1000px] bg-gradient-to-r from-transparent via-white/5 to-transparent animate-spin-slow opacity-30 origin-center"></div>
        {/* Noise */}
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay"></div>
      </div>

      {/* Content Area (Right Side) */}
      <div className="relative z-10 w-full md:w-3/5 space-y-8 text-center md:text-left pl-0 md:pl-12 order-1 md:order-2">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 border border-white/20 backdrop-blur-md w-fit mx-auto md:mx-0 shadow-lg">
            <Sun className="text-[var(--color-guidance-yellow-soft)] w-4 h-4" />
            <span className="text-xs font-semibold text-white tracking-wide uppercase">Cahaya Kebenaran</span>
          </div>
          <h1 className="font-bold text-4xl md:text-5xl tracking-tight text-white leading-[1.1] drop-shadow-sm">Dengan Petunjuk Yang</h1>
          <h2 className="font-extrabold text-6xl md:text-8xl tracking-tighter text-white/90 leading-[1.1] drop-shadow-lg">MUTLAK</h2>
        </div>

        <p className="text-base md:text-lg text-white/95 font-medium leading-relaxed max-w-2xl mx-auto md:mx-0 drop-shadow-sm">
          Al-Qur'an dan Sunnah memberikan cahaya pengetahuan yang sempurna. Dengan bimbingan Allah, setiap keraguan menjadi kejelasan dan setiap langkah menjadi pasti.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 justify-center md:justify-start">
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white text-[var(--color-guidance-blue)] px-8 py-3.5 rounded-full text-base font-bold transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.1)] hover:shadow-[0_10px_30px_rgba(255,255,255,0.4)] hover:-translate-y-1 cursor-pointer">
            Mulai Belajar Sekarang
            <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
          </button>
        </div>
      </div>

      {/* Illustration Area (Left Side - Mirror) */}
      <div className="relative z-10 w-full md:w-2/5 flex justify-center items-end mt-8 md:mt-0 order-2 md:order-1 md:self-end">
        {/* Glow Aura */}
        <div className="absolute w-72 h-72 bg-yellow-200/30 rounded-full blur-[60px] animate-pulse"></div>
        <div className="absolute top-0 right-10 w-full h-full opacity-50 pointer-events-none">
          <div className="absolute top-10 right-20 animate-float">
            <Star className="text-white w-6 h-6" />
          </div>
          <div className="absolute bottom-20 left-10 animate-bob">
            <Star className="text-white w-4 h-4" />
          </div>
        </div>

        <div className="relative w-full max-w-md md:max-w-lg">
          {/* Animated Positive Words (Guidance) */}
          {[
            { text: "trust", x: -200, y: -120, delay: 0 },
            { text: "calm", x: 200, y: -120, delay: 0.8 },
            { text: "peace", x: -240, y: 0, delay: 1.6 },
            { text: "hope", x: 240, y: 0, delay: 2.4 },
            { text: "grace", x: 0, y: -220, delay: 3.2 },
          ].map((item, index) => (
            <motion.span
              key={index}
              className="absolute left-1/2 top-[20%] -translate-x-1/2 -translate-y-1/2 text-white font-black uppercase text-lg md:text-xl tracking-[0.2em] z-0 pointer-events-none drop-shadow-md whitespace-nowrap"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{
                opacity: [0, 1, 1, 0],
                scale: [0.5, 1.2, 1.3],
                x: item.x,
                y: item.y,
              }}
              transition={{
                duration: 5,
                delay: item.delay,
                repeat: Infinity,
                ease: "easeOut",
              }}
            >
              {item.text}
            </motion.span>
          ))}
          <img src="/assets/flat4.png" alt="Bimbingan Mutlak" className="relative z-10 w-full h-auto object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500" />
        </div>
      </div>

      {/* Scroll Down Indicator (Changes to 'Up') */}
      <div onClick={handleScrollToTop} className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer z-20 group">
        <div className="flex flex-col items-center gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
          <span className="text-[10px] font-bold tracking-widest uppercase text-white">Kembali ke atas</span>
          <div className="p-2 rounded-full border border-white/30 bg-white/10 animate-bounce">
            <ArrowUp className="text-white w-4 h-4" />
          </div>
        </div>
      </div>
    </section>
  );
}
