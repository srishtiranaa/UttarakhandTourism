"use client";

import { motion } from "framer-motion";
import { Flower, Sun, CloudRain, Snowflake } from "lucide-react";

export type Season = "spring" | "summer" | "monsoon" | "winter";

interface SeasonalSelectorProps {
  currentSeason: Season;
  onChangeSeason: (season: Season) => void;
}

const seasons: { id: Season; label: string; icon: any; color: string }[] = [
  { id: "spring", label: "Spring", icon: Flower, color: "text-rose-500" },
  { id: "summer", label: "Summer", icon: Sun, color: "text-amber-500" },
  { id: "monsoon", label: "Monsoon", icon: CloudRain, color: "text-cyan-500" },
  { id: "winter", label: "Winter", icon: Snowflake, color: "text-blue-400" },
];

export default function SeasonalSelector({ currentSeason, onChangeSeason }: SeasonalSelectorProps) {
  return (
    <div className="fixed bottom-8 right-6 z-40 flex flex-col items-end gap-2.5">
      {/* Small floating neumorphic tooltip label */}
      <div className="px-3.5 py-1.5 rounded-full text-[10px] uppercase font-bold tracking-widest glass-panel text-theme-primary border border-white/25 shadow-md select-none pointer-events-none transition-colors duration-1000">
        Simulate Season
      </div>

      {/* Floating control capsule */}
      <div className="flex items-center gap-1.5 p-2 rounded-full glass-panel shadow-2xl border border-white/20 transition-all duration-1000">
        {seasons.map((season) => {
          const Icon = season.icon;
          const isActive = currentSeason === season.id;

          return (
            <button
              key={season.id}
              onClick={() => onChangeSeason(season.id)}
              className="relative p-3 rounded-full text-theme-primary/60 hover:text-theme-primary transition-all duration-300 group cursor-pointer"
              title={`Switch to ${season.label}`}
            >
              {/* Active Background Slide */}
              {isActive && (
                <motion.span
                  layoutId="activeSeasonBg"
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className="absolute inset-0 bg-theme-primary/10 rounded-full border border-theme-primary/15"
                />
              )}
              
              {/* Icon */}
              <div className={`relative z-10 transition-colors ${isActive ? season.color : "group-hover:text-theme-primary"}`}>
                <Icon className="w-5 h-5 stroke-[1.8]" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
