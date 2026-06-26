import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  locales: ['en', 'es', 'de', 'fr'],
  defaultLocale: 'en',
});

export const config = {
  matcher: ['/((?!_next|_vercel|.*\\..*).*)'],
};
