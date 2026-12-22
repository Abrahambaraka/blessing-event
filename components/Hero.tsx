
import React from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative overflow-hidden bg-navy text-white">
      <div className="container relative mx-auto flex min-h-[calc(100svh-4rem)] flex-col justify-center px-5 pt-10 pb-0 md:px-8 lg:pt-20 lg:pb-0">
        <div className="relative z-10 max-w-2xl lg:w-[58%]">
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

        <div className="reveal-fade-up relative mx-auto mt-6 aspect-square w-full max-w-xl lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:h-full lg:w-[58%] lg:max-w-[760px]" data-delay="240ms">
          <img
            src="/hero-hotesse-cutout.png"
            alt="Hôtesse de Blessing Event en tenue d'accueil"
            className="absolute inset-0 h-full w-full object-contain object-bottom lg:object-right-bottom"
          />
          <a
            href="#services-preview"
            aria-label="Défiler vers nos services"
            onClick={(event) => {
              event.preventDefault();
              document.getElementById('services-preview')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="absolute bottom-5 right-5 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold text-navy transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:bottom-7 sm:right-7 sm:h-14 sm:w-14"
          >
            <ArrowDownRight size={24} strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
