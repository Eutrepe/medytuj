import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const LOGO_URL = "/images/logo.png";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/80 backdrop-blur-2xl border-b border-[#f7b7d6]/20 shadow-sm shadow-[#f7b7d6]/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-8 lg:px-12 py-5 flex items-center justify-between">
        <a href="/" className="flex items-center gap-3">
          <motion.img
            src={LOGO_URL}
            alt="Medytuj"
            className="h-8 w-auto"
            whileHover={{ rotate: [0, -8, 8, 0], scale: 1.1 }}
            transition={{ duration: 0.5 }}
          />
          <span className="text-base font-light text-[#000000] tracking-wide">Medytuj</span>
        </a>

        <div className="hidden md:flex items-center gap-10">
          <a
            href="#jak-dziala"
            className="text-sm font-light text-[#000000]/60 hover:text-[#f46da0] transition-colors duration-200"
          >
            Jak to działa
          </a>
          <a
            href="#korzysci"
            className="text-sm font-light text-[#000000]/60 hover:text-[#f46da0] transition-colors duration-200"
          >
            Korzyści
          </a>
          <motion.a
            href="#pobierz-aplikacje"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="px-5 py-2.5 bg-[#f46da0] text-white text-sm font-medium rounded-full hover:bg-[#e55a8f] transition-colors duration-200 shadow-sm shadow-[#f46da0]/30"
          >
            Pobierz aplikację 🌸
          </motion.a>
        </div>
      </div>
    </motion.nav>
  );
}