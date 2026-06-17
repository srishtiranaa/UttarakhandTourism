"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { MapPin, Compass, Eye } from "lucide-react";

interface Destination {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  altitude: string;
  bestTime: string;
  gridClass: string;
  hoverEffect: "ripple" | "fog" | "river" | "snow" | "flowers";
}

const destinations: Destination[] = [
  {
    id: "nainital",
    name: "Nainital",
    tagline: "The Lake District of India",
    description: "Nestled in a steep valley around the eye-shaped Naini Lake, famous for yachting, scenic reflection of mountains, and quiet walks along the water.",
    image: "/images/nainital.png",
    altitude: "2,084 m",
    bestTime: "March - June, Oct - Dec",
    gridClass: "col-span-12 md:col-span-7 h-[500px]",
    hoverEffect: "ripple",
  },
  {
    id: "mussoorie",
    name: "Mussoorie",
    tagline: "The Queen of the Hills",
    description: "A majestic hill station overlooking the Doon Valley. Famous for the misty Mall Road, historic libraries, and cascading waterfalls.",
    image: "/images/mussoorie.png",
    altitude: "2,005 m",
    bestTime: "April - June, Sep - Nov",
    gridClass: "col-span-12 md:col-span-5 h-[500px]",
    hoverEffect: "fog",
  },
  {
    id: "rishikesh",
    name: "Rishikesh",
    tagline: "Yoga Capital of the World",
    description: "A spiritual sanctuary beside the jade-green Ganges River. Renowned for yoga ashrams, grand Ganga Aarti ceremonies, and river rafting.",
    image: "/images/rishikesh.png",
    altitude: "340 m",
    bestTime: "September - April",
    gridClass: "col-span-12 md:col-span-5 h-[500px]",
    hoverEffect: "river",
  },
  {
    id: "auli",
    name: "Auli",
    tagline: "The Skiing Paradise",
    description: "Blessed with glittering snow slopes and towering oak forests, Auli offers panoramic views of Nanda Devi and world-class skiing tracks.",
    image: "/images/auli.png",
    altitude: "2,800 m",
    bestTime: "December - March (For Snow)",
    gridClass: "col-span-12 md:col-span-7 h-[500px]",
    hoverEffect: "snow",
  },
  {
    id: "valley-of-flowers",
    name: "Valley of Flowers",
    tagline: "A Meadow of Alpine Blooms",
    description: "A UNESCO World Heritage site carpeted with endemic alpine blossoms, waterfalls, and rare wildlife, backdropped by steep mountain peaks.",
    image: "/images/valley-of-flowers.png",
    altitude: "3,658 m",
    bestTime: "July - September",
    gridClass: "col-span-12 h-[550px]",
    hoverEffect: "flowers",
  },
];

export default function DestinationJourney() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <section id="destinations" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-20">
        <div className="max-w-2xl">
          <span className="text-xs md:text-sm font-semibold uppercase tracking-[0.3em] text-theme-accent block mb-3">
            The Journey Begins
          </span>
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-theme-primary leading-tight">
            Immersive Destinations
          </h2>
        </div>
        <p className="mt-4 md:mt-0 text-base md:text-lg text-theme-primary/70 font-light max-w-sm leading-relaxed">
          Unlock the mystical beauty of Uttarakhand. Each destination is a unique chapter of nature, adventure, and spirituality.
        </p>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-12 gap-8">
        {destinations.map((dest) => (
          <div
            key={dest.id}
            className={`relative rounded-3xl overflow-hidden group ${dest.gridClass} shadow-xl shadow-black/5 flex flex-col justify-end p-6 md:p-10 cursor-pointer`}
            onMouseEnter={() => setHoveredCard(dest.id)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            {/* Background Image with Zoom */}
            <div className="absolute inset-0 z-0 overflow-hidden">
              <Image
                src={dest.image}
                alt={dest.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent transition-opacity duration-500" />
            </div>

            {/* Custom Interactive Hover Effects Overlay */}
            <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
              <AnimatePresence>
                {hoveredCard === dest.id && (
                  <>
                    {/* Nainital Water Ripple Overlay */}
                    {dest.hoverEffect === "ripple" && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.25 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-blue-500/10 flex items-center justify-center"
                      >
                        <div className="w-[300px] h-[300px] rounded-full border border-white/40 animate-ping absolute" />
                        <div className="w-[150px] h-[150px] rounded-full border border-white/20 animate-ping absolute [animation-delay:0.5s]" />
                      </motion.div>
                    )}

                    {/* Mussoorie Fog Overlay */}
                    {dest.hoverEffect === "fog" && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.35 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-white/20"
                        style={{
                          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 70%)`,
                          filter: "blur(20px)",
                        }}
                      >
                        <motion.div
                          animate={{ x: ["-100%", "100%"] }}
                          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                          className="absolute w-[200%] h-full bg-gradient-to-r from-transparent via-white/30 to-transparent"
                        />
                      </motion.div>
                    )}

                    {/* Rishikesh River Flow Overlay */}
                    {dest.hoverEffect === "river" && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.3 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0"
                      >
                        {Array.from({ length: 15 }).map((_, i) => (
                          <motion.div
                            key={i}
                            className="absolute h-0.5 bg-gradient-to-r from-cyan-400/80 to-teal-400/20 rounded"
                            style={{
                              width: `${Math.random() * 80 + 40}px`,
                              top: `${Math.random() * 80 + 10}%`,
                              left: "-100px",
                            }}
                            animate={{ x: ["0px", "1200px"] }}
                            transition={{
                              duration: Math.random() * 4 + 2,
                              repeat: Infinity,
                              ease: "linear",
                              delay: Math.random() * 2,
                            }}
                          />
                        ))}
                        <div className="absolute inset-0 bg-teal-500/5 shadow-[inset_0_0_50px_rgba(20,250,220,0.25)]" />
                      </motion.div>
                    )}

                    {/* Auli Snowfall Overlay */}
                    {dest.hoverEffect === "snow" && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.4 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-cyan-950/15"
                      >
                        {Array.from({ length: 25 }).map((_, i) => (
                          <motion.div
                            key={i}
                            className="absolute w-1.5 h-1.5 bg-white rounded-full"
                            style={{
                              top: `-${Math.random() * 20}px`,
                              left: `${Math.random() * 100}%`,
                              opacity: Math.random() * 0.8 + 0.2,
                            }}
                            animate={{
                              y: ["0px", "550px"],
                              x: ["0px", `${Math.random() * 40 - 20}px`],
                            }}
                            transition={{
                              duration: Math.random() * 3 + 3,
                              repeat: Infinity,
                              ease: "linear",
                              delay: Math.random() * 2,
                            }}
                          />
                        ))}
                      </motion.div>
                    )}

                    {/* Valley of Flowers Petals Overlay */}
                    {dest.hoverEffect === "flowers" && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.45 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0"
                      >
                        {/* Rising petals */}
                        {Array.from({ length: 20 }).map((_, i) => (
                          <motion.div
                            key={i}
                            className="absolute w-2 h-3 bg-pink-400/60 rounded-full"
                            style={{
                              bottom: "-20px",
                              left: `${Math.random() * 100}%`,
                            }}
                            animate={{
                              y: ["0px", "-600px"],
                              x: ["0px", `${Math.random() * 80 - 40}px`],
                              rotate: [0, 360],
                            }}
                            transition={{
                              duration: Math.random() * 5 + 4,
                              repeat: Infinity,
                              ease: "easeOut",
                              delay: Math.random() * 3,
                            }}
                          />
                        ))}
                        {/* Butterfly path */}
                        <motion.div
                          className="absolute w-4 h-4 text-amber-300"
                          animate={{
                            x: [100, 400, 200, 800, 1000],
                            y: [400, 200, 100, 300, 100],
                            rotate: [0, 20, -20, 10, 0],
                          }}
                          transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        >
                          🦋
                        </motion.div>
                      </motion.div>
                    )}
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Travel Fact & Altitude Pill */}
            <div className="absolute top-6 left-6 z-20 flex gap-2">
              <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/10 backdrop-blur-md text-white border border-white/20">
                Altitude: {dest.altitude}
              </span>
              <span className="hidden sm:inline-block px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/10 backdrop-blur-md text-white border border-white/20">
                {dest.bestTime.split(",")[0]}
              </span>
            </div>

            {/* Content Container (Floating glass card look) */}
            <motion.div
              layout
              className="relative z-20 w-full p-6 md:p-8 rounded-2xl glass-panel text-white transition-all duration-500 border border-white/15"
              style={{
                y: hoveredCard === dest.id ? -10 : 0,
                boxShadow:
                  hoveredCard === dest.id
                    ? "0 20px 40px rgba(0,0,0,0.3)"
                    : "0 4px 20px rgba(0,0,0,0.15)",
              }}
            >
              <div className="flex items-center gap-2 mb-2 text-theme-secondary">
                <MapPin className="w-4 h-4 stroke-[1.5]" />
                <span className="text-xs uppercase tracking-widest font-semibold text-white/95">
                  {dest.tagline}
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-white mb-3 tracking-wide">
                {dest.name}
              </h3>
              <p className="text-sm text-white/80 font-light leading-relaxed mb-4 max-w-2xl opacity-90">
                {dest.description}
              </p>
              
              <div className="flex justify-between items-center pt-4 border-t border-white/10 text-xs font-semibold text-white/90">
                <span className="flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-theme-accent" />
                  Best Time: {dest.bestTime}
                </span>
                <span className="flex items-center gap-1.5 group-hover:text-theme-accent transition-colors">
                  <Eye className="w-3.5 h-3.5" />
                  Explore
                </span>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
