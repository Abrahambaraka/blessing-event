
import React from 'react';
import { VALUES, ICON_MAP } from '../constants';

const Values: React.FC = () => {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-5 text-center md:px-8">
        <p className="reveal-fade-up text-xs font-bold uppercase tracking-[0.25em] text-gold" data-delay="0ms">Ce qui nous guide</p>
        <h2 className="reveal-fade-up mb-4 mt-3 font-serif text-3xl text-navy md:text-5xl" data-delay="0ms">Nos valeurs fondamentales</h2>
        <div className="reveal-fade-up mx-auto mb-10 h-1 w-16 bg-gold md:mb-14" data-delay="150ms" />

        <div className="grid gap-0 border-y border-slate-200 sm:grid-cols-2 sm:gap-4 sm:border-0 md:gap-6 lg:grid-cols-4">
          {VALUES.map((val, index) => {
            const Icon = ICON_MAP[val.icon];
            return (
              <div 
                key={val.id} 
                className="reveal-fade-up group flex items-start gap-4 border-b border-slate-200 bg-white py-4 text-left transition-custom last:border-b-0 sm:block sm:border sm:p-6 sm:hover:-translate-y-1 sm:hover:border-gold sm:hover:shadow-xl md:p-8"
                data-delay={`${index * 150}ms`}
              >

                <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-navy text-gold transition-custom group-hover:bg-gold group-hover:text-navy sm:mb-5 sm:h-12 sm:w-12">
                  <Icon size={24} strokeWidth={1.6} />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="mb-1 font-serif text-lg leading-snug text-navy sm:mb-3 sm:text-xl md:text-2xl">{val.title}</h3>
                  <p className="text-[13px] leading-relaxed text-slate-700 sm:text-base">{val.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Values;
