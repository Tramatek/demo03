/**
 * Marketing-site locale helpers.
 * Starlight drives Astro.currentLocale for docs, but file-based marketing
 * pages under `src/pages/fr/` should derive locale from the pathname so
 * nav/footer copy stays correct regardless of Starlight's generated i18n.
 */

export type MarketingLocale = 'en' | 'fr' | 'id';

export function getMarketingLocale(
  pathname: string,
  currentLocale?: string | undefined
): MarketingLocale {
  const normalizedPath = pathname.replace(/^\/demo03(?=\/|$)/, '') || '/';
  if (normalizedPath === '/id' || normalizedPath.startsWith('/id/'))
    return 'id';
  if (normalizedPath === '/fr' || normalizedPath.startsWith('/fr/'))
    return 'fr';
  if (currentLocale === 'id') return 'id';
  if (currentLocale === 'fr') return 'fr';
  return 'en';
}

export function localePath(locale: MarketingLocale, path = ''): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'fr') {
    if (clean === '/' || clean === '') return '/fr';
    return `/fr${clean}`;
  }
  if (locale === 'id') {
    if (clean === '/' || clean === '') return '/id';
    return `/id${clean}`;
  }
  return clean === '' ? '/' : clean;
}
