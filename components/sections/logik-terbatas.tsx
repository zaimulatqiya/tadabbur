"use client";

import React from "react";
import { BookOpen, PlayCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, useTransform } from "framer-motion";
import { useHorizontalScroll } from "../horizontal-scroll";

export function LogikTerbatas() {
  const { scrollYProgress, totalSlides } = useHorizontalScroll();

  // Logic for the FIRST slide (index 0).
  // It transitions out when we scroll from 0 to 1 / (totalSlides-1).
  // e.g. for 2 slides, range is 0 to 1.
  const endRange = 1 / (totalSlides - 1 || 1);

  // Accelerate the exit: Finish moving (to 100%) when the scroll is only halfway through the transition (0.5).
  // This makes the element "fly out" faster to the right.
  const x = useTransform(scrollYProgress, [0, endRange * 0.5], ["0%", "100%"]);

  const handleScrollToSlide = () => {
    // Placeholder for the navigation logic
    console.log("Navigating to slide 1");
    // You can implement custom scrolling logic here
  };

  return (
    <section
      id="section-1"
      className="w-full relative bg-gradient-to-br from-[var(--color-logic-gradient-start)] to-[var(--color-logic-gradient-end)] flex flex-col md:flex-row items-center justify-center px-6 md:px-24 pt-20 overflow-hidden min-h-screen"
    >
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-5%] w-1/2 h-1/2 bg-blue-400/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-2/3 h-2/3 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-700"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
      </div>

      {/* Content Area */}
      <motion.div style={{ x }} className="relative z-10 w-full md:w-3/5 space-y-8 text-center md:text-left pr-0 md:pr-12">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/5 backdrop-blur-md w-fit mx-auto md:mx-0">
            <span className="w-2 h-2 rounded-full bg-[#fb923c] animate-pulse"></span>
            <span className="text-xs font-medium text-white/90 tracking-wide uppercase">Renungan Harian</span>
          </div>
          <h1 className="font-semibold text-4xl md:text-6xl tracking-tight text-white leading-[1.1]">Ketika Logika Manusia</h1>
          <h2 className="font-bold text-6xl md:text-8xl tracking-tighter text-blue-300 leading-[1.1]">TERBATAS</h2>
        </div>

        <p className="text-base md:text-lg text-white/80 font-normal leading-relaxed max-w-2xl mx-auto md:mx-0">
          Akal dan logika manusia memiliki keterbatasan dalam memahami kebenaran absolut. Tanpa petunjuk, kita mudah tersesat dalam labirin pemikiran sendiri.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 justify-center md:justify-start">
          <button
            onClick={handleScrollToSlide}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#6ee7b7] text-[#134e4a] px-8 py-3.5 rounded-full text-base font-semibold transition-all duration-300 hover:shadow-[0_4px_25px_rgba(110,231,183,0.4)] hover:-translate-y-1 cursor-pointer"
          >
            <BookOpen className="w-5 h-5" />
            Pelajari Lebih Lanjut
          </button>
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-3.5 rounded-full text-base font-medium transition-all backdrop-blur-sm cursor-pointer">
            <PlayCircle className="w-5 h-5" />
            Tonton Video
          </button>
        </div>
      </motion.div>

      {/* Illustration Area */}
      <motion.div style={{ x }} className="relative z-10 w-full md:w-2/5 flex justify-center items-end mt-8 md:mt-0 md:self-end">
        <div className="absolute w-64 h-64 bg-cyan-400/20 rounded-full blur-[80px] animate-pulse"></div>
        <div className="relative w-full max-w-md md:max-w-lg">
          {/* Animated Negative Words (Thoughts) */}
          {[
            { text: "worry", x: -200, y: -120, delay: 0 },
            { text: "stress", x: 200, y: -120, delay: 0.8 },
            { text: "anxiety", x: -240, y: 0, delay: 1.6 },
            { text: "fear", x: 240, y: 0, delay: 2.4 },
            { text: "sins", x: 0, y: -220, delay: 3.2 },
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

          <img src="/assets/flat1.png" alt="Logika Terbatas" className="relative z-10 w-full h-auto object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500" />
        </div>
      </motion.div>
    </section>
  );
}
