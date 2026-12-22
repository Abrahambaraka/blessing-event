
import React from 'react';
import { VALUES, ICON_MAP } from '../constants';

const Values: React.FC = () => {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-5 text-center md:px-8">
        <p className="reveal-fade-up text-xs font-bold uppercase tracking-[0.25em] text-gold" data-delay="0ms">Ce qui nous guide</p>
        <h2 className="reveal-fade-up mb-4 mt-3 font-serif text-3xl text-navy md:text-5xl" data-delay="0ms">Nos valeurs fondamentales</h2>
        <div className="reveal-fade-up mx-auto mb-10 h-1 w-16 bg-gold md:mb-14" data-delay="150ms" />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
          {VALUES.map((val, index) => {
            const Icon = ICON_MAP[val.icon];
            return (
              <div 
                key={val.id} 
                className="reveal-fade-up group border border-slate-200 bg-white p-6 text-left transition-custom hover:-translate-y-1 hover:border-gold hover:shadow-xl md:p-8"
                data-delay={`${index * 150}ms`}
              >

                <div className="mb-7 flex h-12 w-12 items-center justify-center bg-navy text-gold transition-custom group-hover:bg-gold group-hover:text-navy">
                  <Icon size={24} strokeWidth={1.6} />
                </div>
                <h3 className="mb-3 font-serif text-xl text-navy md:text-2xl">{val.title}</h3>
                <p className="text-base leading-relaxed text-slate-700">{val.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Values;
