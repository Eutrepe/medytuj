import React from 'react';
import { motion } from 'framer-motion';
import AnimatedAura from './AnimatedAura';

const platforms = [
  {
    name: "YouTube",
    description: "Krótkie prowadzone medytacje wdzięczności, oddechu i wyciszenia — dostępne dla każdego.",
    url: "https://www.youtube.com/@MedytujApp",
    color: "#FF0000",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
    cta: "Słuchaj za darmo",
  },
  {
    name: "Spotify",
    description: "Posłuchaj naszych medytacji audio gdziekolwiek jesteś — w drodze, przed snem, w przerwie.",
    url: "https://creators.spotify.com/pod/show/75Qh6r0ZjQ4mSdUJei04Pn/home",
    color: "#1DB954",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
      </svg>
    ),
    cta: "Słuchaj za darmo",
  },
];

export default function FreeContentSection() {
  return (
    <section className="relative py-32 overflow-hidden" style={{ background: 'linear-gradient(180deg, #fff 0%, #fdf5ff 100%)' }}>
      <AnimatedAura
        className="bottom-0 left-1/2 -translate-x-1/2"
        color="#f7b7d6"
        size={600}
        opacity={0.05}
        duration={9}
        delay={0}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-8 lg:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          viewport={{ once: true, margin: '-20% 0px -20% 0px' }}
          className="mb-20"
        >
          <p className="text-[#f46da0] text-sm font-medium tracking-widest uppercase mb-6 flex items-center justify-center gap-3">
            <img src="/images/logo.png" alt="Medytuj" className="w-5 h-5 opacity-80" />
            Zanim pobierzesz
          </p>
          <h2 className="text-4xl md:text-5xl font-light text-[#2d2038] leading-[1.12] mx-auto" style={{ fontFamily: "'DM Serif Display', serif", letterSpacing: '-0.02em' }}>
            Sprawdź nasze darmowe<br />
            <em className="italic text-[#f46da0]">medytacje.</em>
          </h2>
          <p className="text-[#424242]/55 font-light leading-relaxed text-base max-w-md mx-auto mt-6">
            Nie jesteś pewny czy Medytuj jest dla Ciebie? — zacznij od naszych darmowych nagrań na YouTube i Spotify i poznaj nas.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-px bg-[#f7b7d6]/10 rounded-3xl overflow-hidden border border-[#f7b7d6]/15">
          {platforms.map((platform, index) => (
            <motion.a
              key={platform.name}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
              viewport={{ once: true, margin: '-20% 0px -20% 0px' }}
              className="group bg-white p-10 lg:p-12 hover:bg-[#fff8fb] transition-colors duration-300 flex flex-col"
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-8"
                style={{ backgroundColor: `${platform.color}12`, color: platform.color }}
              >
                {platform.icon}
              </div>
              <h3 className="text-xl font-light text-[#424242] mb-3">{platform.name}</h3>
              <p className="text-[#424242]/50 font-light leading-relaxed text-sm mb-8 flex-1">
                {platform.description}
              </p>
              <span
                className="inline-flex items-center gap-2 text-sm font-medium transition-all duration-200 group-hover:gap-3"
                style={{ color: platform.color }}
              >
                {platform.cta}
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}