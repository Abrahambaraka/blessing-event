
import React from 'react';
import { SERVICES, ICON_MAP } from '../constants';

const ServicesPage: React.FC = () => {
  return (
    <div className="pt-20 md:pt-24">
      <section className="bg-[#f7f5f0] py-16 md:py-24">
        <div className="container mx-auto px-5 md:px-8">
          <div className="mb-10 max-w-3xl md:mb-16">
            <p className="reveal-fade-up text-xs font-bold uppercase tracking-[0.25em] text-gold" data-delay="0ms">Notre expertise</p>
            <h1 className="reveal-fade-up mb-4 mt-3 font-serif text-3xl text-navy md:mb-6 md:text-5xl" data-delay="80ms">Nos domaines d'expertise</h1>
            <p className="reveal-fade-up text-sm leading-7 text-slate-600 md:text-lg" data-delay="150ms">
              Une offre globale pour une sérénité totale. Nous couvrons tous les aspects de votre événement avec une exigence de perfection.
            </p>
          </div>

          <div className="space-y-12 md:space-y-20">
            {SERVICES.map((service, idx) => {
              const Icon = ICON_MAP[service.icon];
              return (
                <div key={service.id} className={`reveal-fade-up flex flex-col items-center gap-6 lg:gap-14 ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>
                  <div className="w-full lg:w-1/2">
                    <div className="hover-zoom-container group relative border-[8px] border-white shadow-xl md:border-[12px]">
                        <img src={service.image} alt={service.title} className="hover-zoom-img h-[250px] w-full object-cover md:h-[400px]" />
                        <div className="absolute inset-0 bg-navy/10 group-hover:bg-transparent transition-colors hover-zoom-overlay"></div>
                    </div>
                  </div>
                  <div className="w-full space-y-4 md:space-y-6 lg:w-1/2">
                    <div className="reveal-fade-up flex items-center gap-3 text-gold" data-delay="0ms">
                        <Icon size={24} className="shrink-0" />
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] md:text-xs">{service.subtitle}</span>
                    </div>
                    <h2 className="reveal-fade-up font-serif text-2xl text-navy md:text-4xl" data-delay="100ms">{service.title}</h2>
                    <div className="reveal-fade-up h-1 w-12 bg-gold md:w-16" data-delay="200ms" />
                    <p className="reveal-fade-up text-sm leading-7 text-slate-600 md:text-base md:leading-8" data-delay="300ms">
                        {service.description}
                    </p>
                    <ul className="reveal-fade-up grid grid-cols-2 gap-3 pt-2 md:gap-4" data-delay="400ms">
                        <li className="flex items-center text-xs font-medium text-slate-500 md:text-sm">
                            <span className="mr-3 h-2 w-2 shrink-0 bg-gold"></span>
                            Expertise technique
                        </li>
                        <li className="flex items-center text-xs font-medium text-slate-500 md:text-sm">
                            <span className="mr-3 h-2 w-2 shrink-0 bg-gold"></span>
                            Gestion de projet
                        </li>
                        <li className="flex items-center text-xs font-medium text-slate-500 md:text-sm">
                            <span className="mr-3 h-2 w-2 shrink-0 bg-gold"></span>
                            Suivi opérationnel
                        </li>
                        <li className="flex items-center text-xs font-medium text-slate-500 md:text-sm">
                            <span className="mr-3 h-2 w-2 shrink-0 bg-gold"></span>
                            Innovation digitale
                        </li>
                    </ul>
                    <div className="reveal-fade-up pt-3 md:pt-5" data-delay="500ms">
                        <a href="#contact" className="inline-block bg-navy px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-gold md:px-8">
                            Demander un devis
                        </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-navy py-16 text-center md:py-24">
        <div className="container mx-auto px-5 md:px-8">
            <h2 className="reveal-fade-up mb-4 font-serif text-3xl text-white md:mb-6 md:text-4xl" data-delay="0ms">Un besoin spécifique ?</h2>
            <p className="reveal-fade-up mx-auto mb-8 max-w-2xl text-sm leading-7 text-white/60 md:mb-10 md:text-base" data-delay="150ms">Notre bureau d'études est à votre disposition pour concevoir des solutions sur-mesure adaptées à vos contraintes les plus strictes.</p>
            <div className="reveal-fade-up" data-delay="300ms">
              <a href="#contact" className="inline-block bg-gold px-8 py-4 text-xs font-bold uppercase tracking-[0.16em] text-navy transition-all hover:bg-white md:px-12">
                  Consulter nos experts
              </a>
            </div>
        </div>
      </section>


    </div>
  );
};

export default ServicesPage;
