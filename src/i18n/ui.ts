// UI strings (chrome around the content). Content itself lives in collections and site.ts.
import { getRelativeLocaleUrl } from 'astro:i18n';

export const languages = { en: 'English', es: 'Español' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'es';

export const ui = {
  en: {
    'nav.label': 'Primary',
    'nav.home': 'Josué Martell, home',
    'nav.work': 'Work',
    'nav.about': 'About',
    'nav.experience': 'Experience',
    'nav.hire': 'Hire me',
    'theme.toDark': 'Dark',
    'theme.toLight': 'Light',
    'theme.switchTo': 'Switch to',
    'theme.mode': 'mode',
    'footer.top': 'Back to top ↑',
    'skip': 'Skip to content',
    'exp.now': 'Now',
    'exp.onsite': 'On-site',
    'exp.hybrid': 'Hybrid',
    'exp.remote': 'Remote',
    'exp.full-time': 'Full-time',
    'exp.part-time': 'Part-time',
    'exp.freelance': 'Freelance',
    'exp.internship': 'Internship',
    'cs.allWork': '← All work',
    'cs.number': 'Case study',
    'cs.role': 'Role',
    'cs.stack': 'Stack',
    'cs.timeline': 'Timeline',
    'cs.live': 'Live',
    'cs.code': 'Code',
    'cs.writeup': 'Write-up',
    'cs.snippet': 'snippet',
    'cs.heroPlaceholder': '[HERO SCREENSHOT · 16:9]',
    'cs.next': 'Next project →',
    'cs.more': 'More work →',
    '404.title': 'Page not found',
    '404.label': '// error 404',
    '404.heading': 'This page got lost.',
    '404.text': "The link may be broken, or the page moved. Let's get you back on track.",
    '404.home': '← Back home',
    '404.work': 'See the work',
  },
  es: {
    'nav.label': 'Principal',
    'nav.home': 'Josué Martell, inicio',
    'nav.work': 'Proyectos',
    'nav.about': 'Sobre mí',
    'nav.experience': 'Experiencia',
    'nav.hire': 'Contrátame',
    'theme.toDark': 'Oscuro',
    'theme.toLight': 'Claro',
    'theme.switchTo': 'Cambiar a modo',
    'theme.mode': '',
    'footer.top': 'Volver arriba ↑',
    'skip': 'Saltar al contenido',
    'exp.now': 'Actual',
    'exp.onsite': 'Presencial',
    'exp.hybrid': 'Híbrido',
    'exp.remote': 'Remoto',
    'exp.full-time': 'Tiempo completo',
    'exp.part-time': 'Medio tiempo',
    'exp.freelance': 'Freelance',
    'exp.internship': 'Prácticas profesionales',
    'cs.allWork': '← Todos los proyectos',
    'cs.number': 'Caso de estudio',
    'cs.role': 'Rol',
    'cs.stack': 'Stack',
    'cs.timeline': 'Duración',
    'cs.live': 'Sitio',
    'cs.code': 'Código',
    'cs.writeup': 'Desarrollo del proyecto',
    'cs.snippet': 'fragmento',
    'cs.heroPlaceholder': '[CAPTURA PRINCIPAL · 16:9]',
    'cs.next': 'Siguiente proyecto →',
    'cs.more': 'Más proyectos →',
    '404.title': 'Página no encontrada',
    '404.label': '// error 404',
    '404.heading': 'Esta página se perdió.',
    '404.text': 'Puede que el enlace esté roto o que la página se haya movido. Te ayudo a volver.',
    '404.home': '← Volver al inicio',
    '404.work': 'Ver proyectos',
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UIKey = keyof (typeof ui)['en'];

export function isLang(value: string | undefined): value is Lang {
  return value !== undefined && value in languages;
}

export function useTranslations(lang: Lang) {
  return (key: UIKey): string => ui[lang][key] ?? ui[defaultLang][key];
}

/** The other language (two locales). */
export function otherLang(lang: Lang): Lang {
  return lang === 'en' ? 'es' : 'en';
}

/** Path without the locale prefix: "/en/work/x/" -> "/work/x/". */
export function stripLocale(pathname: string): string {
  const stripped = pathname.replace(/^\/en(?=\/|$)/, '');
  return stripped === '' ? '/' : stripped;
}

/** Localized URL for a locale-less path, e.g. localePath('en', '/work/x/') -> "/en/work/x/". */
export function localePath(lang: Lang, path = '/'): string {
  return getRelativeLocaleUrl(lang, path.replace(/^\//, ''));
}
