import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const LOGO_URL = "/images/logo.png";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-[#f7b7d6]/15">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        viewport={{ once: true, margin: '-10% 0px 0px 0px' }}
        className="max-w-6xl mx-auto px-8 lg:px-12 py-16"
      >
        <div className="grid md:grid-cols-[2fr_1fr_1fr_1fr] gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <img src={LOGO_URL} alt="Medytuj" className="h-8 w-auto" />
              <span className="text-base font-light text-[#000000] tracking-wide">Medytuj</span>
            </div>
            <p className="text-[#000000]/50 font-light leading-relaxed text-sm max-w-xs mb-6">
              Medytuj jest po to, żeby pomóc Ci się zatrzymać, kiedy świat za bardzo przyspiesza.
            </p>
            <p className="text-[#f46da0] text-sm font-light italic">
              Medytuj z Medytuj.
            </p>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-[#000000] text-xs font-medium tracking-widest uppercase mb-5">Obserwuj nas</h4>
            <ul className="space-y-3.5">
              {[
                { label: 'Instagram', url: 'https://www.instagram.com/medytuj.app/' },
                { label: 'TikTok', url: 'https://www.tiktok.com/@medytuj.app' },
                { label: 'YouTube', url: 'https://www.youtube.com/@MedytujApp' },
                { label: 'Spotify', url: 'https://creators.spotify.com/pod/show/75Qh6r0ZjQ4mSdUJei04Pn/home' },
              ].map(link => (
                <li key={link.label}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-light text-[#000000]/55 hover:text-[#f46da0] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* App */}
          <div>
            <h4 className="text-[#000000] text-xs font-medium tracking-widest uppercase mb-5">Aplikacja</h4>
            <ul className="space-y-3.5">
              {[
                { label: 'App Store', url: 'https://apps.apple.com/app/medytuj' },
                { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=app.medytuj' },
              ].map(link => (
                <li key={link.label}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-light text-[#000000]/55 hover:text-[#f46da0] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-[#000000] text-xs font-medium tracking-widest uppercase mb-5">Informacje</h4>
            <ul className="space-y-3.5">
              <li>
                <Link to={createPageUrl("Regulamin")} className="text-sm font-light text-[#000000]/55 hover:text-[#f46da0] transition-colors duration-200">
                  Regulamin
                </Link>
              </li>
              <li>
                <Link to={createPageUrl("PolitykaPrywatnosci")} className="text-sm font-light text-[#000000]/55 hover:text-[#f46da0] transition-colors duration-200">
                  Polityka prywatności
                </Link>
              </li>
              <li>
                <a href="#kontakt" className="text-sm font-light text-[#000000]/55 hover:text-[#f46da0] transition-colors duration-200">
                  Kontakt
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[#f7b7d6]/15 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs text-[#000000]/35 font-light">
            © {new Date().getFullYear()} Medytuj. Wszystkie prawa zastrzeżone.
          </p>
          <p className="text-xs text-[#000000]/30 font-light">
            Stworzone z miłością w Polsce
          </p>
        </div>
      </motion.div>
    </footer>
  );
}