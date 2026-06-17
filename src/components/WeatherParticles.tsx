"use client";

import { useEffect, useRef } from "react";

interface WeatherParticlesProps {
  season: "spring" | "summer" | "monsoon" | "winter";
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: string;
  rotation?: number;
  rotationSpeed?: number;
  waveFrequency?: number;
  waveAmplitude?: number;
}

export default function WeatherParticles({ season }: WeatherParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let particles: Particle[] = [];
    const maxParticles = {
      spring: 40,
      summer: 25,
      monsoon: 120,
      winter: 80,
    }[season];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Initializer based on season
    const createParticle = (init = false): Particle => {
      const w = canvas.width;
      const h = canvas.height;

      const x = Math.random() * w;
      // If initializing, scatter across screen; if during loop, spawn at top/edges
      const y = init ? Math.random() * h : -20;

      if (season === "winter") {
        // Snowfall
        return {
          x,
          y,
          vx: Math.random() * 1.2 - 0.6,
          vy: Math.random() * 1.5 + 0.8,
          size: Math.random() * 3 + 1.5,
          opacity: Math.random() * 0.7 + 0.3,
          color: "255, 255, 255",
          waveFrequency: Math.random() * 0.02 + 0.01,
          waveAmplitude: Math.random() * 1.5 + 0.5,
        };
      } else if (season === "monsoon") {
        // Fast slanted rain
        return {
          x,
          y,
          vx: -2 - Math.random() * 2, // Slanted left
          vy: 8 + Math.random() * 6,  // Fast fall
          size: Math.random() * 1.5 + 0.8,
          opacity: Math.random() * 0.3 + 0.1,
          color: "174, 219, 230",
        };
      } else if (season === "spring") {
        // Falling petals
        return {
          x,
          y,
          vx: Math.random() * 1 - 0.2,
          vy: Math.random() * 1.2 + 0.6,
          size: Math.random() * 6 + 4,
          opacity: Math.random() * 0.6 + 0.4,
          color: Math.random() > 0.4 ? "244, 185, 201" : "212, 163, 115", // Pink or gold petals
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: Math.random() * 0.03 - 0.015,
        };
      } else {
        // Summer glowing dust motes / sunbeams
        return {
          x,
          y: init ? Math.random() * h : h + 20, // Spawn from bottom
          vx: Math.random() * 0.4 - 0.2,
          vy: -Math.random() * 0.8 - 0.3, // Float up
          size: Math.random() * 4 + 2,
          opacity: Math.random() * 0.5 + 0.1,
          color: "212, 163, 115", // Soft golden amber
        };
      }
    };

    // Populate initial particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push(createParticle(true));
    }

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, index) => {
        ctx.save();
        ctx.globalAlpha = p.opacity;

        if (season === "winter") {
          // Draw soft snow circle
          const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
          gradient.addColorStop(0, `rgba(${p.color}, 1)`);
          gradient.addColorStop(1, `rgba(${p.color}, 0)`);
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();

          // Wave drift
          p.x += Math.sin(p.y * (p.waveFrequency || 0.01)) * (p.waveAmplitude || 1) * 0.1;
        } else if (season === "monsoon") {
          // Draw rain streak
          ctx.strokeStyle = `rgba(${p.color}, 0.7)`;
          ctx.lineWidth = p.size;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.vx * 1.5, p.y + p.vy * 1.5);
          ctx.stroke();
        } else if (season === "spring") {
          // Draw petal (oval/leaf shape)
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation || 0);
          ctx.fillStyle = `rgb(${p.color})`;
          ctx.beginPath();
          // Draw standard petal oval
          ctx.ellipse(0, 0, p.size, p.size / 2, 0, 0, Math.PI * 2);
          ctx.fill();

          p.rotation = (p.rotation || 0) + (p.rotationSpeed || 0);
        } else {
          // Summer warm sun motes
          const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2);
          gradient.addColorStop(0, `rgba(${p.color}, 0.8)`);
          gradient.addColorStop(1, `rgba(${p.color}, 0)`);
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();

        // Update positions
        p.x += p.vx;
        p.y += p.vy;

        // Reset particles that go off boundaries
        const offLeft = p.x < -100;
        const offRight = p.x > canvas.width + 100;
        const offBottom = p.y > canvas.height + 20;
        const offTop = p.y < -20;

        if (season === "summer") {
          if (offTop || offLeft || offRight) {
            particles[index] = createParticle(false);
          }
        } else {
          if (offBottom || offLeft || offRight) {
            particles[index] = createParticle(false);
          }
        }
      });

      animationId = requestAnimationFrame(drawParticles);
    };

    drawParticles();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, [season]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-30 opacity-70"
    />
  );
}
