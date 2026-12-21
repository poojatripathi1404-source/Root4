import { MENU_ITEMS, MENU_TABS } from '../data/cafeData';
import { getBreadcrumbTrail, getCanonicalUrl, RoutePageId, SEO_META } from './seoConfig';
import { getResolvedOrigin, isPlaceholderValue, SITE_CONFIG } from './siteConfig';

/**
 * Generates clean, conflict-free Schema.org JSON-LD graph for the active page.
 * Strictly avoids fabricating addresses, phone numbers, ratings, reviews,
 * prices, or unverified event dates.
 */
export function buildPageSchemaGraph(pageId: RoutePageId): Record<string, unknown> {
  const origin = getResolvedOrigin();
  const baseUrl = origin ? `${origin}/` : '/';
  const pageUrl = getCanonicalUrl(pageId);
  const meta = SEO_META[pageId];
  const { contact } = SITE_CONFIG;

  const orgId = `${baseUrl}#organization`;
  const cafeId = `${baseUrl}#cafe`;
  const websiteId = `${baseUrl}#website`;
  const webpageId = `${pageUrl}#webpage`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;

  const sameAs: string[] = [];
  if (contact.googleBusinessUrl && !isPlaceholderValue(contact.googleBusinessUrl)) {
    sameAs.push(contact.googleBusinessUrl);
  }

  const organizationNode: Record<string, unknown> = {
    '@type': 'Organization',
    '@id': orgId,
    name: SITE_CONFIG.brandName,
    legalName: SITE_CONFIG.legalName,
    url: baseUrl,
    description: SEO_META.home.description,
    image: SITE_CONFIG.ogImage,
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  const cafeNode: Record<string, unknown> = {
    '@type': 'CafeOrCoffeeShop',
    '@id': cafeId,
    name: SITE_CONFIG.legalName,
    alternateName: `${SITE_CONFIG.brandName} (√4)`,
    description: SEO_META.home.description,
    url: baseUrl,
    image: SITE_CONFIG.ogImage,
    servesCuisine: ['Specialty Coffee', 'Matcha', 'Bakery & Desserts', 'Breakfast & Sandwiches'],
    hasMenu: getCanonicalUrl('menu'),
    parentOrganization: { '@id': orgId },
  };

  if (contact.isAddressVerified && !isPlaceholderValue(contact.streetAddress)) {
    cafeNode.address = {
      '@type': 'PostalAddress',
      streetAddress: contact.streetAddress,
      addressLocality: contact.city,
      addressRegion: contact.region,
      postalCode: contact.postalCode,
      addressCountry: contact.country,
    };
  }
  if (contact.isPhoneVerified && !isPlaceholderValue(contact.phone)) {
    cafeNode.telephone = contact.phone;
  }
  if (contact.isEmailVerified && !isPlaceholderValue(contact.email)) {
    cafeNode.email = contact.email;
  }
  if (contact.isHoursVerified && !isPlaceholderValue(contact.hoursDisplay)) {
    cafeNode.openingHours = contact.hoursDisplay;
  }

  const websiteNode: Record<string, unknown> = {
    '@type': 'WebSite',
    '@id': websiteId,
    url: baseUrl,
    name: SITE_CONFIG.legalName,
    description: SEO_META.home.description,
    publisher: { '@id': orgId },
    inLanguage: 'en',
  };

  const webPageNode: Record<string, unknown> = {
    '@type': 'WebPage',
    '@id': webpageId,
    url: pageUrl,
    name: meta.title,
    description: meta.description,
    isPartOf: { '@id': websiteId },
    about: { '@id': cafeId },
    inLanguage: 'en',
    ...(pageId !== 'home' ? { breadcrumb: { '@id': breadcrumbId } } : {}),
  };

  const graph: Record<string, unknown>[] = [organizationNode, cafeNode, websiteNode, webPageNode];

  if (pageId !== 'home' && pageId !== 'not-found') {
    const trail = getBreadcrumbTrail(pageId);
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': breadcrumbId,
      itemListElement: trail.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: origin ? (crumb.path === '/' ? `${origin}/` : `${origin}${crumb.path}`) : crumb.path,
      })),
    });
  }

  if (pageId === 'menu') {
    const sectionTabs = MENU_TABS.filter((t) => t.id !== 'all');
    graph.push({
      '@type': 'Menu',
      '@id': `${pageUrl}#menu`,
      name: 'ROOT4 Café Menu',
      description: SEO_META.menu.description,
      url: pageUrl,
      inLanguage: 'en',
      hasMenuSection: sectionTabs.map((tab) => ({
        '@type': 'MenuSection',
        name: tab.label,
        hasMenuItem: MENU_ITEMS.filter((item) => item.category === tab.id).map((item) => ({
          '@type': 'MenuItem',
          name: item.title,
          description: item.fullDesc,
        })),
      })),
    });
  }

  // Note: Event schema (startDate, location, organizer) requires verified calendar
  // dates and a physical venue address. Once real dates/address are provided in
  // siteConfig.ts, add verified Event nodes here so Google Rich Results validate cleanly.

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
