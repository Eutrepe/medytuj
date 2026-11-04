import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Clock, User, Brain, Smile } from 'lucide-react';
import AnimatedAura from './AnimatedAura';

const LOGO_URL = "/images/logo.png";

const benefits = [
  {
    icon: Heart,
    title: "Uczucie wdzięczności zawsze pod ręką",
    description: "Medytuj wtedy, kiedy tego potrzebujesz. Niech uczucie wdzięczności rośnie w Tobie każdego dnia.",
    color: "#ff8fab",
    bg: "rgba(255,143,171,0.08)",
  },
  {
    icon: Sparkles,
    title: "Medytacja stworzona dokładnie dla Ciebie",
    description: "Każda sesja powstaje po krótkiej rozmowie o tym, co czujesz. AI generuje medytację personalizowaną specjalnie dla Ciebie.",
    color: "#c084fc",
    bg: "rgba(192,132,252,0.08)",
  },
  {
    icon: Clock,
    title: "10 min dziennie wystarczy",
    description: "Nawet krótka, szczera chwila z wdzięcznością potrafi zmienić perspektywę. Sesje dopasowane do Twojego rytmu.",
    color: "#60a5fa",
    bg: "rgba(96,165,250,0.08)",
  },
  {
    icon: User,
    title: "Twoje emocje się zmieniają. Medytuj nadąża.",
    description: "Aplikacja pyta, jak się teraz czujesz — i odpowiada medytacją skrojoną pod ten konkretny stan.",
    color: "#34d399",
    bg: "rgba(52,211,153,0.08)",
  },
  {
    icon: Brain,
    title: "Wdzięczność, którą naprawdę poczujesz",
    description: "Regularna praktyka wycisza umysł i buduje odporność emocjonalną. Medytuj pomaga Ci ją zakorzenić.",
    color: "#fb923c",
    bg: "rgba(251,146,60,0.08)",
  },
  {
    icon: Smile,
    title: "Dopiero zaczynasz? To właśnie Twoje miejsce",
    description: "Medytuj prowadzi Cię ciepłym głosem. Nie musisz znać żadnych technik. Wystarczy, że tu jesteś.",
    color: "#f46da0",
    bg: "rgba(244,109,160,0.08)",
  }
];

export default function BenefitsSection() {
  return (
    <section id="korzysci" className="relative py-32 overflow-hidden" style={{ background: 'linear-gradient(180deg, #fff0f8 0%, #fff 60%, #f5f0ff 100%)' }}>
      <AnimatedAura
        className="top-1/2 right-0"
        color="#f7b7d6"
        size={600}
        opacity={0.05}
        duration={10}
        delay={0}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-8 lg:px-12 text-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          viewport={{ once: true, margin: '-20% 0px -20% 0px' }}
          className="mb-20"
        >
          <p className="text-[#f46da0] text-sm font-medium tracking-widest uppercase mb-6 flex items-center justify-center gap-3">
            <img src={LOGO_URL} alt="Medytuj" className="w-5 h-5 opacity-80" />
            Dlaczego Medytuj?
          </p>
          <h2 className="text-4xl md:text-5xl font-light text-[#2d2038] leading-[1.12] mx-auto" style={{ fontFamily: "'DM Serif Display', serif", letterSpacing: '-0.02em' }}>
            Medytuj tworzy dla Ciebie<br />
            <em className="italic text-[#f46da0]">personalizowane medytacje w oparciu o krótką rozmowę</em>
          </h2>
          <p className="text-[#000000]/55 font-light leading-relaxed text-base max-w-md mx-auto mt-6">
            Medytuj łączy technologię AI z empatycznym prowadzeniem i dopasowaniem do Ciebie. To nie jest zamknięta biblioteka gotowych nagrań. To medytacja tworzona dla Ciebie. Tu i teraz.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, delay: index * 0.08, ease: [0.4, 0, 0.2, 1] }}
              viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
              whileHover={{ y: -6, scale: 1.02, transition: { duration: 0.22 } }}
              className="group relative p-8 rounded-3xl border border-[#f7b7d6]/15 bg-white/70 backdrop-blur-sm hover:bg-white hover:shadow-2xl hover:shadow-[#f7b7d6]/20 hover:border-[#f7b7d6]/40 transition-all duration-300 cursor-default text-left overflow-hidden"
            >
              {/* Animated gradient bg on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl"
                style={{ background: `radial-gradient(ellipse at 10% 10%, ${benefit.bg} 0%, transparent 70%)` }}
              />
              {/* Corner shimmer */}
              <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-0 group-hover:opacity-60 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(circle, ${benefit.color}30 0%, transparent 70%)` }} />

              <div className="relative z-10">
                {/* Icon with animated ring */}
                <div className="relative w-14 h-14 mb-6">
                  <motion.div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100"
                    style={{ background: `${benefit.color}18`, boxShadow: `0 0 20px ${benefit.color}30` }}
                    transition={{ duration: 0.3 }}
                  />
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                    style={{ background: benefit.bg }}
                  >
                    <benefit.icon style={{ width: '22px', height: '22px', color: benefit.color }} />
                  </div>
                </div>

                {/* Text */}
                <h3 className="text-[15px] font-semibold text-[#2d2d2d] mb-3 leading-snug tracking-[-0.01em]">
                  {benefit.title}
                </h3>
                <p className="text-[#000000]/50 font-light leading-relaxed text-sm">
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          viewport={{ once: true, margin: '-20% 0px -20% 0px' }}
        >
          <a
            href="#pobierz-aplikacje"
            className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#f46da0] text-white rounded-full hover:bg-[#f32578] transition-colors duration-200 text-sm font-medium"
          >
            Zapisz się na listę oczekujących
          </a>
        </motion.div>
      </div>
    </section>
  );
}