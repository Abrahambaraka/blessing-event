
import React from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative overflow-hidden bg-navy text-white">
      <div className="container mx-auto grid min-h-[calc(100svh-5rem)] items-center gap-10 px-5 pb-14 pt-28 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-20">
        <div className="relative z-10 max-w-2xl">
          <div className="reveal-fade-up mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-gold md:text-xs" data-delay="0ms">
            <span className="h-px w-10 bg-gold" />
            Blessing Event · Lubumbashi
          </div>
          <h1 className="reveal-fade-up font-serif text-4xl leading-[1.08] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl" data-delay="120ms">
            L'art de recevoir,
            <span className="mt-2 block italic text-gold">avec distinction.</span>
          </h1>
          <p className="reveal-fade-up mt-6 max-w-xl text-sm leading-7 text-white/70 sm:text-base md:mt-8 md:text-lg" data-delay="240ms">
            Protocole, scénographie et coordination : nous donnons vie à des expériences pensées dans les moindres détails.
          </p>

          <div className="reveal-fade-up mt-8 flex flex-col gap-3 sm:flex-row md:mt-10" data-delay="360ms">
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-3 bg-gold px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-navy transition-custom hover:bg-white"
            >
              Découvrir nos services <ArrowUpRight size={16} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center border border-white/30 px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition-custom hover:border-gold hover:text-gold"
            >
              Parlons de votre projet
            </a>
          </div>
        </div>

        <div className="reveal-fade-up relative mx-auto w-full max-w-xl lg:ml-auto" data-delay="240ms">
          <div className="absolute -right-4 -top-4 h-28 w-28 border-r border-t border-gold/70 sm:-right-6 sm:-top-6 sm:h-40 sm:w-40" />
          <div className="relative h-[310px] overflow-hidden border border-white/10 sm:h-[440px] lg:h-[520px]">
            <img
              src="/decoration-scenographie.jpg"
              alt="Décor élégant d'un événement Blessing Event"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 sm:p-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold">Excellence & élégance</p>
              <p className="mt-2 font-serif text-2xl sm:text-3xl">Chaque détail compte.</p>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-4 flex h-16 w-16 items-center justify-center bg-gold text-navy sm:-left-6 sm:h-20 sm:w-20">
            <ArrowDownRight size={26} strokeWidth={1.5} />
          </div>
          <span className="absolute -bottom-10 right-0 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/45">01 / 04</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
