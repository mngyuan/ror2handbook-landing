module.exports = {
  // English stays at /, the others under /ru and /pt-BR. proxy.js picks
  // the locale from the browser's Accept-Language on every page, so
  // Next's own detection (which only runs on /) is off.
  i18n: {
    locales: ['en', 'ru', 'pt-BR'],
    defaultLocale: 'en',
    localeDetection: false,
  },
};
