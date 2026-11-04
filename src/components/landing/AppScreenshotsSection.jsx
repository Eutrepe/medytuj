import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedAura from './AnimatedAura';

const screenshots = [
  {
    url: "/images/screen-welcome.png",
    label: "Powitanie",
    description: "Zacznij swoją codzienną praktykę.",
  },
  {
    url: "/images/screen-conversation.png",
    label: "Rozmowa",
    description: "Powiedz, za co czujesz dzisiaj wdzięczność.",
  },
  {
    url: "/images/screen-generating.png",
    label: "Generowanie medytacji",
    description: "Aplikacja tworzy personalizowaną medytację prowadzoną specjalnie dla Ciebie.",
  },
  {
    url: "/images/screen-meditation.png",
    label: "Medytacja",
    description: "Usiądź wygodnie, zamknij oczy i Medytuj.",
  },
];

export default function AppScreenshotsSection() {
  const [active, setActive] = useState(1);

  return (
    <section className="relative py-28 overflow-hidden bg-white">
      <AnimatedAura
        className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        color="#f7b7d6"
        size={700}
        opacity={0.06}
        duration={10}
        delay={0}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-8 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-15% 0px' }}
          className="text-center mb-16"
        >
          <p className="text-[#f46da0] text-sm font-medium tracking-widest uppercase mb-4">
            Aplikacja
          </p>
          <h2 className="text-4xl md:text-5xl font-light text-[#2d2038] leading-[1.12]" style={{ fontFamily: "'DM Serif Display', serif", letterSpacing: '-0.02em' }}>
            Zobacz, jak wygląda<br />
            <em className="italic text-[#f46da0]">Medytuj w akcji.</em>
          </h2>
        </motion.div>

        {/* Phones layout */}
        <div className="flex items-end justify-center gap-4 md:gap-6 lg:gap-8">
          {screenshots.map((s, i) => {
            const isCenter = i === active;
            const offset = i - active;
            return (
              <motion.div
                key={i}
                onClick={() => setActive(i)}
                animate={{
                  scale: isCenter ? 1 : 0.82,
                  y: isCenter ? 0 : 32,
                  opacity: isCenter ? 1 : 0.55,
                  rotateY: offset * -8,
                }}
                transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                className="relative cursor-pointer flex-shrink-0"
                style={{ zIndex: isCenter ? 10 : 5 - Math.abs(offset) }}
              >
                {/* Phone frame */}
                <div className={`relative rounded-[2.8rem] overflow-hidden shadow-2xl transition-shadow duration-300 ${isCenter ? 'shadow-[#f7b7d6]/50' : 'shadow-black/10'}`}
                  style={{ width: 220, height: 474 }}
                >
                  {/* Notch */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-5 bg-white rounded-b-2xl z-10" />
                  <img
                    src={s.url}
                    alt={s.label}
                    className="w-full h-full object-cover"
                  />
                  {/* Shine overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Pink glow under active */}
                {isCenter && (
                  <motion.div
                    layoutId="glow"
                    className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-36 h-8 rounded-full blur-2xl"
                    style={{ background: 'radial-gradient(ellipse, rgba(244,109,160,0.45) 0%, transparent 70%)' }}
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Label + description */}
        <div className="mt-10 text-center min-h-[64px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-sm font-semibold text-[#f46da0] tracking-widest uppercase mb-1">
                {screenshots[active].label}
              </p>
              <p className="text-[#424242]/55 font-light text-base max-w-xs mx-auto">
                {screenshots[active].description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2.5 mt-6">
          {screenshots.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`rounded-full transition-all duration-300 ${i === active ? 'w-6 h-2 bg-[#f46da0]' : 'w-2 h-2 bg-[#f7b7d6]/60'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}