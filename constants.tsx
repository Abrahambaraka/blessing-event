
import React from 'react';
import { Building2, CalendarDays, ClipboardCheck, FileText, Flower2, Handshake, Heart, Lightbulb, MessageCircle, Palette, ShieldCheck, Smartphone, Star, Utensils, Users, Clock } from 'lucide-react';
import { Service, Value } from './types';

export const SERVICES: Service[] = [
  {
    id: 'private-events',
    title: 'Événements privés & célébrations',
    subtitle: "Les grandes étapes de la vie, mises en scène avec soin.",
    description: 'Mariages, cérémonies, fêtes familiales et soirées privées : nous imaginons une célébration qui vous ressemble, coordonnons les prestataires et veillons au respect de vos traditions.',
    image: '/service-private-events.jpeg',
    icon: 'Heart',
    details: ['Mariages & cérémonies', 'Célébrations familiales et anniversaires', 'Soirées privées et thématiques']
  },
  {
    id: 'protocol',
    title: 'Accueil, protocole & service en salle',
    subtitle: 'Le premier sourire, la première impression.',
    description: 'Des hôtesses, agents de protocole, serveurs et maîtres d’hôtel assurent un accueil personnalisé, l’orientation des invités, le placement VIP et un service fluide et discret.',
    image: '/service-protocol.jpeg',
    icon: 'Users',
    details: ['Hôtesses & agents de protocole', 'Accueil personnalisé et placement VIP', 'Serveurs & maîtres d’hôtel']
  },
  {
    id: 'corporate',
    title: 'Événements corporate & institutionnels',
    subtitle: 'Votre image de marque en scène.',
    description: 'Lancements de produits, galas, sommets et conférences : nous coordonnons votre événement de la conception à la supervision, en accord avec votre image de marque.',
    image: '/service-corporate.jpeg',
    icon: 'Building2',
    details: ['Lancements de produits, galas, sommets & dîners d’affaires', 'Protocole VIP et coordination institutionnelle', 'Branding, signalétique et supports événementiels', 'Invitations imprimées ou animées, RSVP et accès par QR code']
  },
  {
    id: 'catering',
    title: 'Service Traiteur & Gastronomie',
    subtitle: "Une signature gustative d'exception.",
    description: 'Menus adaptés à votre réception, buffets et service à table : nous coordonnons la proposition culinaire, la mise en place et le rythme du service selon votre événement.',
    image: '/service-catering.jpeg',
    icon: 'Utensils',
    details: ['Menus et buffets adaptés à l’événement', 'Coordination des équipes de cuisine', 'Mise en place et service en salle']
  },
  {
    id: 'decoration',
    title: 'Décoration & Scénographie',
    subtitle: "Sublimer l'espace.",
    description: "Nous ne décorons pas une salle, nous créons une atmosphère. Grâce à notre bureau de design, nous concevons des univers visuels cohérents (bohème, royal, minimaliste).",
    image: '/service-decoration.jpeg',
    icon: 'Palette',
    details: ['Direction artistique et ambiance visuelle', 'Décors, mobilier et art de la table', 'Scénographie adaptée au lieu']
  },
  {
    id: 'service-poles',
    title: 'Nos 12 pôles de services',
    subtitle: 'Une équipe, des expertises complémentaires.',
    description: 'Les pôles sont réunis autour de votre événement et mobilisés selon le format retenu.',
    image: '/service-poles.jpeg',
    icon: 'Users',
    details: [
      'Conception & projection 3D : maquettes de salle, chapiteau ou scène',
      'Direction artistique & scénographie : espaces, décors et éclairage',
      'Branding & signalétique : arches, totems et habillage',
      'Planning & coordination : rétroplanning et prestataires',
      'Accueil & protocole : orientation et invités VIP',
      'Uniformes & adaptabilité thématique',
      'Service de table & salle : dressage et service',
      'Traiteur & gastronomie : menus et buffets',
      'Médias & captation : photo et vidéo',
      'Communication & diffusion : visuels et relais',
      'Logistique & montage/démontage',
      'Supervision & clôture : contrôle qualité et suivi'
    ]
  },
  {
    id: 'event-packages',
    title: 'Nos formules : Bronze, Diamond & Gold',
    subtitle: 'Une offre adaptée à votre événement.',
    description: 'Les formules sont un point de départ. Le contenu final est précisé dans votre proposition selon vos besoins et le format de l’événement.',
    image: '/service-uniforms.jpg',
    icon: 'Star'
  },
  {
    id: 'annual-partnerships',
    title: 'Partenariats & éditions annuelles',
    subtitle: 'Un accompagnement dans la durée.',
    description: 'Nous accompagnons les entreprises, institutions, églises, ONG et organisateurs de festivals pour leurs événements récurrents.',
    image: '/service-partnerships.jpeg',
    icon: 'Handshake',
    details: [
      'Contrats-cadres, interlocuteur dédié et tarifs préférentiels négociés',
      'Priorité de réservation sur les dates clés et facturation consolidée selon accord',
      'Co-production de festivals : scénographie, sponsors, billetterie QR et protocole VIP',
      'Réseau de lieux et prestataires : salles, traiteurs, sonorisation et impression',
      'Suivi cohérent d’une édition à la suivante'
    ]
  },
  {
    id: 'booking-process',
    title: 'Comment réserver avec nous ?',
    subtitle: 'Un parcours simple et transparent.',
    description: 'Partagez votre projet et nous vous accompagnons de la première discussion jusqu’à la coordination du Jour J.',
    image: '/service-hospitality.png',
    icon: 'Smartphone'
  }
];

export const EVENT_PACKAGES = [
  {
    name: 'Bronze',
    features: ['Planning', 'Coordination', 'Accueil', 'Service en salle', 'Supervision']
  },
  {
    name: 'Diamond',
    featured: true,
    features: ['Conception 3D', 'Scénographie & branding', 'Coordination & protocole', 'Service en salle', 'Traiteur & médias']
  },
  {
    name: 'Gold',
    features: ['Planning', 'Protocole', 'Service en salle', 'Traiteur & médias', 'Communication & supervision']
  }
] as const;

export const BOOKING_STEPS = [
  {
    number: '01',
    title: 'Premier contact & briefing',
    description: 'Partagez le type d’événement, la date, le lieu et le nombre d’invités.',
    icon: MessageCircle
  },
  {
    number: '02',
    title: 'Proposition & devis',
    description: 'Nous préparons une offre structurée selon votre projet et vos besoins.',
    icon: FileText
  },
  {
    number: '03',
    title: 'Contractualisation',
    description: 'Le contrat ou bon de commande, puis l’acompte, confirment la date.',
    icon: ClipboardCheck
  },
  {
    number: '04',
    title: 'Production & coordination',
    description: 'Nous validons les supports, coordonnons les prestataires et supervisons le Jour J.',
    icon: CalendarDays
  }
] as const;

export const VALUES: Value[] = [
  {
    id: 'integrity',
    title: "L'Intégrité",
    description: "Une transparence totale dans nos processus et nos tarifs.",
    icon: 'ShieldCheck'
  },
  {
    id: 'refinement',
    title: 'Le Raffinement',
    description: 'Une esthétique soignée, du choix des fleurs à la tenue de nos hôtesses.',
    icon: 'Star'
  },
  {
    id: 'rigor',
    title: 'La Rigueur',
    description: 'Une ponctualité et un respect des codes protocolaires sans faille.',
    icon: 'Clock'
  },
  {
    id: 'innovation',
    title: "L'Innovation",
    description: "L'intégration de la technologie pour fluidifier l'expérience de vos invités.",
    icon: 'Lightbulb'
  }
];

export const ICON_MAP: Record<string, any> = {
  ShieldCheck,
  Star,
  Clock,
  Lightbulb,
  Users,
  Heart,
  Utensils,
  Palette,
  Smartphone,
  Flower2,
  Building2,
  Handshake
};
