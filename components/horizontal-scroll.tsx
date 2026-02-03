"use client";

import React, { createContext, useContext, useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

interface HorizontalScrollContextType {
  scrollYProgress: MotionValue<number>;
  totalSlides: number;
}

const HorizontalScrollContext = createContext<HorizontalScrollContextType | null>(null);

export function useHorizontalScroll() {
  const context = useContext(HorizontalScrollContext);
  if (!context) {
    throw new Error("useHorizontalScroll must be used within a HorizontalScroll");
  }
  return context;
}

interface HorizontalScrollProps {
  children: React.ReactNode;
}

export function HorizontalScroll({ children }: HorizontalScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const slides = React.Children.toArray(children);
  const totalSlides = slides.length;

  return (
    <HorizontalScrollContext.Provider value={{ scrollYProgress, totalSlides }}>
      <div ref={containerRef} className="relative w-full" style={{ height: `${totalSlides * 100}vh` }}>
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {slides.map((child, i) => (
            <Slide key={i} index={i} total={totalSlides} progress={scrollYProgress}>
              {child}
            </Slide>
          ))}
        </div>
      </div>
    </HorizontalScrollContext.Provider>
  );
}

function Slide({ children, index, total, progress }: { children: React.ReactNode; index: number; total: number; progress: MotionValue<number> }) {
  // If index is 0, it is the base slide, always visible.
  if (index === 0) {
    return <div className="absolute inset-0 w-full h-full z-0">{children}</div>;
  }

  // Calculate the specific range for this slide's transition.
  // For count=2, slide 1 transitions from 0 to 1.
  // For count=3, slide 1 transitions from 0 to 0.5, slide 2 from 0.5 to 1.
  const start = (index - 1) / (total - 1);
  const end = index / (total - 1);

  const slideProgress = useTransform(progress, [start, end], [0, 1]);

  // "Like the picture" - A circular reveal from the left edge.
  // circle(0% at 0% 50%) means a 0 radius circle centered at the left vertical middle.
  // It expands to 170% (~hypotenuse of screen) to overfill the screen.
  const clipPath = useTransform(slideProgress, [0, 1], ["circle(0% at 0% 50%)", "circle(170% at 0% 50%)"]);

  return (
    <motion.div
      style={{
        clipPath,
        zIndex: index * 10,
      }}
      className="absolute inset-0 w-full h-full"
    >
      {children}
    </motion.div>
  );
}
