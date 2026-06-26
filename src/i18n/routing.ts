import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'es', 'de', 'fr'] as const,
  defaultLocale: 'es',
});

export type Locale = (typeof routing.locales)[number];
