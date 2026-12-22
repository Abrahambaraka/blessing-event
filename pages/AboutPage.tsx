
import React from 'react';
import { Target, Eye, Award, MapPin } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div>
      {/* Header */}
      <section className="relative overflow-hidden bg-navy py-16 md:py-28">
        <div className="absolute inset-0 opacity-25">
            <img src="/equipe-protocole.png" className="h-full w-full object-cover object-[center_20%]" alt="" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/45" />
        <div className="container relative z-10 mx-auto px-5 md:px-8">
          <p className="reveal-fade-up mb-4 text-xs font-bold uppercase tracking-[0.25em] text-gold" data-delay="0ms">Blessing Event · RDC</p>
          <h1 className="reveal-fade-up max-w-3xl font-serif text-4xl leading-tight text-white sm:text-5xl md:text-6xl" data-delay="100ms">Une histoire de distinction.</h1>
          <p className="reveal-fade-up mt-5 max-w-xl text-base leading-relaxed text-white/80" data-delay="200ms">L'excellence du protocole et l'art de recevoir, au service de vos moments les plus précieux.</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-[#f7f5f0] py-12 md:py-24">
        <div className="container mx-auto px-5 md:px-8">
          <div className="mb-10 grid items-center gap-8 md:mb-24 md:gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-4 md:space-y-7">
              <p className="reveal-fade-up text-xs font-bold uppercase tracking-[0.25em] text-gold-contrast" data-delay="0ms">Notre agence</p>
              <h2 className="reveal-fade-up inline-block border-b-2 border-gold pb-4 font-serif text-3xl text-navy md:text-4xl" data-delay="50ms">Qui sommes-nous ?</h2>
              <p className="reveal-fade-up text-base leading-relaxed text-slate-700" data-delay="150ms">
                Basée à Lubumbashi, dans la province du Haut-Katanga, <strong>Blessing Event</strong> est une agence événementielle 360° spécialisée dans l'ingénierie de haut niveau, le protocole et l'art de recevoir.
              </p>
              <p className="reveal-fade-up text-base leading-relaxed text-slate-700" data-delay="250ms">
                Depuis notre création, nous nous efforçons de redéfinir les standards de l'événementiel en République Démocratique du Congo. Notre approche combine la rigueur institutionnelle et le raffinement artistique pour offrir des expériences uniques, qu'il s'agisse de mariages somptueux ou de sommets diplomatiques.
              </p>
            </div>
            <div className="reveal-fade-up relative" data-delay="350ms">
                <div className="hover-zoom-container relative aspect-[4/3] overflow-hidden border-[10px] border-white shadow-2xl sm:aspect-[16/10] lg:aspect-[4/3]">
                    <img src="/protocole-accueil.jpg" className="hover-zoom-img h-full w-full object-cover object-top" alt="Hôtesse Blessing Event en service protocolaire" />
                </div>
                <div className="absolute -bottom-4 -left-4 z-10 hidden bg-gold p-4 text-navy shadow-lg sm:block md:-bottom-6 md:-left-6 md:p-6">
                    <p className="font-serif text-2xl font-bold md:text-3xl">L'excellence</p>
                    <p className="mt-1 text-[9px] uppercase tracking-[0.18em] md:text-[10px]">dans chaque détail</p>
                </div>
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="grid gap-3 md:grid-cols-2 md:gap-7">
            <div className="reveal-fade-up border border-slate-200 bg-white p-4 shadow-sm sm:p-6 md:p-10" data-delay="0ms">
                <div className="mb-2 text-gold-contrast sm:mb-4"><Target size={26} /></div>
                <h3 className="mb-2 font-serif text-xl text-navy sm:text-2xl">Notre mission</h3>
                <p className="text-base leading-relaxed text-slate-700">
                    Accompagner nos clients dans la réalisation de leurs projets les plus ambitieux en garantissant une exécution sans faille, un respect strict des codes protocolaires et une satisfaction totale des invités.
                </p>
            </div>
            <div className="reveal-fade-up border border-slate-200 bg-white p-4 shadow-sm sm:p-6 md:p-10" data-delay="150ms">
                <div className="mb-2 text-gold-contrast sm:mb-4"><Eye size={26} /></div>
                <h3 className="mb-2 font-serif text-xl text-navy sm:text-2xl">Notre vision</h3>
                <p className="text-base leading-relaxed text-slate-700">
                    Devenir le leader incontesté de l'événementiel de prestige en Afrique Centrale, reconnu pour notre innovation, notre intégrité et notre capacité à sublimer chaque détail.
                </p>
            </div>
          </div>

          <section aria-label="Direction de Blessing Event" className="mt-10 grid overflow-hidden rounded-xl border border-navy/10 bg-white shadow-xl md:mt-24 md:grid-cols-[0.82fr_1.18fr]">
            <div className="bg-gold p-3 sm:p-6 md:p-8">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm border-4 border-white/80">
                <img
                  src="/ceo-abraham-baraka.jpeg"
                  alt="Abraham Baraka, CEO de Blessing Event"
                  className="absolute inset-0 h-full w-full object-cover object-[center_55%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/35 to-transparent" />
              </div>
            </div>
            <div className="flex flex-col justify-center px-5 py-7 sm:px-10 sm:py-10 md:px-14 md:py-14">
              <div className="mb-3 h-1 w-14 bg-gold sm:mb-5" />
              <h2 className="font-serif text-3xl leading-tight text-navy sm:text-4xl md:text-5xl">
                ABRAHAM BARAKA
              </h2>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.3em] text-gold-contrast sm:mt-4 md:text-sm">
                CEO
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-700 md:mt-8">
                Congolais à 100 %, Abraham Baraka cumule plus de cinq ans d’expérience dans
                l’événementiel et dirige Blessing Event depuis plus de cinq ans. Depuis Lubumbashi,
                il développe des solutions événementielles adaptées aux besoins réels de la
                population congolaise.
              </p>
              <p className="mt-3 border-l-2 border-gold bg-[#f7f5f0] px-4 py-3 text-base leading-relaxed text-navy sm:mt-4">
                Blessing Event est la première entreprise en RDC à proposer un service de
                scénographie événementielle avec une maquette 3D offerte.
              </p>
              <div className="mt-5 h-px w-full max-w-sm bg-navy/10 sm:mt-8" />
            </div>
          </section>

        </div>
      </section>

      {/* Expertise */}
      <section className="bg-navy py-12 text-white md:py-24">
          <div className="container mx-auto px-5 text-center md:px-8">
              <p className="reveal-fade-up text-xs font-bold uppercase tracking-[0.25em] text-gold" data-delay="0ms">Notre différence</p>
              <h2 className="reveal-fade-up mb-8 mt-2 font-serif text-3xl md:mb-14 md:mt-3 md:text-4xl" data-delay="80ms">Pourquoi nous choisir ?</h2>
              <div className="grid gap-6 md:grid-cols-3 md:gap-12">
                  <div className="reveal-fade-up space-y-2 md:space-y-4" data-delay="0ms">
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold/20 text-gold md:h-16 md:w-16"><Award size={24} className="md:h-8 md:w-8" /></div>
                      <h4 className="text-base font-bold md:text-xl">Rigueur Protocolaire</h4>
                      <p className="px-2 text-base leading-relaxed text-white/80 md:px-0">Une maîtrise parfaite de l'étiquette pour vos événements officiels et privés.</p>
                  </div>
                  <div className="reveal-fade-up space-y-2 md:space-y-4" data-delay="150ms">
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold/20 text-gold md:h-16 md:w-16"><MapPin size={24} className="md:h-8 md:w-8" /></div>
                      <h4 className="text-base font-bold md:text-xl">Ancrage Local</h4>
                      <p className="px-2 text-base leading-relaxed text-white/80 md:px-0">Une connaissance approfondie du terrain et des partenaires à Lubumbashi.</p>
                  </div>
                  <div className="reveal-fade-up space-y-2 md:space-y-4" data-delay="300ms">
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold/20 text-gold md:h-16 md:w-16"><Target size={24} className="md:h-8 md:w-8" /></div>
                      <h4 className="text-base font-bold md:text-xl">Sur-Mesure</h4>
                      <p className="px-2 text-base leading-relaxed text-white/80 md:px-0">Chaque projet est une œuvre d'art unique, adaptée à vos besoins spécifiques.</p>
                  </div>
              </div>
          </div>
      </section>

    </div>
  );
};

export default AboutPage;

