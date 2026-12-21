import { MouseEvent } from 'react';
import { IMAGES, PageId } from '../data/cafeData';
import { PAGE_PATHS } from '../seo/seoConfig';
import { ScrapbookImage } from '../components/ScrapbookImage';

interface StoryPageProps {
  onNavigate: (page: PageId) => void;
}

const PANELS = [
  {
    id: 'panel-1',
    tag: 'Panel 01 • The Spark',
    title: 'A Napkin Sketch',
    body: 'While dodging beige minimalist cafés, we doodled a wide-eyed coffee cup named Milo and promised to build a café full of colour.',
    quote: 'Milo: “More sprinkles, less serious!”',
    bg: 'bg-sticky-yellow',
  },
  {
    id: 'panel-2',
    tag: 'Panel 02 • The Sidekick',
    title: 'Enter Croissy',
    body: 'Our first batch of chocolate croissants came out so golden and dramatic that Croissy earned a permanent spot on the counter.',
    quote: 'Croissy: “Flaky is a lifestyle.”',
    bg: 'bg-sticky-pink',
  },
  {
    id: 'panel-3',
    tag: 'Panel 03 • Today',
    title: 'Your Little Universe',
    body: 'Now ROOT4 is a daily hangout for artists, dreamers, students, and anyone who needs a Strawberry Matcha and a smile.',
    quote: '“Stay for another chapter.”',
    bg: 'bg-sticky-green',
  },
];

const TIMELINE = [
  {
    year: '2023',
    badgeClass: 'bg-bubblegum',
    text: 'First pop-up espresso cart with 4 hand-painted signs.',
  },
  {
    year: '2024',
    badgeClass: 'bg-pistachio',
    text: 'Strawberry Matcha became a neighbourhood obsession.',
  },
  {
    year: '2025',
    badgeClass: 'bg-tangerine',
    text: 'Opened our flagship ROOT4 corner with weekly art & vinyl nights.',
  },
];

export function StoryPage({ onNavigate }: StoryPageProps) {
  const handleLink = (e: MouseEvent<HTMLAnchorElement>, page: PageId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <div className="max-w-6xl mx-auto w-full px-gutter-md lg:px-gutter-xl py-section space-y-section">
      {/* Storybook Header */}
      <section className="bg-surface-container-lowest p-gutter-xl rounded-sm shadow-lg border border-outline-variant relative">
        <div className="washi-pink w-28 h-5 absolute -top-2.5 left-10 -rotate-2" aria-hidden="true" />
        <span className="font-hand text-hand-lg text-secondary block">
          chapter one • the origin comic
        </span>
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface mt-gutter-xs text-balance">
          HOW DID THIS LITTLE COFFEE WORLD BEGIN?
        </h1>
        <p className="font-body text-body-lg text-on-surface-variant mt-gutter-sm max-w-prose">
          ROOT4 started on a rainy Sunday with two espresso cups, a sketchbook, and one simple math joke: √4 = 2 — because specialty coffee is always better when shared.
        </p>
      </section>

      {/* Comic-Strip Storytelling Panels */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
        {PANELS.map((panel) => (
          <article
            key={panel.id}
            className={`${panel.bg} p-gutter-lg rounded-sm shadow-md border border-outline-variant flex flex-col justify-between gap-gutter-md`}
          >
            <div>
              <span className="inline-block font-label text-label-sm bg-surface-container-lowest px-gutter-sm py-gutter-xs rounded-full text-primary">
                {panel.tag}
              </span>
              <h2 className="font-headline text-headline-md text-on-surface mt-gutter-md">
                {panel.title}
              </h2>
              <p className="font-body text-body-md text-on-surface mt-gutter-xs">{panel.body}</p>
            </div>
            <div className="bg-surface-container-lowest p-gutter-sm rounded-sm border border-outline-variant">
              <span className="font-hand text-hand-md text-secondary">{panel.quote}</span>
            </div>
          </article>
        ))}
      </section>

      {/* Timeline + Café Polaroid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 bg-surface-container-lowest p-gutter-xl rounded-md shadow-lg border border-outline-variant space-y-gutter-md">
          <h2 className="font-headline text-headline-md text-on-surface">Our Scrapbook Timeline</h2>
          <div className="space-y-gutter-md">
            {TIMELINE.map((item) => (
              <div key={item.year} className="flex items-start gap-gutter-md">
                <span
                  className={`${item.badgeClass} text-primary font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full shrink-0 tabular-nums`}
                >
                  {item.year}
                </span>
                <p className="font-body text-body-md text-on-surface">{item.text}</p>
              </div>
            ))}
          </div>
          <div className="pt-gutter-sm flex flex-wrap gap-gutter-md font-label text-label-sm">
            <a
              href={PAGE_PATHS.menu}
              onClick={(e) => handleLink(e, 'menu')}
              className="text-primary underline decoration-dashed underline-offset-4 hover:text-secondary"
            >
              See what we brew today →
            </a>
            <a
              href={PAGE_PATHS.gallery}
              onClick={(e) => handleLink(e, 'gallery')}
              className="text-primary underline decoration-dashed underline-offset-4 hover:text-secondary"
            >
              Browse the Polaroid gallery →
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 bg-surface-container-lowest p-gutter-md pb-gutter-xl rounded-sm shadow-xl border border-outline-variant relative">
          <div className="washi-green w-24 h-5 absolute -top-2.5 right-10 rotate-3" aria-hidden="true" />
          <ScrapbookImage
            src={IMAGES.interiorEclectic}
            alt="Colourful seating corner and sunlit tables inside ROOT4 specialty café"
            className="w-full h-72 object-cover"
            loading="lazy"
          />
          <p className="font-hand text-hand-lg text-center mt-gutter-sm text-on-surface">
            where weird little moments happen daily
          </p>
        </div>
      </section>
    </div>
  );
}
