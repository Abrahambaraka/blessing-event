
import React from 'react';

const Methodology: React.FC = () => {
  const steps = [
    { name: "L'Écoute", desc: "Analyse de vos objectifs, de votre culture, du nombre d’invités et de votre budget." },
    { name: "La Conception", desc: "Concept créatif, devis détaillé et maquette 3D selon la formule retenue." },
    { name: "La Réalisation", desc: "Coordination des prestataires, installation technique et répétitions protocolaires." },
    { name: "Le Suivi", desc: "Présence de nos superviseurs sur le terrain jusqu’au départ du dernier invité." }
  ];

  return (
    <section id="methodology-preview" className="bg-navy py-16 text-white md:py-24">
      <div className="container mx-auto px-5 md:px-8">
        <div className="flex flex-col items-start gap-12 lg:flex-row lg:gap-20">
          <div className="lg:w-1/3">
             <h3 className="reveal-fade-up text-xs font-bold uppercase tracking-[0.25em] text-gold md:text-sm" data-delay="0ms">Notre processus</h3>
             <h2 className="reveal-fade-up mb-5 mt-3 font-serif text-3xl leading-tight text-white md:text-4xl" data-delay="150ms">Votre projet, notre méthodologie</h2>
             <p className="reveal-fade-up mb-8 text-base leading-relaxed text-white/80" data-delay="300ms">Un événement mémorable est une bénédiction que nous mettons en scène avec précision, écoute et exigence.</p>
             <div className="reveal-fade-up" data-delay="450ms">
               <a href="#methodology" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-gold transition-all hover:gap-4 group">
                  Étudier notre méthode complète <span className="text-lg group-hover:translate-x-1 transition-transform">→</span>
               </a>
             </div>
          </div>
          <div className="grid w-full gap-3 lg:w-2/3">
            {steps.map((step, idx) => (

              <div 
                key={idx} 
                className="reveal-fade-up group flex items-start gap-5 border-b border-white/15 py-5 first:pt-0 md:gap-8 md:py-7"
                data-delay={`${idx * 150}ms`}
              >

                <div className="font-serif text-3xl text-gold/70 transition-custom group-hover:text-gold md:text-4xl">0{idx + 1}</div>
                <div className="pt-1">
                  <h4 className="mb-2 text-sm font-bold uppercase tracking-[0.16em] text-white md:text-base">{step.name}</h4>
                  <p className="text-base leading-relaxed text-white/80">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Methodology;
