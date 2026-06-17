"use client";

import { useState } from "react";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import DestinationJourney from "@/components/DestinationJourney";
import Features from "@/components/Features";
import InteractiveMap from "@/components/InteractiveMap";
import GalleryGrid from "@/components/GalleryGrid";
import SeasonalSelector, { Season } from "@/components/SeasonalSelector";
import WeatherParticles from "@/components/WeatherParticles";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  const [season, setSeason] = useState<Season>("spring");

  return (
    <SmoothScroll>
      <div className={`season-${season} min-h-screen flex flex-col relative`}>
        {/* Real-time Weather Particles Overlay */}
        <WeatherParticles season={season} />

        {/* Core Layout Components */}
        <Navbar />
        
        <main className="flex-1 flex flex-col">
          <Hero />
          
          <div className="relative z-10 bg-theme-bg/95 transition-colors duration-1000">
            <DestinationJourney />
            
            <div className="relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-theme-bg to-transparent pointer-events-none" />
              <Features />
            </div>
            
            <InteractiveMap />
            
            <GalleryGrid />
            
            <Testimonials />
          </div>
        </main>

        {/* Starry Night Footer */}
        <Footer />

        {/* Floating Seasonal Selector Controls */}
        <SeasonalSelector currentSeason={season} onChangeSeason={setSeason} />
      </div>
    </SmoothScroll>
  );
}
