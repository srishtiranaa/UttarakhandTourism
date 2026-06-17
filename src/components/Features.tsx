"use client";

import { motion } from "framer-motion";
import { Mountain, Flame, Compass, Camera, Sparkles } from "lucide-react";
import { useState } from "react";

const features = [
  {
    icon: Mountain,
    title: "Scenic Landscapes",
    description: "Towering snow-clad peaks, lush green valleys, and pristine glacial lakes that redefine natural grandeur.",
    stats: "7,000+ Meters Peaks",
    accent: "text-emerald-600 dark:text-emerald-400",
  },
  {
    icon: Flame,
    title: "Spiritual Experiences",
    description: "The birthplace of Yoga, ancient temples, holy river confluences, and serene ashrams for spiritual retreat.",
    stats: "100+ Holy Temples",
    accent: "text-amber-600 dark:text-amber-400",
  },
  {
    icon: Compass,
    title: "Adventure Activities",
    description: "High-altitude trekking, white-water rafting, ski resorts, and paragliding through pristine Himalayan wind.",
    stats: "50+ Trekking Routes",
    accent: "text-cyan-600 dark:text-cyan-400",
  },
  {
    icon: Camera,
    title: "Photography Paradise",
    description: "Vibrant alpine flower meadows, rich wildlife sanctuaries, and cinematic sunrises that capture the soul.",
    stats: "Infinite Vistas",
    accent: "text-rose-600 dark:text-rose-400",
  },
];

export default function Features() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="features" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-20">
        <span className="text-xs md:text-sm font-semibold uppercase tracking-[0.3em] text-theme-accent block mb-3">
          Travel Essentials
        </span>
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-theme-primary mb-6 leading-tight">
          Curated Experiences
        </h2>
        <p className="text-base md:text-lg text-theme-primary/70 font-light leading-relaxed">
          Discover a land where extreme adventure, timeless spirituality, and peaceful valleys blend in absolute harmony.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature, idx) => {
          const Icon = feature.icon;
          const isHovered = hoveredIndex === idx;

          return (
            <motion.div
              key={feature.title}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl neumorphic-flat border border-white/5 flex flex-col justify-between h-[360px] relative group"
            >
              {/* Highlight background on hover */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-theme-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div>
                {/* Neumorphic Icon Container */}
                <div className="w-16 h-16 rounded-2xl neumorphic-inset flex items-center justify-center mb-8 relative overflow-hidden group-hover:shadow-lg transition-all duration-300">
                  <motion.div
                    animate={isHovered ? { rotate: 360, scale: 1.1 } : { rotate: 0, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className={`relative z-10 ${feature.accent}`}
                  >
                    <Icon className="w-7 h-7 stroke-[1.5]" />
                  </motion.div>
                  {/* Subtle light glow behind icon */}
                  <div className="absolute inset-0 bg-white/20 dark:bg-black/10 scale-0 group-hover:scale-100 transition-transform duration-500 rounded-full blur-md" />
                </div>

                <h3 className="text-xl font-bold font-serif text-theme-primary mb-4 transition-colors duration-1000">
                  {feature.title}
                </h3>
                <p className="text-sm text-theme-primary/70 font-light leading-relaxed transition-colors duration-1000">
                  {feature.description}
                </p>
              </div>

              {/* Card Footer Statistics */}
              <div className="flex justify-between items-center pt-4 border-t border-theme-primary/10 transition-colors duration-1000 mt-6 text-xs font-semibold text-theme-primary/80">
                <span className="flex items-center gap-1.5 text-theme-accent">
                  <Sparkles className="w-3.5 h-3.5" />
                  {feature.stats}
                </span>
                <span className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
                  ➔
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
