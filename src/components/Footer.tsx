"use client";

import { useEffect, useRef } from "react";
import { Compass, Mail, Phone, MapPin, Heart } from "lucide-react";

interface Star {
  x: number;
  y: number;
  size: number;
  alpha: number;
  speed: number;
}

export default function Footer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let stars: Star[] = [];
    const maxStars = 60;

    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || 450;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Initialize stars
    for (let i = 0; i < maxStars; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * (canvas.height * 0.7), // Stay in the upper night sky
        size: Math.random() * 1.5 + 0.5,
        alpha: Math.random(),
        speed: Math.random() * 0.02 + 0.005,
      });
    }

    const drawStars = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "rgba(10, 25, 20, 1)"; // Night sky color base
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      stars.forEach((star) => {
        // Twinkling logic
        star.alpha += star.speed;
        if (star.alpha > 1 || star.alpha < 0) {
          star.speed = -star.speed;
        }

        ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0, star.alpha)})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animationId = requestAnimationFrame(drawStars);
    };

    drawStars();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <footer className="relative bg-[#0a1914] text-white pt-24 pb-12 overflow-hidden">
      {/* Starry Night Canvas Background */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />

      {/* Mountain Silhouettes at the bottom of night sky */}
      <div className="absolute inset-x-0 bottom-[350px] w-full z-1 pointer-events-none opacity-20 text-[#0d211b]">
        <svg viewBox="0 0 1440 320" fill="currentColor" className="w-full h-auto min-h-[150px]">
          <path d="M0,220 L180,120 L400,240 L650,110 L920,230 L1150,130 L1440,250 L1440,320 L0,320 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b border-white/10">
          
          {/* Logo & Intro */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <a href="#hero" className="flex items-center gap-2 text-white font-serif text-2xl font-bold tracking-wide">
              <Compass className="w-6 h-6 stroke-[1.5] text-theme-accent" />
              <span>Uttarakhand</span>
            </a>
            <p className="text-sm text-zinc-400 font-light leading-relaxed max-w-sm">
              Discover Uttarakhand, the sacred mountain state where pristine nature, high adventure, and ancient spiritual heritage unify into a timeless journey.
            </p>
            <div className="flex flex-col gap-3.5 text-xs text-zinc-400">
              <span className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-theme-accent" />
                Uttarakhand Tourism Board, Dehradun, India
              </span>
              <span className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-theme-accent" />
                info@uttarakhandtourism.gov.in
              </span>
              <span className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-theme-accent" />
                +91-135-2437200
              </span>
            </div>
          </div>

          {/* Directory Column 1 */}
          <div className="flex flex-col gap-5">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-theme-accent">
              Travel Guide
            </h4>
            <nav className="flex flex-col gap-3 text-sm text-zinc-400">
              <a href="#destinations" className="hover:text-white transition-colors">Nainital</a>
              <a href="#destinations" className="hover:text-white transition-colors">Mussoorie</a>
              <a href="#destinations" className="hover:text-white transition-colors">Rishikesh</a>
              <a href="#destinations" className="hover:text-white transition-colors">Auli</a>
              <a href="#destinations" className="hover:text-white transition-colors">Valley of Flowers</a>
            </nav>
          </div>

          {/* Directory Column 2 */}
          <div className="flex flex-col gap-5">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-theme-accent">
              Adventure
            </h4>
            <nav className="flex flex-col gap-3 text-sm text-zinc-400">
              <a href="#features" className="hover:text-white transition-colors">Skiing in Auli</a>
              <a href="#features" className="hover:text-white transition-colors">White River Rafting</a>
              <a href="#features" className="hover:text-white transition-colors">Valley Trekking</a>
              <a href="#features" className="hover:text-white transition-colors">Paragliding heights</a>
            </nav>
          </div>

          {/* Directory Column 3 */}
          <div className="flex flex-col gap-5">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-theme-accent">
              Culture & Heritage
            </h4>
            <nav className="flex flex-col gap-3 text-sm text-zinc-400">
              <a href="#gallery" className="hover:text-white transition-colors">Aipan Folk Art</a>
              <a href="#gallery" className="hover:text-white transition-colors">Char Dham shrines</a>
              <a href="#gallery" className="hover:text-white transition-colors">Mountain Cuisine</a>
              <a href="#gallery" className="hover:text-white transition-colors">Local Festivals</a>
            </nav>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-zinc-500 gap-4">
          <p>© {new Date().getFullYear()} Uttarakhand Tourism. All Rights Reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-rose-500 fill-rose-500" /> for the land of Gods.
          </p>
        </div>
      </div>
    </footer>
  );
}
