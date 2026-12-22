
import React from 'react';
import Contact from '../components/Contact';
import { HelpCircle, Clock, MapPin, Phone, Mail, Download } from 'lucide-react';
import { SITE_CONTACT } from '../src/constants/contact';

const ContactPage: React.FC = () => {
  const faqs = [
    { q: "Quels sont vos délais pour organiser un mariage ?", a: "Pour un mariage de prestige, nous recommandons de nous contacter au moins 3 semaines ou 1 mois à l'avance, bien que nous puissions gérer des demandes urgentes sous conditions." },
    { q: "Travaillez-vous en dehors de Lubumbashi ?", a: "Oui, nous intervenons dans toute la République Démocratique du Congo, particulièrement à Kinshasa, Kolwezi, Goma, Bukavu, Kisangani, Kasumbalesa, Likasi, Kananga et Mbuji-Mayi..." },
    { q: "Proposez-vous la location de matériel seule ?", a: "Nous privilégions les prestations complètes avec mise en place, afin de garantir l'excellence du rendu final." }
  ];

  return (
    <div>
      <section className="bg-navy py-16 md:py-24">
          <div className="container mx-auto px-5 text-center md:px-8">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-gold">À votre écoute</p>
              <h1 className="font-serif text-3xl text-white md:text-5xl">Écrivons votre histoire</h1>
              <p className="mx-auto mt-4 max-w-2xl font-serif text-base italic text-white/65 md:text-lg">Prenez rendez-vous avec l'excellence pour vos futurs projets.</p>
              <a
                  href="/documents/profil-entreprise-blessing-event.pdf"
                  download="Profil-d-Entreprise-Blessing-Event.pdf"
                  className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 bg-gold px-6 py-3 text-sm font-bold uppercase tracking-wider text-navy transition-colors hover:bg-white"
              >
                  <Download size={18} aria-hidden="true" />
                  Télécharger notre profil
              </a>
          </div>
      </section>

      <div className="bg-white">
        <Contact />
      </div>

      <section className="bg-[#f7f5f0] py-16 md:py-24">
          <div className="container mx-auto px-5 md:px-8">
              <div className="grid lg:grid-cols-3 gap-8 md:gap-12">
                  <div className="lg:col-span-1 space-y-6 md:space-y-8">
                      <h2 className="font-serif text-2xl text-navy md:text-3xl">Informations utiles</h2>
                      <div className="space-y-4 md:space-y-6">
                          <div className="flex items-center space-x-3 md:space-x-4">
                              <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-navy text-gold md:h-12 md:w-12"><Clock size={18} /></div>
                              <div>
                                  <p className="font-bold text-navy text-sm md:text-base">Heures d'Ouverture</p>
                                  <p className="text-base leading-relaxed text-slate-700">Lun - Ven : 08h00 - 18h00</p>
                              </div>
                          </div>
                          <div className="flex items-center space-x-3 md:space-x-4">
                              <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-navy text-gold md:h-12 md:w-12"><MapPin size={18} /></div>
                              <div>
                                  <p className="font-bold text-navy text-sm md:text-base">Bureau Local</p>
                                  <p className="text-base leading-relaxed text-slate-700">{SITE_CONTACT.addressShort}</p>
                              </div>
                          </div>
                          <div className="flex items-center space-x-3 md:space-x-4">
                              <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-navy text-gold md:h-12 md:w-12"><Phone size={18} /></div>
                              <div>
                                  <p className="font-bold text-navy text-sm md:text-base">Téléphone</p>
                                  <a href={SITE_CONTACT.phoneTel} className="text-base leading-relaxed text-slate-700 hover:text-gold-contrast transition-colors">
                                    {SITE_CONTACT.phone}
                                  </a>
                              </div>
                          </div>
                          <div className="flex items-center space-x-3 md:space-x-4">
                              <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-navy text-gold md:h-12 md:w-12"><Mail size={18} /></div>
                              <div>
                                  <p className="font-bold text-navy text-sm md:text-base">Email</p>
                                  <a href={`mailto:${SITE_CONTACT.email}`} className="break-all text-base leading-relaxed text-slate-700 transition-colors hover:text-gold-contrast">
                                    {SITE_CONTACT.email}
                                  </a>
                              </div>
                          </div>
                      </div>
                  </div>

                  <div className="lg:col-span-2">
                      <h2 className="mb-6 flex items-center font-serif text-2xl text-navy md:mb-10 md:text-3xl">
                          <HelpCircle className="mr-3 md:mr-4 text-gold flex-shrink-0" size={24} /> Questions Fréquentes
                      </h2>
                      <div className="space-y-4 md:space-y-6">
                          {faqs.map((faq, i) => (
                              <div key={i} className="border border-slate-200 bg-white p-5 md:p-7">
                                  <h4 className="mb-2 font-serif text-lg text-navy md:mb-3 md:text-xl">{faq.q}</h4>
                                  <p className="text-base leading-relaxed text-slate-700">{faq.a}</p>
                              </div>
                          ))}
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* Map Placeholder */}
      <section className="relative aspect-[16/10] w-full bg-slate-200 md:aspect-auto md:h-[400px]">
          <div className="absolute inset-0 flex items-center justify-center bg-navy/5">
              <div className="text-center px-4">
                  <MapPin size={36} className="mx-auto mb-3 animate-bounce text-gold-contrast md:mb-4 md:h-12 md:w-12" />
                  <p className="text-navy font-bold uppercase tracking-widest text-sm md:text-base">Lubumbashi, Haut-Katanga, RDC</p>
                  <p className="mt-2 text-base text-slate-700">Visitez-nous sur rendez-vous</p>
              </div>
          </div>
          {/* Real Map would be integrated here */}
          <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1600" className="h-full w-full object-cover object-[center_20%] opacity-20 grayscale" alt="Map background" />
      </section>
    </div>
  );
};

export default ContactPage;
