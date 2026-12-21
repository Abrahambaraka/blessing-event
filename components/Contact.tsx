
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook, Music2 } from 'lucide-react';
import { SITE_CONTACT } from '../src/constants/contact';

const EVENT_TYPES = [
  'Mariage de Prestige',
  'Cérémonie privée ou familiale',
  'Sommet Institutionnel',
  'Soirée de Gala',
  'Lancement de Produit',
  'Festival ou partenariat annuel',
  'Autre',
] as const;

const SUBMIT_TIMEOUT_MS = 15_000;
const SUCCESS_RESET_MS = 8_000;

type FormSubmitPayload = {
  success?: boolean | string;
  message?: string;
};

function isFormSubmitSuccess(data: FormSubmitPayload | null): boolean {
  if (!data) return false;
  return data.success === true || data.success === 'true';
}

const Contact: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    const form = e.currentTarget;
    const formData = new FormData(form);

    const honey = String(formData.get('_honey') ?? '').trim();
    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const eventType = String(formData.get('eventType') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();

    const markSuccess = () => {
      setSubmitStatus('success');
      form.reset();
      window.setTimeout(() => setSubmitStatus('idle'), SUCCESS_RESET_MS);
    };

    // Honeypot : on simule un succès sans appeler l’API
    if (honey) {
      markSuccess();
      setIsSubmitting(false);
      return;
    }

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), SUBMIT_TIMEOUT_MS);

    try {
      const response = await fetch(SITE_CONTACT.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          name,
          email,
          eventType,
          message,
          _subject: `Demande de devis - ${eventType} | Blessing Event`,
          _replyto: email,
          _template: 'table',
          _captcha: 'false',
          _honey: honey,
        }),
      });

      let data: FormSubmitPayload | null = null;
      try {
        data = (await response.json()) as FormSubmitPayload;
      } catch {
        data = null;
      }

      if (!response.ok || !isFormSubmitSuccess(data)) {
        throw new Error(data?.message || 'FormSubmit error');
      }

      markSuccess();
    } catch {
      setSubmitStatus('error');
    } finally {
      window.clearTimeout(timeoutId);
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact-section" className="bg-[#f7f5f0] py-16 md:py-24">
      <div className="container mx-auto px-5 md:px-8">
        <div className="flex flex-col overflow-hidden border border-slate-200 bg-white shadow-2xl lg:flex-row">
          {/* Info Side */}
          <div className="bg-navy p-6 md:p-12 lg:w-2/5 text-white flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-gold/10 rounded-full -translate-y-16 translate-x-16"></div>
            <div className="relative z-10">
              <h2 className="text-2xl md:text-4xl font-bold mb-4 md:mb-6 font-serif">Contactez L'Excellence</h2>
              <p className="text-slate-400 mb-8 md:mb-12 text-sm md:text-base">Prêt à marquer les esprits ? Donnez à votre événement la dimension qu'il mérite.</p>
              
              <div className="space-y-5 md:space-y-8">
                <div className="flex items-start space-x-3 md:space-x-4">
                  <div className="bg-white/10 p-2 md:p-3 rounded-lg text-gold flex-shrink-0"><MapPin size={20} className="md:w-6 md:h-6" /></div>
                  <div>
                    <p className="text-[10px] md:text-xs uppercase tracking-widest text-gold font-bold mb-1">Bureau</p>
                    <p className="text-xs md:text-sm">{SITE_CONTACT.address}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 md:space-x-4">
                  <div className="bg-white/10 p-2 md:p-3 rounded-lg text-gold flex-shrink-0"><Phone size={20} className="md:w-6 md:h-6" /></div>
                  <div>
                    <p className="text-[10px] md:text-xs uppercase tracking-widest text-gold font-bold mb-1">Ligne Directe</p>
                    <a href={SITE_CONTACT.phoneTel} className="text-xs md:text-sm hover:text-gold transition-colors">
                      {SITE_CONTACT.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3 md:space-x-4">
                  <div className="bg-white/10 p-2 md:p-3 rounded-lg text-gold flex-shrink-0"><Mail size={20} className="md:w-6 md:h-6" /></div>
                  <div>
                    <p className="text-[10px] md:text-xs uppercase tracking-widest text-gold font-bold mb-1">Email</p>
                    <a href={`mailto:${SITE_CONTACT.email}`} className="text-xs md:text-sm break-all hover:text-gold transition-colors">
                      {SITE_CONTACT.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 md:mt-12 relative z-10">
              <p className="text-[10px] md:text-xs uppercase tracking-widest text-gold font-bold mb-3 md:mb-4">Réseaux Sociaux</p>
              <div className="flex space-x-3 md:space-x-4">
                <a href={SITE_CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-custom hover:bg-gold md:h-10 md:w-10" aria-label="Instagram Blessing Event"><Instagram size={18} className="md:h-5 md:w-5" /></a>
                <a href={SITE_CONTACT.facebook} target="_blank" rel="noopener noreferrer" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-custom hover:bg-gold md:h-10 md:w-10" aria-label="Facebook Blessing Event"><Facebook size={18} className="md:h-5 md:w-5" /></a>
                <a href={SITE_CONTACT.tiktok} target="_blank" rel="noopener noreferrer" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-custom hover:bg-gold md:h-10 md:w-10" aria-label="TikTok Blessing Event"><Music2 size={18} className="md:h-5 md:w-5" /></a>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="p-6 md:p-12 lg:w-3/5">
            <form onSubmit={handleSubmit} className="relative space-y-4 md:space-y-6">
              <input
                type="text"
                name="_honey"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute -left-[9999px] h-px w-px overflow-hidden"
              />
              <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                <div>
                  <label htmlFor="name" className="block text-[10px] md:text-xs uppercase tracking-widest text-navy font-bold mb-2">Nom Complet</label>
                  <input 
                    type="text" 
                    id="name"
                    name="name"
                    required
                    className="w-full bg-slate-50 border border-slate-200 px-3 md:px-4 py-2.5 md:py-3 text-xs md:text-sm focus:ring-2 focus:ring-gold outline-none transition-custom" 
                    autoComplete="name"
                    placeholder="John Doe" 
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-[10px] md:text-xs uppercase tracking-widest text-navy font-bold mb-2">Email</label>
                  <input 
                    type="email" 
                    id="email"
                    name="email"
                    required
                    className="w-full bg-slate-50 border border-slate-200 px-3 md:px-4 py-2.5 md:py-3 text-xs md:text-sm focus:ring-2 focus:ring-gold outline-none transition-custom" 
                    autoComplete="email"
                    placeholder="john@example.com" 
                  />
                </div>
              </div>
              <div>
                <label htmlFor="eventType" className="block text-[10px] md:text-xs uppercase tracking-widest text-navy font-bold mb-2">Type d'Événement</label>
                <select 
                  id="eventType"
                  name="eventType"
                  required
                  className="w-full bg-slate-50 border border-slate-200 px-3 md:px-4 py-2.5 md:py-3 text-xs md:text-sm focus:ring-2 focus:ring-gold outline-none transition-custom"
                >
                  {EVENT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-[10px] md:text-xs uppercase tracking-widest text-navy font-bold mb-2">Votre Message</label>
                <textarea 
                  id="message"
                  name="message"
                  required
                  rows={4} 
                  className="w-full bg-slate-50 border border-slate-200 px-3 md:px-4 py-2.5 md:py-3 text-xs md:text-sm focus:ring-2 focus:ring-gold outline-none transition-custom" 
                  placeholder="Parlez-nous de votre vision..."
                ></textarea>
              </div>
              
              {submitStatus === 'success' && (
                <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded text-sm">
                  ✓ Votre demande a été envoyée avec succès ! Nous vous répondrons dans les plus brefs délais.
                </div>
              )}
              
              {submitStatus === 'error' && (
                <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded text-sm">
                  ✗ Une erreur s'est produite. Réessayez ou écrivez-nous à{' '}
                  <a href={`mailto:${SITE_CONTACT.email}`} className="underline font-semibold">
                    {SITE_CONTACT.email}
                  </a>.
                </div>
              )}
              
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full py-3 md:py-4 bg-navy text-white font-bold tracking-[0.15em] md:tracking-[0.2em] uppercase text-xs md:text-sm hover:bg-gold transition-custom shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Envoi en cours...' : 'Envoyer ma Demande'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
