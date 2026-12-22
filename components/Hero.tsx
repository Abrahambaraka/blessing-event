
import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative overflow-hidden bg-navy text-white">
      <div className="container mx-auto flex min-h-[calc(100svh-4rem)] items-center justify-center px-5 py-16 md:px-8 md:py-24">
        <div className="max-w-4xl text-center">
          <div className="reveal-fade-up mb-6 flex items-center justify-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-gold md:text-xs" data-delay="0ms">
            <span className="h-px w-10 bg-gold" />
            Blessing Event · RDC
          </div>
          <h1 className="reveal-fade-up font-serif text-4xl leading-[1.08] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl" data-delay="120ms">
            L'art de recevoir,
            <span className="mt-2 block italic text-gold">avec distinction.</span>
          </h1>
          <p className="reveal-fade-up mx-auto mt-6 max-w-3xl text-base leading-relaxed text-white/80 md:mt-8 md:text-lg" data-delay="240ms">
            Protocole, scénographie et coordination : nous donnons vie à des expériences pensées dans les moindres détails.
          </p>

          <div className="reveal-fade-up mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center md:mt-10" data-delay="360ms">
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

      </div>
    </section>
  );
};

export default Hero;
