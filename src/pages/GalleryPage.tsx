import { MouseEvent, useEffect, useState } from 'react';
import { GALLERY_ITEMS, PageId } from '../data/cafeData';
import { PAGE_PATHS } from '../seo/seoConfig';
import { ScrapbookImage } from '../components/ScrapbookImage';

interface GalleryPageProps {
  onNavigate: (page: PageId) => void;
}

export function GalleryPage({ onNavigate }: GalleryPageProps) {
  const [activePhoto, setActivePhoto] = useState<(typeof GALLERY_ITEMS)[number] | null>(null);

  useEffect(() => {
    if (!activePhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePhoto(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePhoto]);

  const handleLink = (e: MouseEvent<HTMLAnchorElement>, page: PageId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <div className="max-w-6xl mx-auto w-full px-gutter-md lg:px-gutter-xl py-section space-y-gutter-xl">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
        <div>
          <span className="font-hand text-hand-lg text-secondary block">
            pinned memories &amp; Polaroids
          </span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface">
            THE SCRAPBOOK GALLERY
          </h1>
        </div>
        <span className="font-body text-body-md text-on-surface-variant">
          Select any Polaroid to zoom in.
        </span>
      </div>

      {/* Masonry-Style Scrapbook Grid */}
      <section aria-labelledby="gallery-grid-heading">
        <h2 id="gallery-grid-heading" className="sr-only">
          ROOT4 Café Photo Collection
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-start">
          {GALLERY_ITEMS.map((item, idx) => (
            <article
              key={item.id}
              role="button"
              tabIndex={0}
              onClick={() => setActivePhoto(item)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActivePhoto(item);
                }
              }}
              aria-label={`Zoom photo: ${item.lightboxCaption}`}
              className={`${item.colSpan} ${item.bgClass} p-gutter-md pb-gutter-xl shadow-xl border border-outline-variant relative cursor-pointer hover:scale-[1.02] transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary`}
            >
              {item.tape === 'pink' && (
                <div
                  className="washi-pink w-24 h-5 absolute -top-2.5 left-8 -rotate-2 z-10"
                  aria-hidden="true"
                />
              )}
              {item.tape === 'green' && (
                <div
                  className="washi-green w-24 h-5 absolute -top-2.5 right-8 rotate-3 z-10"
                  aria-hidden="true"
                />
              )}
              <ScrapbookImage
                src={item.src}
                alt={item.alt}
                className={`w-full ${item.heightClass} object-cover`}
                loading={idx < 2 ? 'eager' : 'lazy'}
              />
              <p className="font-hand text-hand-lg text-center mt-gutter-sm text-on-surface">
                {item.caption}
              </p>
            </article>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm font-label text-label-sm">
        <a
          href={PAGE_PATHS.menu}
          onClick={(e) => handleLink(e, 'menu')}
          className="text-primary underline decoration-dashed underline-offset-4 hover:text-secondary"
        >
          Explore the drinks &amp; pastries in our café menu →
        </a>
        <a
          href={PAGE_PATHS.reservations}
          onClick={(e) => handleLink(e, 'reservations')}
          className="text-primary underline decoration-dashed underline-offset-4 hover:text-secondary"
        >
          Reserve a sunny corner table →
        </a>
      </div>

      {/* Polaroid Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 bg-primary/75 flex items-center justify-center p-gutter-lg"
          onClick={() => setActivePhoto(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.lightboxCaption}
        >
          <div
            className="bg-surface-container-lowest p-gutter-lg rounded-sm shadow-2xl max-w-xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <ScrapbookImage
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="w-full h-80 object-cover"
              loading="eager"
            />
            <div className="mt-gutter-md flex items-center justify-between gap-gutter-md">
              <p className="font-hand text-hand-lg text-on-surface">
                {activePhoto.lightboxCaption}
              </p>
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label="Close photo preview"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-bubblegum text-primary shrink-0 cursor-pointer hover:scale-105 transition-transform"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
