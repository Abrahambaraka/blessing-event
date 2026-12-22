
import React from 'react';
import { SERVICES, ICON_MAP } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services-preview" className="bg-[#f7f5f0] py-16 md:py-24">
      <div className="container mx-auto px-5 md:px-8">
        <div className="mb-10 text-center md:mb-14">
          <h3 className="reveal-fade-up text-xs font-bold uppercase tracking-[0.25em] text-gold-contrast md:text-sm" data-delay="0ms">Ingénierie de haut niveau</h3>
          <h2 className="reveal-fade-up mt-3 font-serif text-3xl text-navy sm:text-4xl md:text-5xl" data-delay="150ms">Nos services 360°</h2>
          <div className="reveal-fade-up mx-auto mt-5 h-1 w-16 bg-gold" data-delay="300ms" />
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 md:gap-7">
          {SERVICES.slice(0, 6).map((service, index) => {
            const Icon = ICON_MAP[service.icon];
            const imagePosition = service.id === 'protocol'
              ? 'object-[center_25%]'
              : service.id === 'service-poles'
                ? 'object-[center_52%]'
                : 'object-[center_20%]';
            return (
              <div 
                key={service.id} 
                className="reveal-fade-up group overflow-hidden border border-slate-200 bg-white transition-custom hover:-translate-y-1 hover:shadow-2xl"
                data-delay={`${(index % 3) * 150}ms`}
              >
                <div className="flex h-full flex-col">
                  <div className="hover-zoom-container relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10]">
                    <img
                      src={service.image}
                      alt={service.title}
                      className={`hover-zoom-img h-full w-full object-cover ${imagePosition}`}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/45 to-transparent transition-custom" />
                  </div>
                  <div className="flex flex-1 flex-col p-5 md:p-7">
                    <div className="mb-4 flex items-center gap-3 text-gold-contrast">
                      <Icon size={20} className="shrink-0" />
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em]">{service.subtitle}</span>
                    </div>
                    <h3 className="mb-3 font-serif text-xl text-navy md:text-2xl">{service.title}</h3>
                    <p className="mb-6 flex-1 text-base leading-relaxed text-slate-700">
                      {service.description}
                    </p>
                    <a href="#services" className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-navy transition-custom group-hover:text-gold">
                      Détails de l'offre <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-10 text-center md:mt-14">
          <a href="#services" className="inline-flex min-h-12 items-center gap-3 bg-navy px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition-custom hover:bg-gold hover:text-navy">
            Consulter toute notre expertise <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
