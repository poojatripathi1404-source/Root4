import { MouseEvent } from 'react';
import { EVENTS_DATA, PageId } from '../data/cafeData';
import { PAGE_PATHS } from '../seo/seoConfig';

interface EventsPageProps {
  rsvpedIds: string[];
  onToggleRsvp: (eventId: string) => void;
  onNavigate: (page: PageId) => void;
}

export function EventsPage({ rsvpedIds, onToggleRsvp, onNavigate }: EventsPageProps) {
  const handleLink = (e: MouseEvent<HTMLAnchorElement>, page: PageId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <div className="max-w-6xl mx-auto w-full px-gutter-md lg:px-gutter-xl py-section space-y-gutter-xl">
      <div>
        <span className="font-hand text-hand-lg text-secondary block">
          pinned on the community board
        </span>
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface">
          OFFERS &amp; EVENTS
        </h1>
        <p className="font-body text-body-lg text-on-surface-variant mt-gutter-xs max-w-prose">
          Seasonal specials, coffee tasting workshops, and cosy live acoustic evenings happening at ROOT4.
        </p>
      </div>

      {/* Creative Posters Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl items-stretch">
        {EVENTS_DATA.map((ev) => {
          const isSaved = rsvpedIds.includes(ev.id);
          return (
            <article
              key={ev.id}
              className={`${ev.bgClass} p-gutter-xl rounded-sm shadow-lg border border-outline-variant flex flex-col justify-between gap-gutter-md hover:-translate-y-1 transition-transform`}
            >
              <header>
                <span className="inline-block font-label text-label-sm bg-surface-container-lowest px-gutter-sm py-gutter-xs rounded-full text-primary">
                  {ev.tag}
                </span>
                <h2 className="font-headline text-headline-md text-on-surface mt-gutter-md">
                  {ev.title}
                </h2>
                <p className="font-hand text-hand-md text-on-surface-variant">{ev.meta}</p>
              </header>
              <p className="font-body text-body-md text-on-surface">{ev.desc}</p>
              <footer>
                <button
                  type="button"
                  onClick={() => onToggleRsvp(ev.id)}
                  aria-pressed={isSaved}
                  className={`font-label text-label-sm px-gutter-lg py-gutter-sm min-h-[40px] rounded-full cursor-pointer transition-colors ${
                    isSaved
                      ? 'bg-pistachio text-primary border border-primary'
                      : 'bg-primary text-on-primary hover:bg-primary-container'
                  }`}
                >
                  {isSaved ? '✓ Spot Saved!' : ev.defaultCta}
                </button>
              </footer>
            </article>
          );
        })}
      </section>

      <div className="flex flex-wrap items-center justify-between gap-gutter-md font-label text-label-sm">
        <a
          href={PAGE_PATHS.reservations}
          onClick={(e) => handleLink(e, 'reservations')}
          className="text-primary underline decoration-dashed underline-offset-4 hover:text-secondary"
        >
          Book a table for upcoming café events →
        </a>
        <a
          href={PAGE_PATHS.contact}
          onClick={(e) => handleLink(e, 'contact')}
          className="text-primary underline decoration-dashed underline-offset-4 hover:text-secondary"
        >
          Pitch a workshop or open-mic night →
        </a>
      </div>
    </div>
  );
}
