import React from 'react';
import { motion } from 'framer-motion';
import AnimatedAura from './AnimatedAura';

const LOGO_URL = "/images/logo.png";

const testimonials = [
  {
    initials: "A.K.",
    name: "Ania, 34 lata",
    tag: "mama trójki dzieci",
    story: "Powiedziałam aplikacji, że jestem wdzięczna za spokojny poranek z kawą, kiedy dzieci jeszcze spały. To tylko 10 minut — ale moje 10 minut. Medytuj stworzył sesję dokładnie o tym uczuciu. Po raz pierwszy poczułam, że medytacja mówi o moim życiu, nie o czyimś.",
    highlight: "Pierwszy raz medytacja mówiła o moim życiu.",
  },
  {
    initials: "M.W.",
    name: "Michał, 41 lat",
    tag: "freelancer, Warszawa",
    story: "Wpisałem, że jestem wdzięczny za zdrowie taty po operacji. Aplikacja zbudowała wokół tego całą medytację — o uldze, o obecności, o docenieniu. Słuchałem w samochodzie i musiałem się zatrzymać, bo się wzruszyłem. Tego nie da się zaplanować w gotowym nagraniu.",
    highlight: "Tego nie da się zaplanować w gotowym nagraniu.",
  },
  {
    initials: "K.N.",
    name: "Kasia, 28 lat",
    tag: "psycholożka",
    story: "Napisałam, że jestem wdzięczna za przyjaciółkę, która zadzwoniła kiedy było ciężko. Medytuj stworzył sesję o więzi, o byciu widzianą. Poczułam coś, czego nie czułam przy żadnej innej aplikacji — że ktoś naprawdę słucha. Nawet jeśli to AI.",
    highlight: "Poczułam, że ktoś naprawdę słucha.",
  }
];

export default function TestimonialsSection() {
  return (
    <section className="relative py-32 overflow-hidden" style={{ background: '#fafafa' }}>
      <AnimatedAura
        className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        color="#f7b7d6"
        size={700}
        opacity={0.06}
        duration={10}
        delay={0}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-8 lg:px-12 text-center">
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
            Historie użytkowników
          </p>
          <h2 className="text-4xl md:text-5xl font-light text-[#424242] leading-[1.15] mx-auto" style={{ letterSpacing: '-0.02em' }}>
            Ich wdzięczność.<br />
            <span className="text-[#f46da0]">Ich własna medytacja.</span>
          </h2>
        </motion.div>

        {/* Testimonial cards */}
        <div className="grid md:grid-cols-3 gap-5 mb-16">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
              viewport={{ once: true, margin: '-20% 0px -20% 0px' }}
              className="group relative flex flex-col p-9 rounded-3xl border border-[#f7b7d6]/12 bg-white hover:border-[#f7b7d6]/40 hover:bg-[#fff8fb] transition-all duration-500 overflow-hidden cursor-default"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(247,183,214,0.09) 0%, transparent 70%)' }} />

              <div className="relative z-10 flex flex-col flex-1">
                {/* Quote mark */}
                <span className="text-5xl font-light text-[#f7b7d6]/40 leading-none mb-4 select-none">&ldquo;</span>

                <p className="text-[#424242]/58 font-light leading-[1.8] text-[14px] mb-6 flex-1">
                  {t.story}
                </p>

                <p className="text-[#f46da0] font-medium text-[14px] italic mb-8 leading-snug">
                  &ldquo;{t.highlight}&rdquo;
                </p>

                <div className="flex items-center gap-3 pt-6 border-t border-[#f7b7d6]/15">
                  <div className="w-10 h-10 rounded-full bg-[#f7b7d6]/20 flex items-center justify-center shrink-0">
                    <span className="text-[#f46da0] text-xs font-semibold">{t.initials}</span>
                  </div>
                  <div>
                    <p className="text-[#424242] text-sm font-semibold tracking-[-0.01em]">{t.name}</p>
                    <p className="text-[#424242]/38 text-xs font-light">{t.tag}</p>
                  </div>
                </div>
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
            href="#lista-oczekujacych"
            className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#f46da0] text-white rounded-full hover:bg-[#f32578] transition-colors duration-200 text-sm font-medium"
          >
            Zapisz się na listę oczekujących
          </a>
        </motion.div>
      </div>
    </section>
  );
}