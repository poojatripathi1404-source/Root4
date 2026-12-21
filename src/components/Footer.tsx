import { MouseEvent } from 'react';
import { PageId } from '../data/cafeData';
import { PAGE_PATHS } from '../seo/seoConfig';
import { SITE_CONFIG } from '../seo/siteConfig';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

const FOOTER_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Café Menu' },
  { id: 'story', label: 'Our Story' },
  { id: 'playground', label: 'Playground' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'events', label: 'Events' },
  { id: 'reservations', label: 'Reservations' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({ onNavigate }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, page: PageId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <footer className="bg-primary text-on-primary mt-section">
      <div className="max-w-6xl mx-auto px-gutter-md lg:px-gutter-xl py-gutter-xl flex flex-col md:flex-row items-center justify-between gap-gutter-lg">
        <div className="text-center md:text-left">
          <a
            href={PAGE_PATHS.home}
            onClick={(e) => handleLinkClick(e, 'home')}
            className="font-headline text-headline-md inline-block hover:text-butter transition-colors"
          >
            {SITE_CONFIG.brandName} (√4)
          </a>
          <p className="font-hand text-hand-md text-butter">{SITE_CONFIG.tagline}</p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-x-gutter-md gap-y-gutter-sm text-label-sm font-label"
        >
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.id}
              href={PAGE_PATHS[link.id]}
              onClick={(e) => handleLinkClick(e, link.id)}
              className="hover:text-butter transition-colors underline-offset-4 hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top coffee cup"
          className="bg-tangerine text-primary px-gutter-md py-gutter-sm min-h-[40px] rounded-full font-label text-label-sm inline-flex items-center gap-gutter-xs hover:-translate-y-1 transition-transform cursor-pointer whitespace-nowrap shrink-0"
        >
          <span className="material-symbols-outlined text-lg" aria-hidden="true">
            coffee
          </span>
          <span>Top</span>
        </button>
      </div>
    </footer>
  );
}
