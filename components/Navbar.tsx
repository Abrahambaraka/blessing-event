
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

  const isDarkBg = isScrolled || currentPage !== 'home';

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isDarkBg ? 'bg-navy py-3 md:py-4 shadow-lg' : 'bg-transparent py-4 md:py-6'}`}>
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        <a href="#home" className="flex items-center shrink-0">
          <img
            src="/logo.png?v=4"
            alt="Blessing Event"
            className="h-11 md:h-14 w-auto max-w-[170px] md:max-w-[200px] object-contain bg-transparent"
          />
        </a>

        <div className="hidden md:flex items-center space-x-6">
          <div className="flex space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={`text-[11px] font-bold tracking-[0.2em] transition-custom uppercase ${
                  currentPage === link.id ? 'text-gold' : 'text-white hover:text-gold/80'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <div className={`md:hidden absolute top-full left-0 w-full bg-navy border-t border-slate-700 transition-all duration-300 max-h-[calc(100dvh-4.5rem)] overflow-y-auto ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <div className="flex flex-col p-6 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`text-sm font-medium transition-custom uppercase ${
                currentPage === link.id ? 'text-gold' : 'text-white'
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
