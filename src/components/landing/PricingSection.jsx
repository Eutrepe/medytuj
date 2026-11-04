import React from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import AnimatedAura from './AnimatedAura';

const LOGO_URL = "/images/logo.png";

const plans = [
  {
    name: 'Miesięczna',
    price: '39',
    period: 'zł / miesiąc',
    description: 'Idealna na start. Bez zobowiązań.',
    featured: false,
  },
  {
    name: 'Roczna',
    price: '399',
    period: 'zł / rok',
    description: 'Najwygodniejsze rozwiązanie wspierające Twoją regularną praktykę.',
    featured: true,
    badge: 'Najpopularniejsza',
    label: '2 miesiące gratis',
  },
  {
    name: 'Dożywotnia',
    price: '999',
    period: 'jednorazowo',
    description: 'Płacisz raz. Medytujesz zawsze.',
    featured: false,
    noTrial: true,
  },
];

const features = [
  'Agent AI wspierający Twoją codzienną praktykę',
  'Personalizowane medytacje wdzięczności',
  'Dostęp do Twoich ulubionych medytacji',
];

export default function PricingSection() {
  return (
    <section id="cennik" className="relative py-32 overflow-hidden" style={{ background: '#fdf8fb' }}>
      <AnimatedAura
        className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        color="#f7b7d6"
        size={700}
        opacity={0.07}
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
          className="mb-16"
        >
          <p className="text-[#f46da0] text-sm font-medium tracking-widest uppercase mb-6 flex items-center justify-center gap-3">
            <img src={LOGO_URL} alt="Medytuj" className="w-5 h-5 opacity-80" />
            Cennik
          </p>
          <h2 className="text-4xl md:text-5xl font-light text-[#2d2038] leading-[1.12]" style={{ fontFamily: "'DM Serif Display', serif", letterSpacing: '-0.02em' }}>
            Zyskaj dostęp do medytacji<br />
            <em className="italic text-[#f46da0]">stworzonych tylko dla Ciebie.</em>
          </h2>
          <p className="mt-6 text-[#424242]/55 font-light text-base max-w-md mx-auto">
            Każdy plan zawiera <strong className="text-[#f46da0] font-medium">14-dniowy bezpłatny okres próbny</strong>. Żadnych zobowiązań — anuluj kiedy chcesz.
          </p>
        </motion.div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6 mb-14">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.4, 0, 0.2, 1] }}
              viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
              className={`relative rounded-3xl p-8 text-left flex flex-col border transition-all duration-300 ${
                plan.featured
                  ? 'bg-[#f46da0] border-[#f46da0] text-white shadow-[0_8px_40px_rgba(244,109,160,0.30)]'
                  : 'bg-white border-[#f7b7d6]/20 hover:border-[#f7b7d6]/50 hover:shadow-lg hover:shadow-[#f7b7d6]/10'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-white text-[#f46da0] text-xs font-semibold px-4 py-1 rounded-full shadow-sm border border-[#f7b7d6]/30">
                  {plan.badge}
                </div>
              )}

              <div className="mb-6">
                <p className={`text-xs font-semibold tracking-widest uppercase mb-3 ${plan.featured ? 'text-white/70' : 'text-[#f46da0]'}`}>
                  {plan.name}
                </p>
                <div className="flex items-end gap-1 mb-2">
                  <span className={`text-5xl font-light ${plan.featured ? 'text-white' : 'text-[#424242]'}`} style={{ letterSpacing: '-0.03em' }}>
                    {plan.price}
                  </span>
                  <span className={`text-sm font-light mb-2 ${plan.featured ? 'text-white/70' : 'text-[#424242]/50'}`}>
                    {plan.period}
                  </span>
                </div>
                <p className={`text-sm font-light leading-relaxed ${plan.featured ? 'text-white/80' : 'text-[#424242]/55'}`}>
                  {plan.description}
                </p>
                {plan.label && (
                  <span className="inline-block mt-3 bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    🎁 {plan.label}
                  </span>
                )}
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.featured ? 'text-white' : 'text-[#f46da0]'}`} />
                    <span className={`text-sm font-light leading-snug ${plan.featured ? 'text-white/90' : 'text-[#424242]/65'}`}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#pobierz-aplikacje"
                className={`w-full text-center py-3 rounded-full text-sm font-semibold transition-all duration-200 ${
                  plan.featured
                    ? 'bg-white text-[#f46da0] hover:bg-white/90'
                    : 'bg-[#f46da0] text-white hover:bg-[#e55a8f]'
                }`}
              >
                {plan.noTrial ? 'Kup dostęp dożywotni' : 'Zacznij 14-dniowy trial'}
              </a>
            </motion.div>
          ))}
        </div>

        {/* Trial note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-xs text-[#424242]/35 font-light flex items-center justify-center gap-2"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#f46da0]/50" />
          14 dni za darmo — karta nie jest wymagana podczas okresu próbnego.
        </motion.p>
      </div>
    </section>
  );
}