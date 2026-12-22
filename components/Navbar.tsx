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

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMobileMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileMenuOpen]);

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

      <button
        type="button"
        aria-label="Fermer le menu"
        tabIndex={isMobileMenuOpen ? 0 : -1}
        aria-hidden={!isMobileMenuOpen}
        className={`fixed inset-0 z-[60] bg-navy/35 transition-opacity duration-300 md:hidden ${isMobileMenuOpen ? 'visible opacity-100' : 'invisible pointer-events-none opacity-0'}`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      <nav
        id="mobile-navigation"
        aria-label="Navigation mobile"
        aria-hidden={!isMobileMenuOpen}
        className={`mobile-nav-panel fixed inset-y-0 left-0 z-[70] flex h-[100dvh] w-4/5 max-w-xs flex-col overflow-y-auto border-r border-slate-100 bg-white shadow-xl transition-transform duration-300 md:hidden ${isMobileMenuOpen ? 'visible translate-x-0' : 'invisible -translate-x-full'}`}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-2">
          <span className="text-sm font-semibold text-navy">Menu</span>
          <button
            type="button"
            aria-label="Fermer le menu"
            className="flex h-10 w-10 items-center justify-center rounded-full text-navy transition-colors hover:bg-navy/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex flex-col px-4 py-1">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`flex min-h-11 items-center border-b border-slate-200 py-2 text-sm font-semibold leading-5 transition-colors ${
                currentPage === link.id ? 'text-gold-contrast' : 'text-navy'
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            className="mt-3 flex min-h-11 items-center justify-center bg-navy px-4 text-xs font-bold uppercase tracking-wider text-white"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Demander un devis
          </a>
        </div>
      </nav>
    </nav>
  );
};

export default Navbar;
