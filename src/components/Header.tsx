import { MouseEvent, useState } from 'react';
import { PageId } from '../data/cafeData';
import { PAGE_PATHS, RoutePageId } from '../seo/seoConfig';

interface HeaderProps {
  activePage: RoutePageId;
  onNavigate: (page: PageId) => void;
  homeMiloCount: number;
  pgMiloCount: number;
}

const NAV_ITEMS: { id: PageId; label: string; activeBg: string; hoverBg: string }[] = [
  { id: 'home', label: 'Home', activeBg: 'bg-bubblegum', hoverBg: 'hover:bg-bubblegum' },
  { id: 'menu', label: 'Menu', activeBg: 'bg-pistachio', hoverBg: 'hover:bg-pistachio' },
  { id: 'story', label: 'Our Story', activeBg: 'bg-tangerine', hoverBg: 'hover:bg-tangerine' },
  { id: 'playground', label: 'Playground', activeBg: 'bg-lavender', hoverBg: 'hover:bg-lavender' },
  { id: 'gallery', label: 'Gallery', activeBg: 'bg-bubblegum', hoverBg: 'hover:bg-bubblegum' },
  { id: 'events', label: 'Events', activeBg: 'bg-pistachio', hoverBg: 'hover:bg-pistachio' },
  { id: 'contact', label: 'Contact', activeBg: 'bg-tangerine', hoverBg: 'hover:bg-tangerine' },
];

export function Header({ activePage, onNavigate, homeMiloCount, pgMiloCount }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, page: PageId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(page);
    setMobileOpen(false);
  };

  const showMiloBadge = activePage === 'home' || activePage === 'playground';
  const showMenuBadge = activePage === 'menu';
  const miloCount = activePage === 'playground' ? pgMiloCount : homeMiloCount;

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant">
      <div className="max-w-6xl mx-auto px-gutter-md lg:px-gutter-xl py-gutter-md flex items-center justify-between gap-gutter-sm">
        {/* Custom √4 + Cutout ROOT4 Logo */}
        <a
          href={PAGE_PATHS.home}
          onClick={(e) => handleLinkClick(e, 'home')}
          className="flex items-center gap-gutter-xs sm:gap-gutter-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
          aria-label="ROOT4 Café — Home"
        >
          <div className="w-10 h-10 lg:w-11 lg:h-11 rounded-full border-2 border-dashed border-primary bg-pistachio flex items-center justify-center -rotate-6 shadow-sm">
            <span className="font-headline text-title-lg text-primary" aria-hidden="true">√4</span>
          </div>
          <div className="flex items-center gap-gutter-xs" aria-hidden="true">
            <span className="bg-bubblegum text-primary font-headline text-title-lg px-gutter-xs rounded-sm -rotate-2 shadow-sm">
              R
            </span>
            <span className="bg-tangerine text-primary font-headline text-title-lg px-gutter-xs rounded-sm rotate-2 shadow-sm">
              O
            </span>
            <span className="bg-lavender text-primary font-headline text-title-lg px-gutter-xs rounded-sm -rotate-1 shadow-sm">
              O
            </span>
            <span className="bg-pistachio text-primary font-headline text-title-lg px-gutter-xs rounded-sm rotate-3 shadow-sm">
              T
            </span>
            <span className="bg-primary text-on-primary font-headline text-title-lg px-gutter-sm rounded-sm -rotate-2 shadow-sm">
              4
            </span>
          </div>
        </a>

        {/* Journal-Tab Navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-gutter-xs">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={PAGE_PATHS[item.id]}
                onClick={(e) => handleLinkClick(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`font-label text-label-sm px-gutter-md py-gutter-sm rounded-t-md whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isActive
                    ? `${item.activeBg} text-primary border-b-2 border-primary`
                    : `bg-surface-container-lowest text-on-surface border border-outline-variant ${item.hoverBg}`
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          {showMiloBadge && (
            <div className="hidden sm:flex bg-sticky-yellow border border-outline-variant rounded-full px-gutter-md py-gutter-xs items-center gap-gutter-xs">
              <span className="material-symbols-outlined text-primary text-base" aria-hidden="true">
                search
              </span>
              <span className="font-label text-label-sm text-primary tabular-nums whitespace-nowrap">
                Milo: {miloCount}/3
              </span>
            </div>
          )}

          {showMenuBadge && (
            <div className="hidden sm:flex bg-sticky-yellow border border-outline-variant rounded-full px-gutter-md py-gutter-xs items-center gap-gutter-xs">
              <span className="material-symbols-outlined text-primary text-base" aria-hidden="true">
                menu_book
              </span>
              <span className="font-label text-label-sm text-primary whitespace-nowrap">
                Issue #04 Menu
              </span>
            </div>
          )}

          <a
            href={PAGE_PATHS.reservations}
            onClick={(e) => handleLinkClick(e, 'reservations')}
            aria-current={activePage === 'reservations' ? 'page' : undefined}
            className={`inline-flex items-center justify-center gap-gutter-xs font-label text-label-lg px-gutter-md lg:px-gutter-lg py-gutter-sm min-h-[40px] rounded-full shadow-md whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              activePage === 'reservations'
                ? 'bg-tangerine text-primary'
                : 'bg-primary text-on-primary hover:bg-primary-container'
            }`}
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              edit_calendar
            </span>
            <span>Reserve</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container-lowest border border-outline-variant text-primary cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-outline-variant bg-surface px-gutter-md py-gutter-md grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={PAGE_PATHS[item.id]}
                onClick={(e) => handleLinkClick(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`font-label text-label-sm px-gutter-md py-gutter-sm min-h-[44px] inline-flex items-center justify-center rounded-md text-center whitespace-nowrap transition-colors ${
                  isActive
                    ? `${item.activeBg} text-primary border border-primary`
                    : 'bg-surface-container-lowest text-on-surface border border-outline-variant'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          {showMiloBadge && (
            <div className="sm:hidden col-span-2 bg-sticky-yellow border border-outline-variant rounded-md px-gutter-md py-gutter-xs flex items-center justify-center gap-gutter-xs">
              <span className="material-symbols-outlined text-primary text-base" aria-hidden="true">
                search
              </span>
              <span className="font-label text-label-sm text-primary tabular-nums">
                Milo found: {miloCount}/3
              </span>
            </div>
          )}
        </nav>
      )}
    </header>
  );
}
