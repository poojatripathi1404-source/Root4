import { PageId } from '../data/cafeData';
import { getResolvedOrigin, SITE_CONFIG } from './siteConfig';

export type RoutePageId = PageId | 'not-found';

export interface PageSeoMeta {
  id: RoutePageId;
  path: string;
  label: string;
  title: string;
  description: string;
  robots: string;
  ogType?: 'website' | 'article';
  includeInSitemap: boolean;
  breadcrumbLabel?: string;
}

export const PAGE_PATHS: Record<PageId, string> = {
  home: '/',
  menu: '/menu',
  story: '/our-story',
  playground: '/playground',
  gallery: '/gallery',
  events: '/events',
  reservations: '/reservations',
  contact: '/contact',
};

export const PATH_TO_PAGE: Record<string, PageId> = {
  '/': 'home',
  '/index.html': 'home',
  '/menu': 'menu',
  '/our-story': 'story',
  '/story': 'story',
  '/playground': 'playground',
  '/gallery': 'gallery',
  '/events': 'events',
  '/reservations': 'reservations',
  '/contact': 'contact',
};

export const SEO_META: Record<RoutePageId, PageSeoMeta> = {
  home: {
    id: 'home',
    path: '/',
    label: 'Home',
    title: 'ROOT4 Café | Specialty Coffee, Desserts & Moments',
    description:
      'Visit ROOT4 for specialty coffee, flaky bakery treats, matcha specials, and a playful scrapbook café experience with Milo and Croissy.',
    robots: 'index, follow',
    ogType: 'website',
    includeInSitemap: true,
    breadcrumbLabel: 'Home',
  },
  menu: {
    id: 'menu',
    path: '/menu',
    label: 'Menu',
    title: 'Café Menu — Coffee, Matcha & Bakery | ROOT4',
    description:
      'Explore the ROOT4 café menu featuring specialty espresso, Spanish Latte, Strawberry Matcha, breakfast plates, grilled sandwiches, and fresh pastries.',
    robots: 'index, follow',
    ogType: 'website',
    includeInSitemap: true,
    breadcrumbLabel: 'Menu',
  },
  story: {
    id: 'story',
    path: '/our-story',
    label: 'Our Story',
    title: 'Our Story — How ROOT4 Café Began | ROOT4',
    description:
      'Read the origin story behind ROOT4 café, how Milo and Croissy were sketched on a napkin, and our mission to brew joyful coffee moments.',
    robots: 'index, follow',
    ogType: 'article',
    includeInSitemap: true,
    breadcrumbLabel: 'Our Story',
  },
  playground: {
    id: 'playground',
    path: '/playground',
    label: 'Playground',
    title: 'The Coffee Playground — Quiz & Mood Board | ROOT4',
    description:
      'Build your dream café mood board, take our quick coffee personality quiz, spin the drink wheel, and spot hidden Milo stickers at ROOT4.',
    robots: 'index, follow',
    ogType: 'website',
    includeInSitemap: true,
    breadcrumbLabel: 'Playground',
  },
  gallery: {
    id: 'gallery',
    path: '/gallery',
    label: 'Gallery',
    title: 'Polaroid Café Gallery — Photos & Vibes | ROOT4',
    description:
      'Browse snapshots of ROOT4’s colourful café interior, latte art, strawberry matcha, fresh croissants, and sunny coffee moments with friends.',
    robots: 'index, follow',
    ogType: 'website',
    includeInSitemap: true,
    breadcrumbLabel: 'Gallery',
  },
  events: {
    id: 'events',
    path: '/events',
    label: 'Events',
    title: 'Café Events, Workshops & Offers | ROOT4',
    description:
      'Discover seasonal drinks, coffee tasting workshops, and live acoustic evenings on the ROOT4 community board. Save your spot today.',
    robots: 'index, follow',
    ogType: 'website',
    includeInSitemap: true,
    breadcrumbLabel: 'Events',
  },
  reservations: {
    id: 'reservations',
    path: '/reservations',
    label: 'Reservations',
    title: 'Reserve a Table — Book Your Visit | ROOT4 Café',
    description:
      'Plan a solo coffee date, catch-up for two, or group celebration. Request your sunny corner table at ROOT4 café in a few quick steps.',
    robots: 'index, follow',
    ogType: 'website',
    includeInSitemap: true,
    breadcrumbLabel: 'Reservations',
  },
  contact: {
    id: 'contact',
    path: '/contact',
    label: 'Contact',
    title: 'Contact, Hours & Location | ROOT4 Café',
    description:
      'Get in touch with ROOT4 café for event ideas, workshop inquiries, location details, and opening hours. Drop us a note anytime.',
    robots: 'index, follow',
    ogType: 'website',
    includeInSitemap: true,
    breadcrumbLabel: 'Contact',
  },
  'not-found': {
    id: 'not-found',
    path: '/404',
    label: 'Page Not Found',
    title: 'Page Not Found (404) | ROOT4 Café',
    description:
      'Milo could not find that page at ROOT4 café. Head back home or explore our coffee menu, story, playground, and upcoming events.',
    robots: 'noindex, follow',
    ogType: 'website',
    includeInSitemap: false,
    breadcrumbLabel: '404',
  },
};

export function getCanonicalUrl(pageId: RoutePageId): string {
  const origin = getResolvedOrigin();
  const path = SEO_META[pageId].path;
  if (!origin) return path;
  return path === '/' ? `${origin}/` : `${origin}${path}`;
}

export function getBreadcrumbTrail(pageId: RoutePageId): { name: string; path: string }[] {
  if (pageId === 'home') {
    return [{ name: SITE_CONFIG.brandName, path: '/' }];
  }
  return [
    { name: 'Home', path: '/' },
    { name: SEO_META[pageId].breadcrumbLabel ?? SEO_META[pageId].label, path: SEO_META[pageId].path },
  ];
}
