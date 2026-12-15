
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', href: '#home', id: 'home' },
    { name: 'À Propos', href: '#about', id: 'about' },
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 border-b border-navy/5 bg-white/95 backdrop-blur-md transition-all duration-300 ${isScrolled ? 'py-2 shadow-lg' : 'py-3 md:py-4'}`}>
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        <a href="#home" className="flex items-center shrink-0">
          <img
            src="/logo.png?v=4"
            alt="Blessing Event"
            className="h-12 md:h-14 w-auto max-w-[170px] md:max-w-[190px] object-contain"
          />
        </a>

        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={`relative py-3 text-[11px] font-bold tracking-[0.16em] transition-custom uppercase ${
                  currentPage === link.id ? 'text-gold' : 'text-navy hover:text-gold'
                }`}
              >
                {link.name}
                {currentPage === link.id && <span className="absolute bottom-0 left-0 h-0.5 w-full bg-gold" />}
              </a>
            ))}
          </div>
          <a href="#contact" className="bg-navy px-5 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-white transition-custom hover:bg-gold">
            Demander un devis
          </a>
        </div>

        <button
          type="button"
          aria-label={isMobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={isMobileMenuOpen}
          className="md:hidden text-navy"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <div className={`md:hidden absolute top-full left-0 w-full border-t border-slate-100 bg-white shadow-xl transition-all duration-300 max-h-[calc(100dvh-4.5rem)] overflow-y-auto ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <div className="flex flex-col p-6 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`text-sm font-semibold tracking-widest transition-custom uppercase ${
                currentPage === link.id ? 'text-gold' : 'text-navy'
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            className="mt-2 bg-navy px-5 py-3 text-center text-xs font-bold uppercase tracking-widest text-white"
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
