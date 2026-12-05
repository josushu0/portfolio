// Copy for the home page sections. English is the design's final copy; Spanish is a draft pending review.
// Arrays of lines render with <br> between them. [Bracketed] text is a placeholder.
import type { Lang } from './ui';

interface BioPart { text: string; mark?: 'highlight' | 'accent3' }

export interface HomeCopy {
  hero: {
    /** The giant wordmark. Spanish keeps the English words (they don't fit translated); see wordmarkLang. */
    wordmark: [string, string];
    wordmarkLang: Lang;
    /** What screen readers hear for the h1. */
    heading: string;
    hello: string;
    cta: string;
  };
  work: { label: string; title: string; intro: string; note: { label: string; title: string[]; text: string } };
  about: { label: string; title: string[]; bio: BioPart[]; tag: string; caption: string };
  experience: { label: string; title: string; resume: string; tabsLabel: string };
  contact: {
    label: string;
    title: string;
    intro: string;
    cardTitle: string[];
    cardText: string;
    signature: string;
    sendTo: string;
    ring: string[];
    stampCity: string;
  };
}

export const homeCopy: Record<Lang, HomeCopy> = {
  en: {
    hero: {
      wordmark: ['Web', 'Developer'],
      wordmarkLang: 'en',
      heading: 'Web developer',
      hello: '// hello',
      cta: 'See the work ↓',
    },
    work: {
      label: '// 02 · work',
      title: 'Selected work',
      intro: "Things I've built, pinned up like a studio wall. Pick one to read the story.",
      note: {
        label: '// note to self',
        title: ['More on', 'GitHub →'],
        text: 'Side projects, experiments and the code behind these.',
      },
    },
    about: {
      label: '// 03 · about',
      title: ["Hello, I'm", 'Josué Martell.'],
      bio: [
        { text: "I'm a web developer. I like building things that " },
        { text: 'load fast', mark: 'highlight' },
        { text: ', ' },
        { text: 'work for everyone', mark: 'accent3' },
        { text: ' and have a bit of personality.' },
      ],
      tag: "That's me ↖",
      caption: 'Josué Martell · Cadereyta, 2025',
    },
    experience: {
      label: '// 04 · experience',
      title: 'Experience',
      resume: 'Résumé (PDF)',
      tabsLabel: 'Roles',
    },
    contact: {
      label: '// 05 · contact',
      title: 'Drop me a line',
      intro: 'Projects, questions, or just to say hi. Every message gets a reply.',
      cardTitle: ['Got an idea?', "Let's build it."],
      cardText:
        "I'm open to new freelance / full-time work: websites, web apps, and the occasional rescue of a slow one. Tell me what you're making and when you need it.",
      signature: '— Josué Martell',
      sendTo: 'Send to',
      ring: ['Open', 'for', 'work'],
      stampCity: '[CITY]',
    },
  },
  es: {
    hero: {
      wordmark: ['Web', 'Developer'],
      wordmarkLang: 'en',
      heading: 'Desarrollador web',
      hello: '// hola',
      cta: 'Ver proyectos ↓',
    },
    work: {
      label: '// 02 · proyectos',
      title: 'Proyectos',
      intro: 'Cosas que he construido, clavadas en la pared como en un estudio. Elige una para leer la historia.',
      note: {
        label: '// nota personal',
        title: ['Más en', 'GitHub →'],
        text: 'Proyectos personales, experimentos y el código detrás de estos.',
      },
    },
    about: {
      label: '// 03 · sobre mí',
      title: ['Hola, soy', 'Josué Martell.'],
      bio: [
        { text: 'Soy desarrollador web. Me gusta construir cosas que ' },
        { text: 'cargan rápido', mark: 'highlight' },
        { text: ', ' },
        { text: 'funcionan para todos', mark: 'accent3' },
        { text: ' y tienen un poco de personalidad.' },
      ],
      tag: 'Ese soy yo ↖',
      caption: 'Josué Martell · Cadereyta, 2025',
    },
    experience: {
      label: '// 04 · experiencia',
      title: 'Experiencia',
      resume: 'CV (PDF)',
      tabsLabel: 'Puestos',
    },
    contact: {
      label: '// 05 · contacto',
      title: 'Escríbeme',
      intro: 'Proyectos, preguntas o solo para saludar. Respondo todos los mensajes.',
      cardTitle: ['¿Tienes una idea?', 'Hagámosla.'],
      cardText:
        'Estoy disponible para trabajo freelance o de tiempo completo: sitios web, aplicaciones web y, de vez en cuando, rescatar alguno que va lento. Cuéntame qué estás haciendo y para cuándo lo necesitas.',
      signature: '— Josué Martell',
      sendTo: 'Enviar a',
      ring: ['Listo', 'para', 'trabajar'],
      stampCity: '[CIUDAD]',
    },
  },
};
