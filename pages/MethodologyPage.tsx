
import React from 'react';
import { Search, PenTool, PlayCircle, ClipboardCheck } from 'lucide-react';

const MethodologyPage: React.FC = () => {
  const process = [
    {
      title: "Phase d'Écoute & Audit",
      icon: Search,
      desc: "Nous commençons par une immersion totale dans votre vision. Analyse du cahier des charges, définition des objectifs stratégiques et évaluation du budget.",
      details: ["Briefing initial", "Cadrage budgétaire", "Étude de faisabilité"]
    },
    {
      title: "Conception & Design",
      icon: PenTool,
      desc: "Notre bureau de création élabore un concept unique. Nous vous présentons des moodboards, des plans 2D/3D et une proposition financière détaillée.",
      details: ["Moodboard créatif", "Simulation spatiale", "Devis poste par poste"]
    },
    {
      title: "Coordination & Mise en Scène",
      icon: PlayCircle,
      desc: "L'ingénierie prend vie. Nous orchestrons les prestataires, gérons la logistique et effectuons les répétitions protocolaires pour une fluidité absolue.",
      details: ["Rétroplanning précis", "Briefing équipes", "Répétitions VIP"]
    },
    {
      title: "Supervision & Reporting",
      icon: ClipboardCheck,
      desc: "Le jour J, nos directeurs de production assurent une surveillance 360°. Après l'événement, nous fournissons un bilan complet de satisfaction.",
      details: ["Contrôle qualité direct", "Gestion des imprévus", "Débriefing post-event"]
    }
  ];

  return (
    <div className="pt-20 md:pt-24">
      <section className="bg-[#f7f5f0] py-16 md:py-24">
        <div className="container mx-auto px-5 md:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center md:mb-20">
            <p className="reveal-fade-up text-xs font-bold uppercase tracking-[0.25em] text-gold" data-delay="0ms">L'ingénierie du moment</p>
            <h1 className="reveal-fade-up mb-4 mt-3 font-serif text-3xl text-navy md:mb-6 md:text-5xl" data-delay="80ms">Notre méthode</h1>
            <p className="reveal-fade-up text-sm leading-7 text-slate-600 md:text-base" data-delay="150ms">
                La réussite d'un événement n'est jamais le fruit du hasard. C'est l'aboutissement d'un processus rigoureux que nous avons baptisé "L'Ingénierie du Moment".
            </p>
          </div>

          <div className="relative">
            {/* Connection Line */}
            <div className="absolute bottom-0 left-[50%] top-0 hidden w-px bg-gold/30 lg:block"></div>

            <div className="space-y-12 md:space-y-20">
              {process.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <div 
                    key={idx} 
                    className={`reveal-fade-up flex flex-col lg:flex-row items-center gap-6 md:gap-12 ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
                    data-delay={`${idx * 150}ms`}
                  >
                    <div className="flex justify-center lg:w-1/2">
                        <div className="relative z-10 flex h-20 w-20 items-center justify-center border border-gold bg-white text-navy shadow-xl md:h-24 md:w-24">
                            <Icon size={32} />
                            <div className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center bg-gold text-xs font-bold text-navy md:h-8 md:w-8">
                                {idx + 1}
                            </div>
                        </div>
                    </div>
                    <div className="space-y-3 px-4 text-center lg:w-1/2 lg:px-0 lg:text-left md:space-y-4">
                        <h3 className="font-serif text-xl text-navy md:text-2xl">{step.title}</h3>
                        <p className="mx-auto max-w-md text-sm leading-7 text-slate-600 md:text-base lg:mx-0">
                            {step.desc}
                        </p>
                        <div className="flex flex-wrap justify-center gap-2 lg:justify-start">
                            {step.details.map((detail, i) => (
                                <span key={i} className="bg-white px-3 py-1 text-[9px] font-bold uppercase tracking-wider text-slate-500 md:text-[10px]">
                                    {detail}
                                </span>
                            ))}
                        </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="border-t border-slate-200 bg-white py-16 md:py-24">
          <div className="container mx-auto grid items-center gap-8 px-5 md:grid-cols-2 md:gap-16 md:px-8">
              <div>
                  <h2 className="reveal-fade-up mb-4 font-serif text-2xl text-navy md:mb-8 md:text-4xl" data-delay="0ms">La « bénédiction » opérationnelle</h2>
                  <p className="reveal-fade-up mb-4 text-sm leading-7 text-slate-600 md:mb-6 md:text-base" data-delay="150ms">
                      Notre nom n'est pas qu'une étiquette, c'est une promesse. Nous considérons chaque événement comme une bénédiction qui nous est confiée, et notre méthodologie est le bouclier qui protège cette grâce des aléas logistiques.
                  </p>
                  <blockquote className="reveal-fade-up border-l-2 border-gold py-2 pl-6 font-serif text-lg italic text-navy md:text-xl" data-delay="300ms">
                      "Le protocole est la grammaire de l'élégance."
                  </blockquote>
              </div>
              <div className="reveal-fade-up bg-navy p-7 text-white md:p-10" data-delay="200ms">
                  <h3 className="mb-6 font-serif text-2xl text-gold">Nos engagements</h3>
                  <ul className="space-y-4 text-sm text-white/75 md:text-base">
                      <li className="flex items-start">
                          <span className="text-gold mr-3">✓</span>
                          <span>Ponctualité absolue des équipes.</span>
                      </li>
                      <li className="flex items-start">
                          <span className="text-gold mr-3">✓</span>
                          <span>Transparence budgétaire totale.</span>
                      </li>
                      <li className="flex items-start">
                          <span className="text-gold mr-3">✓</span>
                          <span>Confidentialité de vos échanges.</span>
                      </li>
                      <li className="flex items-start">
                          <span className="text-gold mr-3">✓</span>
                          <span>Élégance vestimentaire irréprochable.</span>
                      </li>
                  </ul>
              </div>
          </div>
      </section>


    </div>
  );
};

export default MethodologyPage;
