// One place for facts that repeat across the site (nav, hero, about, contact, footer, <head>).
// Localized text has an `en` and an `es` value. Spanish strings are drafts pending review.
import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/ui';
import aboutPhoto from '../assets/about-photo.jpg';

type Localized = Record<Lang, string>;

export interface Site {
  name: string;
  url: string;
  email: string;
  github: { url: string; label: string };
  linkedin: { url: string; label: string };
  /** Leave undefined to hide the "Résumé (PDF)" button. Per locale, so each language can link its own PDF. */
  resumeUrl?: Partial<Localized>;
  location: Localized;
  title: Localized;
  intro: Localized;
  availability: Localized;
  description: Localized;
  aboutChips: Localized[];
  /** About polaroid. Already cropped to 720×778. */
  photo: { src: ImageMetadata; alt: Localized };
}

export const site: Site = {
  name: 'Josué Martell',
  url: 'https://josuemartell.dev',
  email: 'contact@josuemartell.dev',
  github: { url: 'https://github.com/josushu0', label: 'github.com/josushu0' },
  linkedin: { url: 'https://www.linkedin.com/in/josuemartell', label: 'linkedin.com/in/josuemartell' },
  resumeUrl: undefined,
  location: { en: 'Querétaro, Qro', es: 'Querétaro, Qro' },
  title: { en: 'Web developer', es: 'Desarrollador web' },
  intro: {
    en: "I'm Josué Martell. I build fast, accessible, unmistakable websites and web apps, for clients anywhere.",
    es: 'Soy Josué Martell. Construyo sitios y aplicaciones web rápidos, accesibles e inconfundibles, para clientes en cualquier lugar.',
  },
  availability: {
    en: 'Open to freelance / full-time work',
    es: 'Disponible para freelance / tiempo completo',
  },
  description: {
    en: 'Josué Martell, web developer in Querétaro. Fast, accessible, unmistakable websites and web apps.',
    es: 'Josué Martell, desarrollador web en Querétaro. Sitios y aplicaciones web rápidos, accesibles e inconfundibles.',
  },
  aboutChips: [
    { en: 'Based in Querétaro, Qro', es: 'Vivo en Querétaro, Qro' },
    { en: '4 years building for the web', es: '4 años construyendo para la web' },
    { en: 'Off hours: MTB', es: 'En mis ratos libres: MTB' },
  ],
  photo: {
    src: aboutPhoto,
    alt: {
      en: 'Josué Martell smiling outdoors, with green mountains and clouds behind him',
      es: 'Josué Martell sonriendo al aire libre, con montañas verdes y nubes detrás',
    },
  },
};
