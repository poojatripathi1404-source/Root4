import { MouseEvent, useState } from 'react';
import { MENU_ITEMS, MENU_TABS, MenuCategory, MenuItem, PageId } from '../data/cafeData';
import { PAGE_PATHS } from '../seo/seoConfig';
import { MiloStickerSvg } from '../components/Mascots';
import { ScrapbookImage } from '../components/ScrapbookImage';

interface MenuPageProps {
  onNavigate: (page: PageId) => void;
}

export function MenuPage({ onNavigate }: MenuPageProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('all');
  const [selectedItem, setSelectedItem] = useState<MenuItem>(MENU_ITEMS[0]);
  const [reactionText, setReactionText] = useState('“Tap any item for tasting notes!”');

  const filteredItems =
    activeCategory === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const handleInspect = (item: MenuItem) => {
    setSelectedItem(item);
    setReactionText(`“${item.reaction}”`);
  };

  const handleLink = (e: MouseEvent<HTMLAnchorElement>, page: PageId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <div className="max-w-6xl mx-auto w-full px-gutter-md lg:px-gutter-xl py-section">
      {/* Magazine Menu Header */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center mb-gutter-xl">
        <div className="lg:col-span-7 bg-surface-container-lowest p-gutter-xl rounded-sm shadow-lg border border-outline-variant relative">
          <div className="washi-pink w-24 h-5 absolute -top-2.5 left-8 -rotate-2" aria-hidden="true" />
          <span className="font-hand text-hand-lg text-secondary block">
            the interactive café magazine
          </span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface mt-gutter-xs">
            EXPLORE THE MENU
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant mt-gutter-sm max-w-prose">
            No boring restaurant lists here. Browse our specialty coffee, matcha, sandwiches, and coffee and desserts below — tap any dish to inspect ingredients and see what Milo &amp; Croissy recommend today.
          </p>
        </div>

        {/* Milo & Croissy Menu Reaction Box */}
        <div className="lg:col-span-5 bg-sticky-yellow p-gutter-lg rounded-md shadow-md border border-outline-variant flex items-center gap-gutter-md">
          <MiloStickerSvg className="w-24 h-24 shrink-0" backdrop="#FFFFFF" />
          <div>
            <span className="font-label text-label-sm uppercase text-secondary block">
              Milo's Pick
            </span>
            <p className="font-hand text-hand-lg text-primary mt-gutter-xs">{reactionText}</p>
          </div>
        </div>
      </section>

      {/* Category Tabs */}
      <div className="mb-gutter-xl">
        <div role="tablist" aria-label="Menu categories" className="flex flex-wrap gap-gutter-sm">
          {MENU_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(tab.id)}
                className={`font-label text-label-lg px-gutter-md py-gutter-sm min-h-[40px] rounded-t-md cursor-pointer transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-bubblegum text-primary border-b-2 border-primary'
                    : `bg-surface-container-lowest text-on-surface-variant border border-outline-variant ${tab.hoverClass}`
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Menu Magazine Grid */}
      <section aria-labelledby="menu-grid-heading">
        <h2 id="menu-grid-heading" className="sr-only">
          ROOT4 Café Menu Items
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl items-stretch">
          {filteredItems.map((item, idx) => {
            const isSelected = selectedItem.id === item.id;
            return (
              <article
                key={item.id}
                onClick={() => handleInspect(item)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleInspect(item);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-pressed={isSelected}
                className={`${item.cardBg} p-gutter-md rounded-sm shadow-lg border cursor-pointer hover:-translate-y-1 transition-transform flex flex-col justify-between gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isSelected ? 'border-primary ring-2 ring-primary/30' : 'border-outline-variant'
                }`}
              >
                {item.image ? (
                  <div className="relative">
                    {item.hasTape && (
                      <div
                        className="washi-green w-16 h-4 absolute -top-2 left-4 -rotate-2 z-10"
                        aria-hidden="true"
                      />
                    )}
                    <ScrapbookImage
                      src={item.image}
                      alt={item.imageAlt ?? `${item.title} served at ROOT4 café`}
                      className="w-full h-44 object-cover"
                      loading={idx < 3 ? 'eager' : 'lazy'}
                    />
                  </div>
                ) : (
                  <div>
                    {item.badge && (
                      <span className="inline-block font-label text-label-sm bg-surface-container-lowest px-gutter-sm py-gutter-xs rounded-full text-primary">
                        {item.badge}
                      </span>
                    )}
                  </div>
                )}

                <div className="flex-1">
                  <div className="flex items-baseline justify-between gap-gutter-sm mt-gutter-xs">
                    <h3 className="font-headline text-title-lg text-on-surface">{item.title}</h3>
                    <span className="font-label text-label-lg text-secondary tabular-nums shrink-0">
                      {item.price}
                    </span>
                  </div>
                  <p className="font-hand text-hand-md text-secondary">{item.ingredients}</p>
                  <p className="font-body text-body-md text-on-surface-variant mt-gutter-xs">
                    {item.blurb}
                  </p>
                </div>

                {!item.image && (
                  <span className="font-label text-label-sm text-primary underline">
                    Tap for tasting notes →
                  </span>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Expanded Tasting Note Drawer */}
      <section className="mt-gutter-xl bg-surface-container-lowest p-gutter-xl rounded-md shadow-xl border-2 border-dashed border-primary flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
        <div>
          <span className="font-hand text-hand-md text-secondary block">selected tasting note</span>
          <h2 className="font-headline text-headline-md text-on-surface">
            {selectedItem.title} — <span className="tabular-nums">{selectedItem.price}</span>
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant mt-gutter-xs">
            {selectedItem.fullDesc}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row md:flex-col items-start md:items-end gap-gutter-sm shrink-0">
          <span className="font-label text-label-sm bg-sticky-yellow px-gutter-md py-gutter-sm rounded-full text-primary">
            Prices are editable placeholders • In-café experience only
          </span>
          <div className="flex flex-wrap gap-gutter-md text-label-sm font-label">
            <a
              href={PAGE_PATHS.reservations}
              onClick={(e) => handleLink(e, 'reservations')}
              className="text-primary underline decoration-dashed underline-offset-4 hover:text-secondary"
            >
              Reserve a table →
            </a>
            <a
              href={PAGE_PATHS.playground}
              onClick={(e) => handleLink(e, 'playground')}
              className="text-primary underline decoration-dashed underline-offset-4 hover:text-secondary"
            >
              Spin the Coffee Wheel →
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
