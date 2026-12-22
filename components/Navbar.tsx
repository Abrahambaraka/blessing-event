import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', href: '#home', id: 'home' },
    { name: 'À Propos', href: '#about', id: 'about' },
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <nav className="site-header relative sticky top-0 z-50 w-full border-b border-navy/10 bg-white/95 shadow-sm backdrop-blur-md">
      <div className={`nav-inner container mx-auto flex items-center justify-between px-5 transition-all duration-300 md:px-8 ${isScrolled ? 'h-14 shadow-sm md:h-[68px]' : 'h-16 md:h-[76px]'}`}>
        <a href="#home" className="flex shrink-0 items-center">
          <img
            src="/logo.png?v=4"
            alt="Blessing Event"
            className="h-10 w-auto max-w-[170px] object-contain md:h-12 md:max-w-[190px]"
          />
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <div className="flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={`relative py-3 text-[11px] font-bold uppercase tracking-[0.16em] transition-custom ${
                  currentPage === link.id ? 'text-gold-contrast' : 'text-navy hover:text-gold-contrast'
                }`}
              >
                {link.name}
                {currentPage === link.id && <span className="absolute bottom-0 left-0 h-0.5 w-full bg-gold" />}
              </a>
            ))}
          </div>
          <a href="#contact" className="bg-navy px-5 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-white transition-custom hover:bg-gold hover:text-navy">
            Demander un devis
          </a>
        </div>

        <button
          type="button"
          aria-label={isMobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
          className="flex h-11 w-11 items-center justify-center rounded-full text-navy transition-colors hover:bg-navy/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold md:hidden"
          onClick={() => setIsMobileMenuOpen((open) => !open)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <div
        id="mobile-navigation"
        aria-hidden={!isMobileMenuOpen}
        className={`mobile-nav-panel absolute left-0 top-full w-full overflow-y-auto border-t border-slate-100 bg-white shadow-xl transition-all duration-300 md:hidden ${isMobileMenuOpen ? 'visible opacity-100' : 'invisible opacity-0'}`}
      >
        <div className="flex flex-col gap-2 p-5">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`flex min-h-11 items-center rounded-md px-3 text-base font-semibold tracking-wide transition-custom ${
                currentPage === link.id ? 'text-gold-contrast' : 'text-navy'
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            className="mt-2 flex min-h-12 items-center justify-center rounded-md bg-navy px-5 text-sm font-bold uppercase tracking-widest text-white"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Demander un devis
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
