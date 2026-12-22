import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BOOKING_STEPS, EVENT_PACKAGES, SERVICES, ICON_MAP } from '../constants';

const ServicesPage: React.FC = () => {
  return (
    <div>
      <section className="bg-[#f7f5f0] py-12 md:py-16">
        <div className="container mx-auto px-5 md:px-8">
          <div className="mb-10 max-w-3xl md:mb-16">
            <p className="reveal-fade-up text-xs font-bold uppercase tracking-[0.25em] text-gold-contrast" data-delay="0ms">Notre expertise</p>
            <h1 className="reveal-fade-up mb-4 mt-3 font-serif text-3xl text-navy md:mb-6 md:text-5xl" data-delay="80ms">Nos domaines d'expertise</h1>
            <p className="reveal-fade-up text-base leading-relaxed text-slate-700 md:text-lg" data-delay="150ms">
              Une offre globale pour vos événements privés, corporate et institutionnels, conçue selon votre vision et vos besoins.
            </p>
          </div>

          <div className="space-y-14 md:space-y-20">
            {SERVICES.map((service, idx) => {
              if (service.id === 'event-packages') {
                return (
                  <section key={service.id} id="event-packages" aria-labelledby="event-packages-title" className="scroll-mt-6">
                    <div className="mx-auto mb-8 max-w-3xl text-center md:mb-10">
                      <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-gold-contrast">Des formules claires, adaptées à votre projet</p>
                      <h2 id="event-packages-title" className="font-serif text-3xl leading-tight text-navy md:text-4xl">{service.title}</h2>
                      <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-700">{service.description}</p>
                    </div>
                    <div className="grid items-stretch gap-5 md:grid-cols-3 md:gap-6">
                      {EVENT_PACKAGES.map((formula, formulaIndex) => {
                        const isFeatured = 'featured' in formula && formula.featured;
                        return (
                          <article
                            key={formula.name}
                            className={`flex h-full flex-col rounded-xl border p-6 shadow-sm transition-shadow hover:shadow-lg ${
                              isFeatured ? 'border-gold bg-white shadow-md ring-1 ring-gold/25' : 'border-slate-200 bg-white'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-3">
                              <span className="text-xs font-bold uppercase tracking-[0.18em] text-gold-contrast">Formule 0{formulaIndex + 1}</span>
                              {isFeatured && <span className="rounded-full bg-[#f7f5f0] px-3 py-1 text-xs font-semibold text-navy">Conception 3D</span>}
                            </div>
                            <h3 className="mt-4 font-serif text-2xl text-navy">{formula.name}</h3>
                            <p className="mt-2 text-base font-semibold text-slate-700">Sur devis</p>
                            <ul className="mt-5 space-y-3">
                              {formula.features.map((feature) => (
                                <li key={feature} className="flex items-start gap-3 text-base leading-relaxed text-slate-700">
                                  <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold" />
                                  <span>{feature}</span>
                                </li>
                              ))}
                            </ul>
                            <div className="mt-auto pt-7">
                              <a
                                href="#contact"
                                aria-label={`Demander un devis pour la formule ${formula.name}`}
                                className={`flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-bold uppercase tracking-[0.12em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                                  isFeatured ? 'bg-navy text-white hover:bg-gold hover:text-navy' : 'border border-navy/20 text-navy hover:border-navy hover:bg-navy hover:text-white'
                                }`}
                              >
                                Demander un devis <ArrowRight size={16} aria-hidden="true" />
                              </a>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </section>
                );
              }

              if (service.id === 'booking-process') {
                return (
                  <section key={service.id} id="booking-process" aria-labelledby="booking-process-title" className="scroll-mt-6 border-t border-navy/10 pt-12 md:pt-16">
                    <div className="mx-auto mb-8 max-w-3xl text-center md:mb-10">
                      <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-gold-contrast">De la première idée au Jour J</p>
                      <h2 id="booking-process-title" className="font-serif text-3xl leading-tight text-navy md:text-4xl">{service.title}</h2>
                      <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-700">{service.description}</p>
                    </div>
                    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      {BOOKING_STEPS.map((step) => {
                        const Icon = step.icon;
                        return (
                          <li key={step.number} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
                            <div className="mb-5 flex items-center justify-between">
                              <span className="font-serif text-3xl text-gold-contrast">{step.number}</span>
                              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f7f5f0] text-navy">
                                <Icon size={21} aria-hidden="true" />
                              </span>
                            </div>
                            <h3 className="font-serif text-xl leading-snug text-navy">{step.title}</h3>
                            <p className="mt-3 text-base leading-relaxed text-slate-700">{step.description}</p>
                          </li>
                        );
                      })}
                    </ol>
                  </section>
                );
              }

              const Icon = ICON_MAP[service.icon];
              const imagePosition = service.id === 'protocol'
                ? 'object-[center_25%]'
                : service.id === 'service-poles'
                  ? 'object-[center_52%]'
                  : 'object-[center_20%]';
              return (
                <div key={service.id} className={`reveal-fade-up flex flex-col items-center gap-6 lg:gap-14 ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>
                  <div className="w-full lg:w-1/2">
                    <div className="hover-zoom-container group relative aspect-[4/3] overflow-hidden border-[8px] border-white shadow-xl sm:aspect-[16/10] md:border-[12px] lg:aspect-[4/3]">
                      <img src={service.image} alt={service.title} loading="lazy" className={`hover-zoom-img h-full w-full object-cover ${imagePosition}`} />
                      <div className="absolute inset-0 bg-navy/10 transition-colors group-hover:bg-transparent hover-zoom-overlay" />
                    </div>
                  </div>
                  <div className="w-full space-y-4 md:space-y-6 lg:w-1/2">
                    <div className="reveal-fade-up flex items-center gap-3 text-gold-contrast" data-delay="0ms">
                      <Icon size={24} className="shrink-0" />
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] md:text-xs">{service.subtitle}</span>
                    </div>
                    <h2 className="reveal-fade-up font-serif text-2xl text-navy md:text-4xl" data-delay="100ms">{service.title}</h2>
                    <div className="reveal-fade-up h-1 w-12 bg-gold md:w-16" data-delay="200ms" />
                    <p className="reveal-fade-up text-base leading-relaxed text-slate-700" data-delay="300ms">
                      {service.description}
                    </p>
                    {service.details && (
                      <ul className="reveal-fade-up grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2 md:gap-4" data-delay="400ms">
                        {service.details.map((detail) => (
                          <li key={detail} className="flex items-start text-base leading-relaxed text-slate-700">
                            <span aria-hidden="true" className="mr-3 mt-2 h-2 w-2 shrink-0 bg-gold" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className="reveal-fade-up pt-3 md:pt-5" data-delay="500ms">
                      <a href="#contact" className="inline-flex min-h-12 items-center bg-navy px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-gold hover:text-navy md:px-8">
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

      <section className="bg-navy py-12 text-center md:py-16">
        <div className="container mx-auto px-5 md:px-8">
          <h2 className="reveal-fade-up mb-4 font-serif text-3xl text-white md:mb-6 md:text-4xl" data-delay="0ms">Un besoin spécifique ?</h2>
          <p className="reveal-fade-up mx-auto mb-8 max-w-2xl text-base leading-relaxed text-white/80 md:mb-10" data-delay="150ms">Notre bureau d'études est à votre disposition pour concevoir des solutions sur-mesure adaptées à vos contraintes les plus strictes.</p>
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
