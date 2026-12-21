import { useEffect } from 'react';
import { getCanonicalUrl, RoutePageId, SEO_META } from '../seo/seoConfig';
import { buildPageSchemaGraph } from '../seo/schema';
import { SITE_CONFIG } from '../seo/siteConfig';

interface SeoHeadProps {
  pageId: RoutePageId;
}

function setMetaTag(selector: string, attrs: Record<string, string>, content: string) {
  let el = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function setJsonLd(schemaObject: Record<string, unknown>) {
  const id = 'root4-jsonld';
  let script = document.getElementById(id) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schemaObject);
}

export function SeoHead({ pageId }: SeoHeadProps) {
  useEffect(() => {
    const meta = SEO_META[pageId];
    const canonicalUrl = getCanonicalUrl(pageId);

    document.title = meta.title;

    setMetaTag('meta[name="description"]', { name: 'description' }, meta.description);
    setMetaTag('meta[name="robots"]', { name: 'robots' }, meta.robots);

    setCanonical(canonicalUrl);

    // Open Graph
    setMetaTag('meta[property="og:type"]', { property: 'og:type' }, meta.ogType ?? 'website');
    setMetaTag('meta[property="og:site_name"]', { property: 'og:site_name' }, SITE_CONFIG.legalName);
    setMetaTag('meta[property="og:title"]', { property: 'og:title' }, meta.title);
    setMetaTag('meta[property="og:description"]', { property: 'og:description' }, meta.description);
    setMetaTag('meta[property="og:url"]', { property: 'og:url' }, canonicalUrl);
    setMetaTag('meta[property="og:image"]', { property: 'og:image' }, SITE_CONFIG.ogImage);
    setMetaTag('meta[property="og:image:alt"]', { property: 'og:image:alt' }, SITE_CONFIG.ogImageAlt);
    setMetaTag('meta[property="og:locale"]', { property: 'og:locale' }, SITE_CONFIG.locale);

    // Twitter / X Cards
    setMetaTag('meta[name="twitter:card"]', { name: 'twitter:card' }, 'summary_large_image');
    setMetaTag('meta[name="twitter:title"]', { name: 'twitter:title' }, meta.title);
    setMetaTag('meta[name="twitter:description"]', { name: 'twitter:description' }, meta.description);
    setMetaTag('meta[name="twitter:image"]', { name: 'twitter:image' }, SITE_CONFIG.ogImage);
    setMetaTag('meta[name="twitter:image:alt"]', { name: 'twitter:image:alt' }, SITE_CONFIG.ogImageAlt);

    // Dynamic JSON-LD Schema.org graph
    setJsonLd(buildPageSchemaGraph(pageId));
  }, [pageId]);

  return null;
}
