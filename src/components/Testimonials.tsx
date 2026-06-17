"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Quote } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  image: string;
  quote: string;
  date: string;
  rotation: string;
  floatDelay: number;
}

const reviews: Testimonial[] = [
  {
    id: 1,
    name: "Elena Rostova",
    role: "Travel Journalist",
    image: "/images/nainital.png",
    quote: "Sailing through the misty morning water in Nainital felt surreal. The reflections of the mountains on the lake water are like a moving painting.",
    date: "May 2026",
    rotation: "-rotate-3 hover:rotate-0",
    floatDelay: 0,
  },
  {
    id: 2,
    name: "Aarav Sharma",
    role: "Adventure Photographer",
    image: "/images/rishikesh.png",
    quote: "Capturing the golden glow of the Ganga Aarti in Rishikesh. There is a deep, resonance here that calls you back to the roots of peace.",
    date: "April 2026",
    rotation: "rotate-2 hover:rotate-0",
    floatDelay: 2,
  },
  {
    id: 3,
    name: "Marcus Dupont",
    role: "Ski Enthusiast",
    image: "/images/auli.png",
    quote: "Gliding down the pristine white slopes of Auli while the massive peak of Nanda Devi guards the horizon. It is a world-class skiing magic.",
    date: "Jan 2026",
    rotation: "-rotate-1 hover:rotate-0",
    floatDelay: 1,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-20">
        <span className="text-xs md:text-sm font-semibold uppercase tracking-[0.3em] text-theme-accent block mb-3">
          Travel Journals
        </span>
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-theme-primary mb-6 leading-tight transition-colors duration-1000">
          Voices of the Mountains
        </h2>
        <p className="text-base text-theme-primary/70 font-light leading-relaxed transition-colors duration-1000">
          tactile snapshots of traveler journals captured during their journeys through the peaks and rivers.
        </p>
      </div>

      {/* Floating Polaroid Stacks */}
      <div className="flex flex-col lg:flex-row gap-12 justify-center items-center py-8">
        {reviews.map((rev) => (
          <motion.div
            key={rev.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: rev.id * 0.15 }}
            className={`w-[320px] transform ${rev.rotation}`}
          >
            <motion.div
              animate={{
                y: [0, -12, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: rev.floatDelay,
              }}
              className="bg-[#fafafa] dark:bg-zinc-900 p-4 pb-8 rounded-sm shadow-xl hover:shadow-2xl border border-black/5 dark:border-white/5 transition-all duration-500 cursor-grab active:cursor-grabbing"
              style={{
                boxShadow: "0 10px 30px -10px rgba(0, 0, 0, 0.15), 0 1px 3px rgba(0, 0, 0, 0.05)",
              }}
            >
              {/* Polaroid Image Box */}
              <div className="relative w-full h-64 bg-zinc-200 dark:bg-zinc-800 rounded-sm overflow-hidden mb-5 group">
                <Image
                  src={rev.image}
                  alt={rev.name}
                  fill
                  sizes="300px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-3 right-3 bg-black/40 text-[9px] text-white px-2 py-0.5 rounded backdrop-blur-sm">
                  {rev.date}
                </div>
              </div>

              {/* Polaroid Text Area */}
              <div className="relative">
                <Quote className="w-8 h-8 text-theme-accent/20 absolute -top-3 -left-2 stroke-[1.5]" />
                <p className="text-sm font-sans font-light text-theme-primary/80 dark:text-zinc-300 leading-relaxed italic pl-6 pr-2 transition-colors duration-1000">
                  "{rev.quote}"
                </p>
                
                <div className="mt-6 pl-6 flex flex-col">
                  <span className="font-serif font-bold text-theme-primary dark:text-zinc-100 text-base transition-colors duration-1000">
                    {rev.name}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-theme-accent mt-0.5 font-semibold">
                    {rev.role}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
