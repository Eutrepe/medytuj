import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Sparkles, Headphones } from 'lucide-react';
import AnimatedAura from './AnimatedAura';

const LOGO_URL = "/images/logo.png";

const steps = [
  {
    icon: MessageCircle,
    step: "01",
    title: "Powiedz, za co jesteś wdzięczny",
    description: "Aplikacja zapyta Cię za co czujesz dzisiaj wdzięczność. Możesz wybrać temat z listy lub opowiedzieć własnymi słowami o dobrych rzeczach w Twoim życiu.",
    image: "/images/step-conversation.jpg",
  },
  {
    icon: Sparkles,
    step: "02",
    title: "Aplikacja tworzy medytację dla Ciebie",
    description: "Na podstawie tego, co napisałeś, agent generuje personalizowaną medytację wdzięczności, aby to uczucie mogło w Tobie rosnąć.",
    image: "/images/step-generating.jpg",
  },
  {
    icon: Headphones,
    step: "03",
    title: "Zamknij oczy i Medytuj",
    description: "Spokojny, ciepły głos prowadzi Cię przez medytację skrojoną pod Twoje potrzeby. Poczujesz jeszcze większą wdzięczność za to, co Cię spotyka.",
    image: "/images/step-meditation.jpg",
  }
];

export default function HowItWorksSection() {
  return (
    <section id="jak-dziala" className="relative py-32 overflow-hidden" style={{ background: 'linear-gradient(170deg, #fff 0%, #fff5fb 100%)' }}>
      <AnimatedAura
        className="top-1/2 left-0"
        color="#f7b7d6"
        size={500}
        opacity={0.05}
        duration={9}
        delay={1}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-8 lg:px-12 text-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          viewport={{ once: true, margin: '-20% 0px -20% 0px' }}
          className="mb-24"
        >
          <p className="text-[#f46da0] text-sm font-medium tracking-widest uppercase mb-6 flex items-center justify-center gap-3">
            <img src={LOGO_URL} alt="Medytuj" className="w-5 h-5 opacity-80" />
            Jak to działa?
          </p>
          <h2 className="text-4xl md:text-5xl font-light text-[#2d2038] leading-[1.12] mx-auto" style={{ fontFamily: "'DM Serif Display', serif", letterSpacing: '-0.02em' }}>
            Trzy kroki do medytacji,<br />
            <em className="italic text-[#f46da0]">po której wdzięczność rozkwita.</em>
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="relative grid md:grid-cols-3 gap-5 mb-16">
          {/* Connector lines (desktop only) */}
          <div className="hidden md:block absolute top-14 left-[33%] right-[33%] h-px pointer-events-none overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 1.2, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
              viewport={{ once: true }}
              className="h-full origin-left"
              style={{ background: 'linear-gradient(90deg, rgba(244,109,160,0.4) 0%, rgba(244,109,160,0.15) 50%, rgba(244,109,160,0.4) 100%)' }}
            />
          </div>

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, delay: index * 0.15, ease: [0.4, 0, 0.2, 1] }}
              viewport={{ once: true, margin: '-20% 0px -20% 0px' }}
              whileHover={{ y: -6, transition: { duration: 0.22 } }}
              className="group relative p-10 lg:p-11 rounded-3xl border border-[#f7b7d6]/20 bg-white/80 backdrop-blur-sm hover:border-[#f7b7d6]/50 hover:bg-white hover:shadow-2xl hover:shadow-[#f7b7d6]/20 transition-all duration-500 overflow-hidden cursor-default"
            >
              {/* Glow bg */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(247,183,214,0.14) 0%, transparent 70%)' }} />

              {/* Top glow line */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(244,109,160,0.6), transparent)' }} />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-9">
                  {/* Icon with pulse ring */}
                  <div className="relative">
                    <motion.div
                      className="absolute inset-0 rounded-2xl"
                      animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0, 0.3] }}
                      transition={{ duration: 3, repeat: Infinity, delay: index * 0.8 }}
                      style={{ background: 'rgba(244,109,160,0.15)', borderRadius: '16px' }}
                    />
                    <div className="relative w-12 h-12 rounded-2xl bg-[#f7b7d6]/12 flex items-center justify-center group-hover:bg-[#f7b7d6]/25 group-hover:scale-110 transition-all duration-300"
                      style={{ boxShadow: '0 0 0 0 rgba(244,109,160,0)' }}>
                      <step.icon className="w-5 h-5 text-[#f46da0]" />
                    </div>
                  </div>
                  <span className="text-5xl font-extralight text-[#f7b7d6]/20 leading-none select-none tabular-nums group-hover:text-[#f7b7d6]/40 transition-colors duration-300">{step.step}</span>
                </div>

                <h3 className="text-[17px] font-semibold text-[#000000] mb-4 leading-snug tracking-[-0.01em]">
                  {step.title}
                </h3>
                <p className="text-[#000000]/50 font-light leading-relaxed text-sm">
                  {step.description}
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