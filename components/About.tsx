
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about-preview" className="overflow-hidden bg-[#f7f5f0] py-16 md:py-28">
      <div className="container mx-auto px-5 md:px-8">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div className="reveal-fade-up relative order-2 md:order-1">
            <div className="absolute -bottom-5 -left-5 h-32 w-32 bg-gold/20 md:-bottom-8 md:-left-8 md:h-48 md:w-48" />
            <div className="hover-zoom-container relative z-10 aspect-[4/3] w-full overflow-hidden rounded-sm border-[10px] border-white shadow-2xl md:aspect-[16/10] md:border-[14px]">
              <img
                src="/calot-protocole.png"
                alt="Calot Protocole Blessing Event"
                className="hover-zoom-img h-full w-full object-cover object-top"
              />
            </div>
            <div className="absolute -right-2 bottom-6 z-20 bg-navy px-5 py-4 text-white shadow-xl md:-right-5 md:px-7 md:py-6">
              <p className="font-serif text-2xl font-bold md:text-3xl">5 ans</p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-gold md:text-[10px]">d'expertise terrain</p>
            </div>
          </div>

          <div className="order-1 space-y-5 md:order-2 md:space-y-7">
            <div className="reveal-fade-up" data-delay="0ms">
              <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-gold-contrast md:text-sm">Notre signature</h3>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-navy sm:text-4xl md:text-5xl">
                Redéfinir l'Événementiel par la Distinction
              </h2>
              <div className="mt-5 h-1 w-16 bg-gold md:mt-7 md:w-20" />
            </div>
            
            <p className="reveal-fade-up border-l-2 border-gold pl-5 font-serif text-lg italic leading-relaxed text-navy/80 md:text-xl" data-delay="150ms">
              "Bienvenue dans l'univers de Blessing Event. Notre mission est simple : transformer vos rassemblements en moments de grâce."
            </p>
            
            <p className="reveal-fade-up text-base leading-relaxed text-slate-700" data-delay="300ms">
              Depuis notre lancement il y a maintenant cinq ans, Blessing Event s'est donné pour mission de porter l'art de recevoir à un niveau de prestige inédit en République Démocratique du Congo.
            </p>

            <div className="reveal-fade-up pt-1 md:pt-2" data-delay="450ms">
              <a href="#about" className="inline-flex min-h-12 items-center gap-3 bg-navy px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-lg transition-custom hover:bg-gold hover:text-navy">
                Découvrir notre histoire <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="reveal-fade-up border-t border-navy/10 pt-5" data-delay="600ms">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-navy">Lubumbashi, RDC</p>
              <p className="mt-1 text-base text-slate-700">Province du Haut-Katanga</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
