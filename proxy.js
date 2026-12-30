import {NextResponse} from 'next/server';

// Browser language (first subtag) -> site locale.
const LOCALES = {ru: 'ru', pt: 'pt-BR'};

// Sends Russian and Portuguese browsers from any English page to the same
// page under /ru or /pt-BR. Languages are tried in the browser's order of
// preference; English, or a cookie from an explicit choice, stops it.
export function proxy(request) {
  const {nextUrl, cookies, headers} = request;
  if (nextUrl.locale !== 'en' || cookies.has('NEXT_LOCALE')) return;
  const locale = pickLocale(headers.get('accept-language') || '');
  if (!locale) return;
  const url = nextUrl.clone();
  url.locale = locale;
  return NextResponse.redirect(url);
}

const pickLocale = (header) => {
  const languages = header
    .split(',')
    .map((part) => {
      const [tag, ...params] = part.trim().split(';');
      const q = params.find((p) => p.trim().startsWith('q='));
      return {
        language: tag.split('-')[0].toLowerCase(),
        q: q ? Number(q.trim().slice(2)) : 1,
      };
    })
    .filter(({language, q}) => language && q > 0)
    .sort((a, b) => b.q - a.q);
  for (const {language} of languages) {
    if (language === 'en') return null;
    if (LOCALES[language]) return LOCALES[language];
  }
  return null;
};

export const config = {
  matcher: ['/', '/((?!api|_next|.*\\..*).*)'],
};
