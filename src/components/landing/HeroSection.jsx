import React from 'react';
import { motion } from 'framer-motion';
import FloatingBlobs from './FloatingBlobs';

const LOGO_URL = "/images/logo.png";

const particles = [
  { x: '12%', y: '20%', size: 3, delay: 0, duration: 6 },
  { x: '88%', y: '15%', size: 2, delay: 1.2, duration: 8 },
  { x: '6%', y: '55%', size: 4, delay: 0.5, duration: 7 },
  { x: '92%', y: '60%', size: 2, delay: 2, duration: 9 },
  { x: '20%', y: '80%', size: 3, delay: 1.5, duration: 6.5 },
  { x: '75%', y: '82%', size: 2, delay: 0.8, duration: 7.5 },
  { x: '50%', y: '10%', size: 2, delay: 2.2, duration: 8.5 },
  { x: '35%', y: '88%', size: 3, delay: 0.3, duration: 6 },
];

const orbs = [
  { x: '5%', y: '25%', size: 180, color: '#f7b7d6', opacity: 0.12, duration: 14 },
  { x: '78%', y: '10%', size: 220, color: '#e8b4f8', opacity: 0.10, duration: 18 },
  { x: '80%', y: '65%', size: 160, color: '#f7b7d6', opacity: 0.09, duration: 12 },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20" style={{ background: 'linear-gradient(160deg, #fff5f9 0%, #fff 45%, #f8f0ff 100%)' }}>
      <FloatingBlobs />

      {/* Ambient orbs */}
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute hidden lg:block pointer-events-none"
          style={{ left: orb.x, top: orb.y }}
          animate={{ scale: [1, 1.15, 1], opacity: [orb.opacity, orb.opacity * 1.5, orb.opacity] }}
          transition={{ duration: orb.duration, repeat: Infinity, ease: 'easeInOut', delay: i * 1.5 }}
        >
          <div style={{
            width: orb.size,
            height: orb.size,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            filter: 'blur(40px)',
          }} />
        </motion.div>
      ))}

      {/* Floating particles */}
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute hidden lg:block pointer-events-none rounded-full bg-[#f46da0]"
          style={{ left: p.x, top: p.y, width: p.size, height: p.size, opacity: 0.35 }}
          animate={{ y: [-8, 8, -8], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: p.duration, repeat: Infinity, ease: 'easeInOut', delay: p.delay }}
        />
      ))}

      {/* Decorative ring */}
      <motion.div
        className="absolute hidden lg:block pointer-events-none"
        style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      >
        <div style={{
          width: 700,
          height: 700,
          borderRadius: '50%',
          border: '1px solid rgba(247,183,214,0.12)',
        }} />
      </motion.div>
      <motion.div
        className="absolute hidden lg:block pointer-events-none"
        style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
        animate={{ rotate: -360 }}
        transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
      >
        <div style={{
          width: 900,
          height: 900,
          borderRadius: '50%',
          border: '1px solid rgba(232,180,248,0.08)',
        }} />
      </motion.div>

      <div className="relative z-10 w-full max-w-3xl mx-auto px-8 py-24 flex flex-col text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[#f46da0] text-xs font-semibold tracking-[0.2em] uppercase mb-10 flex items-center justify-center gap-3"
        >
          <img src={LOGO_URL} alt="Medytuj" className="w-5 h-5 opacity-80" />
          Medytuj z Medytuj
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-6xl lg:text-7xl font-light text-[#2d2038] leading-[1.08] mb-8"
          style={{ fontFamily: "'DM Serif Display', serif", letterSpacing: '-0.02em' }}
        >
          Medytacje stworzone<br />
          dla Ciebie — by wzmacniać<br />
          <em className="italic text-[#f46da0]">wdzięczność każdego dnia.</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.38 }}
          className="text-[17px] text-[#000000]/60 font-light leading-[1.75] mb-12 max-w-xl mx-auto"
        >
          Medytuj na podstawie tego, za co jesteś wdzięczny w swoim życiu — tworzy
          dla Ciebie medytację skrojoną dokładnie pod Ciebie. Twoja własna, niepowtarzalna sesja.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.52 }}
          className="flex flex-wrap items-center justify-center gap-5"
        >
          <motion.a
            href="#pobierz-aplikacje"
            animate={{ scale: [1, 1.045, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.06, boxShadow: '0 8px 32px rgba(244,109,160,0.38)' }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#f46da0] text-white text-sm font-semibold rounded-full shadow-[0_4px_20px_rgba(244,109,160,0.32)] transition-shadow duration-200"
          >
            <span>✨</span>
            Pobierz aplikację
          </motion.a>
          <a
            href="#jak-dziala"
            className="text-sm text-[#000000]/50 hover:text-[#f46da0] transition-colors duration-200 font-light"
          >
            Jak to działa?
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.75 }}
          className="mt-16 pt-10 border-t border-[#f7b7d6]/20"
        >
          <p className="text-xs text-[#000000]/35 font-light tracking-wide uppercase mb-3">
            14 DNI BEZPŁATNIE · DARMOWY OKRES PRÓBNY
          </p>
          <div className="flex items-center justify-center gap-2">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-3.5 h-3.5 text-[#f46da0]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            ))}
            <span className="text-xs text-[#000000]/45 font-light ml-1">Oceń Medytuj w App Store lub Google Play</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}