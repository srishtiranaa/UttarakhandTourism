"use client";

import dynamic from "next/dynamic";
import { Compass, Info, Map } from "lucide-react";

// Dynamically import WebGL Canvas component to prevent SSR hydration mismatches
const InteractiveMapCanvas = dynamic(() => import("./InteractiveMapCanvas"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[550px] flex flex-col items-center justify-center bg-theme-secondary/5 rounded-3xl glass-panel relative overflow-hidden border border-theme-primary/10">
      <div className="flex flex-col items-center gap-4 text-theme-primary">
        <div className="w-10 h-10 rounded-full border-4 border-theme-accent border-t-transparent animate-spin" />
        <span className="text-xs uppercase font-semibold tracking-[0.2em]">Assembling 3D Map Grid...</span>
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-theme-secondary/5 via-transparent to-theme-secondary/5 animate-pulse pointer-events-none" />
    </div>
  ),
});

export default function InteractiveMap() {
  return (
    <section id="interactive-map" className="py-24 md:py-32 px-6 md:px-12 bg-gradient-to-b from-theme-bg via-[#f7f5ef] to-theme-bg dark:from-theme-bg dark:via-[#132d20] dark:to-theme-bg transition-colors duration-1000">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Editorial Content Column (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <span className="text-xs md:text-sm font-semibold uppercase tracking-[0.3em] text-theme-accent block mb-3">
              Geographic Path
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-theme-primary mb-6 leading-tight transition-colors duration-1000">
              3D Virtual Journey
            </h2>
            <p className="text-base text-theme-primary/80 font-light leading-relaxed mb-8 transition-colors duration-1000">
              Uttarakhand is divided into two breathtaking administrative divisions: <strong>Garhwal</strong> in the west and <strong>Kumaon</strong> in the east. Explore their top tourist sites on our stylized interactive terrain model.
            </p>

            {/* Region Details Neumorphic Card */}
            <div className="p-6 rounded-2xl neumorphic-flat border border-white/5 transition-all duration-1000">
              <div className="flex items-center gap-2 text-theme-accent mb-3">
                <Info className="w-4 h-4" />
                <h4 className="text-xs uppercase tracking-wider font-bold">Region Highlights</h4>
              </div>
              <ul className="space-y-4 text-sm text-theme-primary/85 transition-colors duration-1000">
                <li className="flex items-start gap-2.5">
                  <span className="text-theme-accent mt-0.5">•</span>
                  <div>
                    <strong>Kumaon Valley (East):</strong> Home to Nainital's lakes and deep pine woods. Known for calm lake retreats and scenic reflections.
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-theme-accent mt-0.5">•</span>
                  <div>
                    <strong>Garhwal Heights (West):</strong> Houses Rishikesh's sacred banks, Mussoorie's ridges, Auli's slopes, and the high Valley of Flowers.
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* WebGL Canvas Column (7 cols) */}
          <div className="lg:col-span-7 h-[550px] relative rounded-3xl overflow-hidden shadow-2xl border border-white/10 group">
            <InteractiveMapCanvas />
          </div>
        </div>
      </div>
    </section>
  );
}
