
import React from 'react';
import { Target, Eye, Award, MapPin } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="pt-16 md:pt-20">
      {/* Header */}
      <section className="relative overflow-hidden bg-navy py-16 md:py-28">
        <div className="absolute inset-0 opacity-25">
            <img src="/equipe-protocole.png" className="h-full w-full object-cover" alt="" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/45" />
        <div className="container relative z-10 mx-auto px-5 md:px-8">
          <p className="reveal-fade-up mb-4 text-xs font-bold uppercase tracking-[0.25em] text-gold" data-delay="0ms">Blessing Event · Lubumbashi</p>
          <h1 className="reveal-fade-up max-w-3xl font-serif text-4xl leading-tight text-white sm:text-5xl md:text-6xl" data-delay="100ms">Une histoire de distinction.</h1>
          <p className="reveal-fade-up mt-5 max-w-xl text-sm leading-7 text-white/70 md:text-base" data-delay="200ms">L'excellence du protocole et l'art de recevoir, au service de vos moments les plus précieux.</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-[#f7f5f0] py-16 md:py-24">
        <div className="container mx-auto px-5 md:px-8">
          <div className="mb-16 grid items-center gap-10 md:mb-24 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-5 md:space-y-7">
              <p className="reveal-fade-up text-xs font-bold uppercase tracking-[0.25em] text-gold" data-delay="0ms">Notre agence</p>
              <h2 className="reveal-fade-up inline-block border-b-2 border-gold pb-4 font-serif text-3xl text-navy md:text-4xl" data-delay="50ms">Qui sommes-nous ?</h2>
              <p className="reveal-fade-up text-sm leading-7 text-slate-600 md:text-base md:leading-8" data-delay="150ms">
                Basée à Lubumbashi, dans la province du Haut-Katanga, <strong>Blessing Event</strong> est une agence événementielle 360° spécialisée dans l'ingénierie de haut niveau, le protocole et l'art de recevoir.
              </p>
              <p className="reveal-fade-up text-sm leading-7 text-slate-600 md:text-base md:leading-8" data-delay="250ms">
                Depuis notre création, nous nous efforçons de redéfinir les standards de l'événementiel en République Démocratique du Congo. Notre approche combine la rigueur institutionnelle et le raffinement artistique pour offrir des expériences uniques, qu'il s'agisse de mariages somptueux ou de sommets diplomatiques.
              </p>
            </div>
            <div className="reveal-fade-up relative" data-delay="350ms">
                <div className="hover-zoom-container relative overflow-hidden border-[10px] border-white shadow-2xl">
                    <img src="/protocole-accueil.jpg" className="hover-zoom-img h-[280px] w-full object-cover sm:h-[380px] lg:h-[460px]" alt="Hôtesse Blessing Event en service protocolaire" />
                </div>
                <div className="absolute -bottom-4 -left-4 z-10 hidden bg-gold p-4 text-navy shadow-lg sm:block md:-bottom-6 md:-left-6 md:p-6">
                    <p className="font-serif text-2xl font-bold md:text-3xl">L'excellence</p>
                    <p className="mt-1 text-[9px] uppercase tracking-[0.18em] md:text-[10px]">dans chaque détail</p>
                </div>
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="grid gap-5 md:grid-cols-2 md:gap-7">
            <div className="reveal-fade-up border border-slate-200 bg-white p-6 shadow-sm md:p-10" data-delay="0ms">
                <div className="mb-5 text-gold"><Target size={30} /></div>
                <h3 className="mb-3 font-serif text-2xl text-navy">Notre mission</h3>
                <p className="text-sm leading-7 text-slate-600 md:text-base">
                    Accompagner nos clients dans la réalisation de leurs projets les plus ambitieux en garantissant une exécution sans faille, un respect strict des codes protocolaires et une satisfaction totale des invités.
                </p>
            </div>
            <div className="reveal-fade-up border border-slate-200 bg-white p-6 shadow-sm md:p-10" data-delay="150ms">
                <div className="mb-5 text-gold"><Eye size={30} /></div>
                <h3 className="mb-3 font-serif text-2xl text-navy">Notre vision</h3>
                <p className="text-sm leading-7 text-slate-600 md:text-base">
                    Devenir le leader incontesté de l'événementiel de prestige en Afrique Centrale, reconnu pour notre innovation, notre intégrité et notre capacité à sublimer chaque détail.
                </p>
            </div>
          </div>

          <section aria-label="Direction de Blessing Event" className="mt-16 grid overflow-hidden rounded-xl border border-navy/10 bg-white shadow-xl md:mt-24 md:grid-cols-[0.82fr_1.18fr]">
            <div className="bg-gold p-4 sm:p-6 md:p-8">
              <div className="relative min-h-[360px] overflow-hidden rounded-sm border-4 border-white/80 sm:min-h-[480px]">
                <img
                  src="/ceo-abraham-baraka.jpeg"
                  alt="Abraham Baraka, CEO de Blessing Event"
                  className="absolute inset-0 h-full w-full object-cover object-[center_30%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/35 to-transparent" />
              </div>
            </div>
            <div className="flex flex-col justify-center px-6 py-10 sm:px-10 md:px-14 md:py-14">
              <div className="mb-5 h-1 w-14 bg-gold" />
              <h2 className="font-serif text-3xl leading-tight text-navy sm:text-4xl md:text-5xl">
                ABRAHAM BARAKA
              </h2>
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.3em] text-gold md:text-sm">
                CEO
              </p>
              <p className="mt-6 text-sm leading-7 text-slate-600 md:mt-8 md:text-base md:leading-8">
                Congolais à 100 %, Abraham Baraka cumule plus de cinq ans d’expérience dans
                l’événementiel et dirige Blessing Event depuis plus de cinq ans. Depuis Lubumbashi,
                il développe des solutions événementielles adaptées aux besoins réels de la
                population congolaise.
              </p>
              <p className="mt-4 border-l-2 border-gold bg-[#f7f5f0] px-4 py-3 text-sm leading-7 text-navy/80 md:text-base">
                Blessing Event est la première entreprise en RDC à proposer un service de
                scénographie événementielle avec une maquette 3D offerte.
              </p>
              <div className="mt-8 h-px w-full max-w-sm bg-navy/10" />
            </div>
          </section>

        </div>
      </section>

      {/* Expertise */}
      <section className="bg-navy py-16 text-white md:py-24">
          <div className="container mx-auto px-5 text-center md:px-8">
              <p className="reveal-fade-up text-xs font-bold uppercase tracking-[0.25em] text-gold" data-delay="0ms">Notre différence</p>
              <h2 className="reveal-fade-up mb-10 mt-3 font-serif text-3xl md:mb-14 md:text-4xl" data-delay="80ms">Pourquoi nous choisir ?</h2>
              <div className="grid gap-8 md:grid-cols-3 md:gap-12">
                  <div className="reveal-fade-up space-y-3 md:space-y-4" data-delay="0ms">
                      <div className="w-14 h-14 md:w-16 md:h-16 bg-gold/20 flex items-center justify-center rounded-full mx-auto text-gold"><Award size={28} className="md:w-8 md:h-8" /></div>
                      <h4 className="text-lg md:text-xl font-bold">Rigueur Protocolaire</h4>
                      <p className="text-slate-400 text-xs md:text-sm px-2 md:px-0">Une maîtrise parfaite de l'étiquette pour vos événements officiels et privés.</p>
                  </div>
                  <div className="reveal-fade-up space-y-3 md:space-y-4" data-delay="150ms">
                      <div className="w-14 h-14 md:w-16 md:h-16 bg-gold/20 flex items-center justify-center rounded-full mx-auto text-gold"><MapPin size={28} className="md:w-8 md:h-8" /></div>
                      <h4 className="text-lg md:text-xl font-bold">Ancrage Local</h4>
                      <p className="text-slate-400 text-xs md:text-sm px-2 md:px-0">Une connaissance approfondie du terrain et des partenaires à Lubumbashi.</p>
                  </div>
                  <div className="reveal-fade-up space-y-3 md:space-y-4" data-delay="300ms">
                      <div className="w-14 h-14 md:w-16 md:h-16 bg-gold/20 flex items-center justify-center rounded-full mx-auto text-gold"><Target size={28} className="md:w-8 md:h-8" /></div>
                      <h4 className="text-lg md:text-xl font-bold">Sur-Mesure</h4>
                      <p className="text-slate-400 text-xs md:text-sm px-2 md:px-0">Chaque projet est une œuvre d'art unique, adaptée à vos besoins spécifiques.</p>
                  </div>
              </div>
          </div>
      </section>

    </div>
  );
};

export default AboutPage;

