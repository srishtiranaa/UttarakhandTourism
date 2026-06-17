"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

// Generate floating leaves coordinates
const leaves = Array.from({ length: 12 }).map((_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 12 + 6,
  duration: Math.random() * 15 + 10,
  delay: Math.random() * 5,
  rotation: Math.random() * 360,
}));

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { scrollY } = useScroll();

  // Parallax transform configurations for mountain layers
  const skyY = useTransform(scrollY, [0, 800], [0, 150]);
  const textY = useTransform(scrollY, [0, 500], [0, 200]);
  const textOpacity = useTransform(scrollY, [0, 450], [1, 0]);
  const bgMountainY = useTransform(scrollY, [0, 800], [0, 100]);
  const midMountainY = useTransform(scrollY, [0, 800], [0, 60]);
  const fgMountainY = useTransform(scrollY, [0, 800], [0, 20]);
  const fogOpacity = useTransform(scrollY, [0, 600], [0.35, 0]);

  const handleScrollDown = () => {
    const nextSection = document.getElementById("destinations");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-gradient-to-b from-[#e3eae6] via-[#f7f5ef] to-theme-bg dark:from-[#081C15] dark:via-[#1B4332] dark:to-theme-bg transition-all duration-1000"
    >
      {/* Sky Background (Slow Parallax) */}
      <motion.div style={{ y: skyY }} className="absolute inset-0 z-0 opacity-40">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-theme-secondary/20 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-theme-accent/20 rounded-full blur-3xl" />
      </motion.div>

      {/* Floating Leaves (Micro-animations) */}
      {mounted && (
        <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
          {leaves.map((leaf) => (
            <motion.div
              key={leaf.id}
              style={{ left: `${leaf.x}%`, top: `${leaf.y}%` }}
              animate={{
                y: [0, -100, 0],
                x: [0, 50, 0],
                rotate: [leaf.rotation, leaf.rotation + 360],
              }}
              transition={{
                duration: leaf.duration,
                delay: leaf.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute text-theme-secondary/30 pointer-events-none"
            >
              <svg
                width={leaf.size}
                height={leaf.size}
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17 8C8 10 9 21 9 21s8-3 9-11c.2-.9-.1-1.7-.6-2H17zM9 21c-2-7 1-9 1-9" />
              </svg>
            </motion.div>
          ))}
        </div>
      )}

      {/* Drifting Fog Effect */}
      <motion.div
        style={{ opacity: fogOpacity }}
        animate={{ x: ["-10%", "10%", "-10%"] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 bg-cover bg-center pointer-events-none mix-blend-overlay z-15 select-none opacity-30"
      />
      
      {/* Midground Gradient Overlay */}
      <div className="absolute inset-x-0 bottom-0 h-[60vh] bg-gradient-to-t from-theme-bg via-transparent to-transparent z-25 pointer-events-none" />
      
      {/* Drifting Clouds Layer */}
      <motion.div
        animate={{ x: ["-50%", "0%"] }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/3 left-0 w-[200%] h-32 opacity-15 pointer-events-none z-12 bg-repeat-x"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cpath d='M20,60 C20,50 30,45 40,50 C45,40 60,40 65,50 C75,45 85,55 80,65 C85,75 75,85 65,80 C60,90 45,90 40,80 C30,85 20,75 20,60 Z' fill='%23ffffff' opacity='0.5'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Hero Content (Editorial Typography) */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 text-center max-w-4xl px-6 flex flex-col items-center"
      >
        <motion.span
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xs md:text-sm font-semibold uppercase tracking-[0.4em] text-theme-accent mb-4 md:mb-6"
        >
          Discover Uttarakhand
        </motion.span>

        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-5xl md:text-8xl font-serif font-bold text-theme-primary leading-[1.1] mb-6 tracking-tight drop-shadow-sm transition-colors duration-1000"
        >
          Nature. Adventure. <br />
          <span className="italic font-normal text-theme-accent">Spirituality.</span>
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-base md:text-xl text-theme-primary/70 font-light max-w-2xl mb-10 md:mb-12 leading-relaxed transition-colors duration-1000"
        >
          Embark on a cinematic travel journey through India's most breathtaking Himalayan destinations, where the gods reside and nature blooms.
        </motion.p>

        <motion.button
          onClick={handleScrollDown}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          className="px-8 py-4 rounded-full text-sm font-semibold uppercase tracking-wider text-theme-bg bg-theme-primary shadow-lg shadow-theme-primary/10 hover:shadow-xl hover:shadow-theme-primary/20 transition-all duration-300 group flex items-center gap-2 cursor-pointer"
        >
          <span>Start Exploring</span>
          <ChevronDown className="w-4 h-4 group-hover:translate-y-1 transition-transform duration-300" />
        </motion.button>
      </motion.div>

      {/* Background Mountain Layer */}
      <motion.div
        style={{ y: bgMountainY }}
        className="absolute inset-x-0 bottom-0 w-full z-11 pointer-events-none text-theme-secondary/20 dark:text-theme-primary/20 transition-colors duration-1000"
      >
        <svg viewBox="0 0 1440 600" fill="currentColor" className="w-full h-full min-h-[40vh] md:min-h-0">
          <path d="M0,400 L240,220 L480,380 L720,180 L960,350 L1200,150 L1440,320 L1440,600 L0,600 Z" />
        </svg>
      </motion.div>

      {/* Midground Mountain Layer */}
      <motion.div
        style={{ y: midMountainY }}
        className="absolute inset-x-0 bottom-0 w-full z-13 pointer-events-none text-theme-secondary/40 dark:text-theme-primary/45 transition-colors duration-1000"
      >
        <svg viewBox="0 0 1440 600" fill="currentColor" className="w-full h-full min-h-[35vh] md:min-h-0">
          <path d="M0,450 L320,300 L640,480 L960,260 L1280,420 L1440,330 L1440,600 L0,600 Z" />
        </svg>
      </motion.div>

      {/* Foreground Mountain Layer */}
      <motion.div
        style={{ y: fgMountainY }}
        className="absolute inset-x-0 bottom-0 w-full z-18 pointer-events-none text-theme-secondary/70 dark:text-theme-primary/80 transition-colors duration-1000"
      >
        <svg viewBox="0 0 1440 600" fill="currentColor" className="w-full h-full min-h-[30vh] md:min-h-0">
          <path d="M0,500 L200,380 L480,520 L800,360 L1100,500 L1440,380 L1440,600 L0,600 Z" />
        </svg>
      </motion.div>

      {/* Bottom fade overlap */}
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-theme-bg to-transparent z-20" />
    </section>
  );
}
