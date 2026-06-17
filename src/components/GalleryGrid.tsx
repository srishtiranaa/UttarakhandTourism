"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Trees, Compass, Heart, Bookmark, Award } from "lucide-react";

const galleryItems = [
  {
    type: "image",
    src: "/images/valley-of-flowers.png",
    alt: "Nanda Devi peaks",
    span: "md:col-span-2 md:row-span-2 h-[500px]",
    title: "Alpine Sanctuary",
    tag: "UNESCO World Heritage Site",
  },
  {
    type: "stat",
    span: "md:col-span-1 h-[235px]",
    icon: Trees,
    value: "45.4%",
    label: "Forest Cover Area",
    desc: "A massive biological reserve featuring birch, pine, deodar, and rare rhododendron forests.",
    accent: "bg-emerald-800/10 text-emerald-800 dark:text-emerald-400 border border-emerald-500/10",
  },
  {
    type: "culture",
    span: "md:col-span-1 h-[235px]",
    icon: Bookmark,
    title: "Traditional Heritage",
    desc: "Famous for 'Aipan' ritual art and local Kumaoni/Garhwali folk music celebrating the mountain cycles.",
    tag: "Art & Folklore",
    accent: "bg-amber-800/10 text-amber-800 dark:text-amber-400 border border-amber-500/10",
  },
  {
    type: "fact",
    span: "md:col-span-1 h-[235px]",
    icon: Compass,
    title: "The Gateway Towns",
    desc: "Rishikesh and Haridwar serve as the traditional gateways to the holy 'Char Dham' high-altitude shrine routes.",
    tag: "Pilgrimage Hub",
    accent: "bg-cyan-800/10 text-cyan-800 dark:text-cyan-400 border border-cyan-500/10",
  },
  {
    type: "image",
    src: "/images/auli.png",
    alt: "Boats on Naini Lake",
    span: "md:col-span-2 h-[235px]",
    title: "High-Altitude Ski Slopes",
    tag: "Adventure Sports",
  },
];

export default function GalleryGrid() {
  return (
    <section id="gallery" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-20">
        <div className="max-w-2xl">
          <span className="text-xs md:text-sm font-semibold uppercase tracking-[0.3em] text-theme-accent block mb-3">
            Local Archives
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-theme-primary leading-tight transition-colors duration-1000">
            Travel Journals & Facts
          </h2>
        </div>
        <p className="mt-4 md:mt-0 text-base text-theme-primary/70 font-light max-w-xs leading-relaxed transition-colors duration-1000">
          A visual snippet of the local culture, biological diversity, and mountain facts that make Uttarakhand the true Land of Gods.
        </p>
      </div>

      {/* Asymmetrical Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {galleryItems.map((item, idx) => {
          const IconComponent = item.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className={`relative rounded-3xl overflow-hidden shadow-lg group ${item.span} flex flex-col justify-end`}
            >
              {item.type === "image" ? (
                <>
                  {/* Image Card */}
                  <div className="absolute inset-0 z-0">
                    <Image
                      src={item.src || ""}
                      alt={item.alt || ""}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  </div>
                  
                  {/* Image Content Overlay */}
                  <div className="relative z-10 p-6 md:p-10 text-white">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-theme-secondary/90 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/15">
                      {item.tag}
                    </span>
                    <h3 className="text-2xl font-bold font-serif mt-4 text-white tracking-wide">
                      {item.title}
                    </h3>
                  </div>
                </>
              ) : item.type === "stat" ? (
                /* Statistics Neumorphic Card */
                <div className="p-8 h-full flex flex-col justify-between neumorphic-flat border border-white/5 group hover:shadow-xl transition-all duration-300">
                  <div className="flex justify-between items-start">
                    <div className={`p-3 rounded-xl ${item.accent}`}>
                      {IconComponent && <IconComponent className="w-6 h-6 stroke-[1.5]" />}
                    </div>
                    <span className="text-[10px] uppercase tracking-widest text-theme-primary/45 font-bold">Forest Reserve</span>
                  </div>
                  <div>
                    <h3 className="text-4xl md:text-5xl font-bold text-theme-primary tracking-tight font-sans transition-colors duration-1000">
                      {item.value}
                    </h3>
                    <p className="text-xs uppercase font-bold text-theme-accent tracking-widest mt-1">
                      {item.label}
                    </p>
                    <p className="text-xs text-theme-primary/70 font-light mt-3 leading-relaxed transition-colors duration-1000">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ) : (
                /* Culture & Facts Neumorphic Card */
                <div className="p-8 h-full flex flex-col justify-between neumorphic-flat border border-white/5 group hover:shadow-xl transition-all duration-300">
                  <div className="flex justify-between items-start">
                    <div className={`p-3 rounded-xl ${item.accent}`}>
                      {IconComponent && <IconComponent className="w-6 h-6 stroke-[1.5]" />}
                    </div>
                    <span className="text-[10px] uppercase tracking-widest text-theme-primary/45 font-bold">
                      {item.tag}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold font-serif text-theme-primary mb-2 transition-colors duration-1000">
                      {item.title}
                    </h3>
                    <p className="text-xs text-theme-primary/70 font-light leading-relaxed transition-colors duration-1000">
                      {item.desc}
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
