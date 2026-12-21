import { MouseEvent } from 'react';
import { PageId } from '../data/cafeData';
import { PAGE_PATHS } from '../seo/seoConfig';
import { MiloStickerSvg } from '../components/Mascots';

interface NotFoundPageProps {
  onNavigate: (page: PageId) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  const handleLink = (e: MouseEvent<HTMLAnchorElement>, page: PageId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <div className="max-w-4xl mx-auto w-full px-gutter-md lg:px-gutter-xl py-section">
      <section className="bg-surface-container-lowest p-gutter-xl rounded-sm shadow-xl border border-outline-variant relative text-center flex flex-col items-center gap-gutter-md">
        <div className="washi-pink w-28 h-6 absolute -top-3 left-10 -rotate-3" aria-hidden="true" />
        <div className="washi-green w-24 h-6 absolute -top-3 right-10 rotate-3" aria-hidden="true" />

        <MiloStickerSvg className="w-36 h-36 sticker-shadow" backdrop="#FFF3B0" />
        <span className="font-hand text-hand-lg text-secondary">oops! spilled coffee on the map</span>
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
          404 — Page Not Found
        </h1>
        <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
          Milo looked behind the pastry counter and inside the mystery box, but this page doesn’t exist. Pick one of the fresh pages below to get back to the café.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-gutter-md mt-gutter-sm">
          <a
            href={PAGE_PATHS.home}
            onClick={(e) => handleLink(e, 'home')}
            className="inline-flex items-center justify-center gap-gutter-xs bg-tangerine text-primary font-label text-label-lg px-gutter-lg py-gutter-sm min-h-[44px] rounded-full shadow-md hover:-translate-y-0.5 transition-transform"
          >
            Back to ROOT4 Home
          </a>
          <a
            href={PAGE_PATHS.menu}
            onClick={(e) => handleLink(e, 'menu')}
            className="inline-flex items-center justify-center bg-surface-container-lowest text-primary border-2 border-dashed border-primary font-label text-label-lg px-gutter-lg py-gutter-sm min-h-[44px] rounded-full hover:bg-pistachio transition-colors"
          >
            Explore the Café Menu
          </a>
          <a
            href={PAGE_PATHS.playground}
            onClick={(e) => handleLink(e, 'playground')}
            className="inline-flex items-center justify-center bg-sticky-lavender text-primary font-label text-label-lg px-gutter-lg py-gutter-sm min-h-[44px] rounded-full hover:opacity-90 transition-opacity"
          >
            Visit the Playground
          </a>
        </div>
      </section>
    </div>
  );
}
