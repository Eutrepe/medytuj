import React from 'react';
import { motion } from 'framer-motion';

const items = [
  "✦ Medytuj z Medytuj",
  "🌸 Personalizowane medytacje wdzięczności",
  "✦ 14 dni bezpłatnie",
  "🌸 AI generuje medytację specjalnie dla Ciebie",
  "✦ Dostępne na iOS i Android",
  "🌸 Twoja własna, niepowtarzalna sesja",
  "✦ Medytuj kiedy chcesz",
  "🌸 Wycisz umysł każdego dnia",
];

const TickerTrack = ({ reverse = false, speed = 30 }) => {
  const repeated = [...items, ...items, ...items];
  return (
    <div className="overflow-hidden whitespace-nowrap">
      <motion.div
        className="inline-flex gap-12"
        animate={{ x: reverse ? ['0%', '33.33%'] : ['0%', '-33.33%'] }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {repeated.map((item, i) => (
          <span key={i} className="text-sm font-medium tracking-wide inline-block">
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default function NewsTicker() {
  return (
    <div className="w-full overflow-hidden py-0">
      {/* Pink ticker */}
      <div className="bg-[#f46da0] text-white py-3 mb-0">
        <TickerTrack speed={35} />
      </div>
      {/* Soft pink ticker */}
      <div className="bg-[#fce8f1] text-[#c2527a] py-3">
        <TickerTrack reverse speed={28} />
      </div>
    </div>
  );
}