"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface ImmersiveHeroProps {
  logoText: string;
  navLinks: { label: string; href: string }[];
  mainText: string;
  readMoreLink: string;
  imageSrc: string;
  secondImageSrc: string; // Add source for the second image
  imageAlt: string;
  overlayText: {
    part1: string;
    part2: string;
  };
  socialLinks: { icon: LucideIcon; href: string }[];
  locationText: string;
}

// Helper components
const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} className="text-xs font-medium tracking-[0.2em] text-zinc-400 transition-colors hover:text-white uppercase">
    {children}
  </a>
);

const SocialIcon = ({ href, icon: Icon }: { href: string; icon: LucideIcon }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-zinc-500 transition-colors hover:text-white">
    <Icon className="h-5 w-5" />
  </a>
);

export function ImmersiveHero(props: ImmersiveHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Animation Transforms
  // Timeline:
  // 0.0 - 0.15: Hero UI Fades Out
  // 0.15 - 0.35: Image Scales Up, Words Emerge
  // 0.35 - 0.55: Words Stay Visible
  // 0.55 - 0.75: Words Retreat Back (Reversed Emerge)
  // 0.75 - 0.90: Checkpoint reached, crossfade to Char 2

  // 1. Hero Content Fades Out
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.95]);
  const heroY = useTransform(scrollYProgress, [0, 0.15], [0, -50]);
  const pointerEvents = useTransform(scrollYProgress, (v) => (v > 0.1 ? "none" : "auto"));

  // 2. Image Scales Up & Reframes (Stays scaled up through the later phases)
  const imageScale = useTransform(scrollYProgress, [0.15, 0.35, 0.65, 0.75, 0.85], [1, 2.5, 2.5, 2.2, 2.5]);
  const imageY = useTransform(scrollYProgress, [0.15, 0.35], ["0%", "30%"]);
  // Start with color, fade to grayscale as negative words appear
  const grayscaleFilter = useTransform(scrollYProgress, [0.15, 0.3], ["grayscale(0%)", "grayscale(100%)"]);

  // 3. Mental States (Hidden Text) Reveal AND Hide
  // Reveal: 0.25 -> 0.40
  // Hide: 0.60 -> 0.75
  const textOpacity = useTransform(scrollYProgress, [0.25, 0.35, 0.6, 0.7], [0, 1, 1, 0]);
  const textScale = useTransform(scrollYProgress, [0.25, 0.4, 0.6, 0.75], [0.5, 1, 1, 0.5]);

  // Individual Word Transitions
  // They go OUT (negative/positive values) then back to 0 (center)
  const worryX = useTransform(scrollYProgress, [0.3, 0.45, 0.55, 0.7], [0, -300, -300, 0]);
  const worryY = useTransform(scrollYProgress, [0.3, 0.45, 0.55, 0.7], [0, -250, -250, 0]);

  const stressX = useTransform(scrollYProgress, [0.3, 0.45, 0.55, 0.7], [0, -450, -450, 0]);
  const stressY = useTransform(scrollYProgress, [0.3, 0.45, 0.55, 0.7], [0, -50, -50, 0]);

  const anxietyX = useTransform(scrollYProgress, [0.3, 0.45, 0.55, 0.7], [0, -480, -480, 0]);
  const anxietyY = useTransform(scrollYProgress, [0.3, 0.45, 0.55, 0.7], [0, 150, 150, 0]);

  const fearX = useTransform(scrollYProgress, [0.3, 0.45, 0.55, 0.7], [0, 300, 300, 0]);
  const fearY = useTransform(scrollYProgress, [0.3, 0.45, 0.55, 0.7], [0, -200, -200, 0]);

  const sinsX = useTransform(scrollYProgress, [0.3, 0.45, 0.55, 0.7], [0, 350, 350, 0]);
  const sinsY = useTransform(scrollYProgress, [0.3, 0.45, 0.55, 0.7], [0, 50, 50, 0]);

  // 4. Image Morph (Char 1 -> Char 2)
  // Shifted to happen quickly during the "pop" back from scale shrink
  const char1Opacity = useTransform(scrollYProgress, [0.75, 0.8], [1, 0]);
  const char2Opacity = useTransform(scrollYProgress, [0.75, 0.8], [0, 1]);

  // 5. Positive States (Trust, Calm, Peace, Hope, Grace) Reveal
  // They emerge AFTER the morph (Char 2 is visible), then retreat back
  const posTextOpacity = useTransform(scrollYProgress, [0.8, 0.9, 0.95, 1], [0, 1, 1, 0]);
  const posTextScale = useTransform(scrollYProgress, [0.8, 0.9, 0.95, 1], [0.5, 1, 1, 0.5]);

  // Positions for Positive Words (Similar but cleaner distribution)
  const trustX = useTransform(scrollYProgress, [0.8, 0.9, 0.95, 1], [0, -300, -300, 0]);
  const trustY = useTransform(scrollYProgress, [0.8, 0.9, 0.95, 1], [0, -250, -250, 0]); // Top Left

  const calmX = useTransform(scrollYProgress, [0.8, 0.9, 0.95, 1], [0, 300, 300, 0]);
  const calmY = useTransform(scrollYProgress, [0.8, 0.9, 0.95, 1], [0, -250, -250, 0]); // Top Right

  const peaceX = useTransform(scrollYProgress, [0.8, 0.9, 0.95, 1], [0, -400, -400, 0]);
  const peaceY = useTransform(scrollYProgress, [0.8, 0.9, 0.95, 1], [0, 0, 0, 0]); // Mid Left

  const hopeX = useTransform(scrollYProgress, [0.8, 0.9, 0.95, 1], [0, 400, 400, 0]);
  const hopeY = useTransform(scrollYProgress, [0.8, 0.9, 0.95, 1], [0, 0, 0, 0]); // Mid Right

  const graceX = useTransform(scrollYProgress, [0.8, 0.9, 0.95, 1], [0, 0, 0, 0]);
  const graceY = useTransform(scrollYProgress, [0.8, 0.9, 0.95, 1], [0, -350, -350, 0]); // Top Center

  return (
    <div ref={containerRef} className="relative h-[600vh] w-full">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-between p-8 md:p-12">
        {/* --- Phase 1: Initial Hero UI --- */}
        <motion.div style={{ opacity: heroOpacity, scale: heroScale, y: heroY, pointerEvents }} className="absolute inset-0 z-30 flex flex-col justify-between p-8 md:p-12">
          {/* Header */}
          <header className="flex w-full items-center justify-between">
            <div className="text-xl font-bold tracking-wider text-white">{props.logoText}</div>
            <div className="hidden items-center space-x-8 md:flex">
              {props.navLinks.map((link) => (
                <NavLink key={link.label} href={link.href}>
                  {link.label}
                </NavLink>
              ))}
            </div>
          </header>

          <div className="grid w-full flex-grow grid-cols-1 items-center md:grid-cols-3">
            {/* Left Text */}
            <div className="order-2 md:order-1 text-center md:text-left pt-10 md:pt-0">
              <p className="max-w-xs text-sm leading-relaxed text-zinc-300 whitespace-pre-line tracking-wide md:mx-0 mx-auto">{props.mainText}</p>
              <a href={props.readMoreLink} className="mt-6 inline-block text-sm font-medium text-white underline decoration-white/50 hover:decoration-white transition-all">
                Baca Selanjutnya
              </a>
            </div>

            <div className="order-1 md:order-2"></div>

            {/* Right Text */}
            <div className="order-3 flex items-center justify-center md:justify-end">
              <h1 className="text-6xl font-extrabold text-white md:text-7xl lg:text-8xl tracking-tighter leading-none text-right shadow-black drop-shadow-lg">
                {props.overlayText.part1}
                <br />
                <span className="text-zinc-500">{props.overlayText.part2}</span>
              </h1>
            </div>
          </div>

          <footer className="flex w-full items-center justify-between pb-6 md:pb-0">
            <div className="flex items-center space-x-6">
              {props.socialLinks.map((link, i) => (
                <SocialIcon key={i} href={link.href} icon={link.icon} />
              ))}
            </div>
            <div className="text-xs font-medium text-zinc-500 uppercase tracking-widest">{props.locationText}</div>
          </footer>
        </motion.div>

        {/* --- Shared / Phase 2, 3, 4: Image & Mental words --- */}
        <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
          {/* Glow Effect */}
          <motion.div style={{ opacity: heroOpacity }} className="absolute h-[300px] w-[300px] rounded-full bg-yellow-400/20 blur-3xl md:h-[400px] md:w-[400px]" />

          {/* 1. Negative Words (Hidden behind head initially) */}
          <div className="absolute z-10 flex items-center justify-center">
            <motion.span style={{ opacity: textOpacity, scale: textScale, x: worryX, y: worryY }} className="absolute text-4xl md:text-6xl font-serif text-white/90 drop-shadow-lg font-medium">
              Worry
            </motion.span>
            <motion.span style={{ opacity: textOpacity, scale: textScale, x: stressX, y: stressY }} className="absolute text-4xl md:text-6xl font-serif text-white/90 drop-shadow-lg font-medium">
              Stress
            </motion.span>
            <motion.span style={{ opacity: textOpacity, scale: textScale, x: anxietyX, y: anxietyY }} className="absolute text-3xl md:text-5xl font-serif text-white/90 drop-shadow-lg font-medium">
              Anxiety
            </motion.span>
            <motion.span style={{ opacity: textOpacity, scale: textScale, x: fearX, y: fearY }} className="absolute text-4xl md:text-6xl font-serif text-white/90 drop-shadow-lg font-medium">
              Fear
            </motion.span>
            <motion.span style={{ opacity: textOpacity, scale: textScale, x: sinsX, y: sinsY }} className="absolute text-4xl md:text-6xl font-serif text-white/90 drop-shadow-lg font-medium">
              Sins
            </motion.span>
          </div>

          {/* 2. Positive Words (Appearing Later) */}
          <div className="absolute z-10 flex items-center justify-center">
            <motion.span style={{ opacity: posTextOpacity, scale: posTextScale, x: trustX, y: trustY }} className="absolute text-4xl md:text-6xl font-serif text-sky-200/90 drop-shadow-lg font-medium">
              Trust
            </motion.span>
            <motion.span style={{ opacity: posTextOpacity, scale: posTextScale, x: calmX, y: calmY }} className="absolute text-4xl md:text-6xl font-serif text-sky-200/90 drop-shadow-lg font-medium">
              Calm
            </motion.span>
            <motion.span style={{ opacity: posTextOpacity, scale: posTextScale, x: peaceX, y: peaceY }} className="absolute text-4xl md:text-6xl font-serif text-sky-200/90 drop-shadow-lg font-medium">
              Peace
            </motion.span>
            <motion.span style={{ opacity: posTextOpacity, scale: posTextScale, x: hopeX, y: hopeY }} className="absolute text-4xl md:text-6xl font-serif text-sky-200/90 drop-shadow-lg font-medium">
              Hope
            </motion.span>
            <motion.span style={{ opacity: posTextOpacity, scale: posTextScale, x: graceX, y: graceY }} className="absolute text-4xl md:text-6xl font-serif text-sky-200/90 drop-shadow-lg font-medium">
              Grace
            </motion.span>
          </div>

          {/* The Image Container */}
          <motion.div style={{ scale: imageScale, y: imageY }} className="relative z-30 origin-center h-auto w-64 md:w-80 lg:w-96">
            {/* Image 1: Starts Color, transitions to Grayscale, then Fades Out */}
            <motion.img src={props.imageSrc} alt={props.imageAlt} style={{ opacity: char1Opacity, filter: grayscaleFilter }} className="absolute inset-0 h-full w-full object-cover drop-shadow-2xl" />

            {/* Image 2: Color, Fades In */}
            <motion.img src={props.secondImageSrc} alt={props.imageAlt} style={{ opacity: char2Opacity }} className="absolute inset-0 h-full w-full object-cover drop-shadow-2xl" />
            {/* Invisible spacer to keep container size correct since images are absolute */}
            <img src={props.imageSrc} alt="" className="h-full w-full opacity-0 pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
