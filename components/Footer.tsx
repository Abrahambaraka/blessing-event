
import React from 'react';
import { SITE_CONTACT } from '../src/constants/contact';

const Footer: React.FC = () => {
  return (
    <footer className="safe-area-footer border-t border-white/10 bg-navy py-12 text-white md:py-16">
      <div className="container mx-auto px-5 md:px-8">
        <div className="mb-10 grid gap-10 sm:grid-cols-2 lg:mb-14 lg:grid-cols-[1.4fr_0.7fr_1fr] lg:gap-16">
          <div>
            <img
              src="/logo.png?v=4"
              alt="Blessing Event"
              className="mb-5 h-14 w-auto max-w-[200px] object-contain md:h-16"
            />
            <p className="max-w-sm text-base leading-relaxed text-white/75">
              L'excellence du protocole et l'art de recevoir. Nous transformons vos visions en réalités mémorables à Lubumbashi et au-delà.
            </p>
          </div>
          
          <div>
            <h4 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-gold">Navigation</h4>
            <ul className="space-y-3 text-sm text-white/65">
              <li><a href="#home" className="transition-colors hover:text-gold">Accueil</a></li>
              <li><a href="#about" className="transition-colors hover:text-gold">À propos</a></li>
              <li><a href="#services" className="transition-colors hover:text-gold">Nos services</a></li>
              <li><a href="#contact" className="transition-colors hover:text-gold">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-gold">Contact</h4>
            <ul className="space-y-3 text-sm text-white/65">
              <li><a href={`mailto:${SITE_CONTACT.email}`} className="break-all transition-colors hover:text-gold">{SITE_CONTACT.email}</a></li>
              <li><a href={SITE_CONTACT.phoneTel} className="transition-colors hover:text-gold">{SITE_CONTACT.phone}</a></li>
              <li><a href={SITE_CONTACT.facebook} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-gold">Facebook</a></li>
              <li><a href={SITE_CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-gold">Instagram</a></li>
              <li><a href={SITE_CONTACT.tiktok} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-gold">TikTok</a></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center sm:flex-row sm:text-left">
          <div className="text-[10px] text-white/45 md:text-xs">
            &copy; {new Date().getFullYear()} Blessing Event. Lubumbashi, RDC. Immatriculé au RCCM.
          </div>
          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-gold/70">Excellence & distinction</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
