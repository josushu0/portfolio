// Copy for the home page sections, in English and Spanish.
// Arrays of lines render with <br> between them.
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
  /** bio: one array of parts per paragraph; `mark` highlights a phrase. */
  about: { label: string; title: string[]; bio: BioPart[][]; tag: string; caption: string };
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
        [
          {
            text: "As a kid I wanted to know how the video games and websites I used actually worked. That curiosity led me to a degree in Computer Systems Engineering, and today I'm a full-stack developer.",
          },
        ],
        [
          { text: 'What I enjoy most is ' },
          { text: 'solving real problems for users', mark: 'highlight' },
          { text: " with their experience in mind, sometimes with things they didn't know they needed, and " },
          { text: 'turning manual processes into software', mark: 'accent3' },
          { text: '. I work independently, put quality first, and care as much about clean code as about clear communication with the team.' },
        ],
        [
          {
            text: "Right now I'm learning DevOps and Go. When I'm not coding, I'm playing video games or out mountain biking.",
          },
        ],
      ],
      tag: "That's me ↖",
      caption: 'Josué Martell · 2025',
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
      stampCity: 'Querétaro',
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
      intro: 'Cosas que he construido, clavadas en la pared de mi estudio. Elige una para conocer su historia.',
      note: {
        label: '// nota mental',
        title: ['Más en', 'GitHub →'],
        text: 'Proyectos personales, experimentos y el código detrás de lo que ves aquí.',
      },
    },
    about: {
      label: '// 03 · sobre mí',
      title: ['Hola, soy', 'Josué Martell.'],
      bio: [
        [
          {
            text: 'De niño quería saber cómo funcionaban los videojuegos y las páginas que usaba. Esa curiosidad me llevó a estudiar Ingeniería en Sistemas Computacionales, y hoy soy desarrollador full stack.',
          },
        ],
        [
          { text: 'Lo que más disfruto es ' },
          { text: 'resolver problemas de los usuarios', mark: 'highlight' },
          { text: ' cuidando su experiencia, a veces con cosas que ni sabían que les hacían falta, y ' },
          { text: 'convertir procesos manuales en sistemas', mark: 'accent3' },
          { text: '. Trabajo con autonomía, pongo la calidad primero y cuido tanto el código como la comunicación con el equipo.' },
        ],
        [
          {
            text: 'Ahora estoy aprendiendo DevOps y Go. Cuando no estoy programando, estoy jugando videojuegos o trepando cerros en bici.',
          },
        ],
      ],
      tag: 'Ese soy yo ↖',
      caption: 'Josué Martell · 2025',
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
        'Estoy disponible para trabajo freelance o de tiempo completo: sitios web, aplicaciones web y, de vez en cuando, el rescate de alguno que va lento. Cuéntame qué tienes en mente y para cuándo lo necesitas.',
      signature: '— Josué Martell',
      sendTo: 'Enviar a',
      ring: ['Listo', 'para', 'trabajar'],
      stampCity: 'Querétaro',
    },
  },
};
