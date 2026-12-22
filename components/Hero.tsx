
import React from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative overflow-hidden bg-navy text-white">
      <div className="container mx-auto grid min-h-[calc(100svh-4rem)] items-center gap-10 px-5 py-12 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-20">
        <div className="relative z-10 max-w-2xl">
          <div className="reveal-fade-up mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-gold md:text-xs" data-delay="0ms">
            <span className="h-px w-10 bg-gold" />
            Blessing Event · RDC
          </div>
          <h1 className="reveal-fade-up font-serif text-4xl leading-[1.08] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl" data-delay="120ms">
            L'art de recevoir,
            <span className="mt-2 block italic text-gold">avec distinction.</span>
          </h1>
          <p className="reveal-fade-up mt-6 max-w-xl text-base leading-relaxed text-white/80 md:mt-8 md:text-lg" data-delay="240ms">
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

        <div className="reveal-fade-up relative mx-auto mb-4 w-full max-w-xl lg:mb-0 lg:ml-auto" data-delay="240ms">
          <div className="absolute -right-4 -top-4 h-28 w-28 border-r border-t border-gold/70 sm:-right-6 sm:-top-6 sm:h-40 sm:w-40" />
          <div className="relative aspect-[4/3] overflow-hidden border border-white/10 sm:aspect-[16/10] lg:aspect-[4/3]">
            <img
              src="/hero-uniform.jpg"
              alt="Équipe Blessing Event en service d'accueil"
              className="h-full w-full object-cover object-[center_20%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/15 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 pb-6 sm:p-8">
              <div className="max-w-[calc(100%-4.5rem)]">
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold">Excellence & élégance</p>
                <p className="mt-2 font-serif text-2xl leading-tight sm:text-3xl">Chaque détail compte.</p>
              </div>
              <a
                href="#services-preview"
                aria-label="Défiler vers nos services"
                onClick={(event) => {
                  event.preventDefault();
                  document.getElementById('services-preview')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold text-navy transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-14 sm:w-14"
              >
                <ArrowDownRight size={24} strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
