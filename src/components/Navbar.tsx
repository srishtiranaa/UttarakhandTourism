"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Compass, Menu, X } from "lucide-react";

const navLinks = [
  { name: "Discover", href: "#hero" },
  { name: "Destinations", href: "#destinations" },
  { name: "Experiences", href: "#features" },
  { name: "3D Map", href: "#interactive-map" },
  { name: "Gallery", href: "#gallery" },
  { name: "Journals", href: "#testimonials" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled ? "py-4" : "py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => handleScrollTo(e, "#hero")}
          className="flex items-center gap-2 text-theme-primary font-serif text-xl md:text-2xl font-bold tracking-wide transition-colors duration-500"
        >
          <Compass className="w-6 h-6 stroke-[1.5] text-theme-accent" />
          <span>Uttarakhand</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1.5 p-1.5 rounded-full glass-panel shadow-sm transition-colors duration-1000">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="px-5 py-2.5 rounded-full text-sm font-medium text-theme-primary/80 hover:text-theme-primary transition-all duration-300 relative group overflow-hidden"
            >
              <span className="relative z-10">{link.name}</span>
              <span className="absolute inset-0 bg-theme-secondary/20 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300 origin-center -z-0" />
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          <a
            href="#destinations"
            onClick={(e) => handleScrollTo(e, "#destinations")}
            className="px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider text-theme-bg bg-theme-primary hover:bg-theme-primary/95 transition-all duration-300 shadow-sm shadow-theme-primary/10 hover:shadow-md"
          >
            Start Journey
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-full text-theme-primary glass-panel transition-colors duration-500"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="absolute top-full left-0 w-full glass-panel py-6 px-8 flex flex-col gap-4 shadow-xl border-t border-white/10 md:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="py-3 text-lg font-medium text-theme-primary border-b border-theme-primary/10 hover:pl-2 transition-all duration-300"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#destinations"
            onClick={(e) => handleScrollTo(e, "#destinations")}
            className="mt-4 w-full py-4 text-center rounded-full text-sm font-semibold uppercase tracking-wider text-theme-bg bg-theme-primary hover:bg-theme-primary/90 transition-colors"
          >
            Start Journey
          </a>
        </motion.div>
      )}
    </motion.header>
  );
}
