import { MouseEvent, useState } from 'react';
import {
  COFFEE_MOODS,
  CROISSY_QUOTES,
  HERO_BUBBLES,
  IMAGES,
  MILO_NOTES,
  MILO_QUOTES,
  PageId,
  SECRETS,
} from '../data/cafeData';
import { PAGE_PATHS } from '../seo/seoConfig';
import { SITE_CONFIG } from '../seo/siteConfig';
import { CroissyStickerSvg, HeroMiloSvg, MiloStickerSvg } from '../components/Mascots';
import { ScrapbookImage } from '../components/ScrapbookImage';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  foundSpots: string[];
  onFindMilo: (spotName: string) => void;
}

export function HomePage({ onNavigate, foundSpots, onFindMilo }: HomePageProps) {
  const [heroBubbleIdx, setHeroBubbleIdx] = useState(0);
  const [jumpKey, setJumpKey] = useState(0);
  const [selectedMood, setSelectedMood] = useState<(typeof COFFEE_MOODS)[number] | null>(null);
  const [danceKey, setDanceKey] = useState(0);
  const [miloQuoteIdx, setMiloQuoteIdx] = useState<number | null>(null);
  const [croissyQuoteIdx, setCroissyQuoteIdx] = useState<number | null>(null);
  const [secretIdx, setSecretIdx] = useState<number | null>(null);
  const [noteIdx, setNoteIdx] = useState(0);

  const handleHeroMiloJump = () => {
    setJumpKey((k) => k + 1);
    setHeroBubbleIdx((i) => (i + 1) % HERO_BUBBLES.length);
  };

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, page: PageId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(page);
  };

  const scrollToMoods = () => {
    document.getElementById('moods')?.scrollIntoView({ behavior: 'smooth' });
  };

  const isFound = (spot: string) => foundSpots.includes(spot);

  return (
    <div id="top">
      {/* HERO SPREAD */}
      <section className="max-w-6xl mx-auto px-gutter-md lg:px-gutter-xl pt-section pb-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Left: Torn-Paper Collage Card */}
        <div className="lg:col-span-6 relative bg-surface-container-lowest p-gutter-xl rounded-sm shadow-xl border border-outline-variant">
          <div className="washi-pink w-28 h-6 absolute -top-3 left-8 -rotate-3" aria-hidden="true" />
          <div className="washi-green w-24 h-6 absolute -top-3 right-10 rotate-3" aria-hidden="true" />

          <span className="font-hand text-hand-lg text-secondary block mb-gutter-xs">
            “Rooted in Coffee, Made for Moments.”
          </span>

          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
            GOOD COFFEE.
            <br />
            <span className="italic text-secondary underline decoration-wavy decoration-pistachio">
              WEIRD
            </span>{' '}
            LITTLE MOMENTS.
          </h1>

          <p className="font-body text-body-lg text-on-surface-variant mt-gutter-md max-w-prose text-pretty">
            Welcome to ROOT4, your playful specialty coffee and bakery corner. A little coffee, a little chaos, and a whole lot of happiness — pinned together with warm pastries, Polaroids, and Milo &amp; Croissy.
          </p>

          <div className="mt-gutter-lg flex flex-wrap items-center gap-gutter-md">
            <button
              type="button"
              onClick={scrollToMoods}
              className="inline-flex items-center justify-center gap-gutter-sm bg-tangerine text-primary font-label text-label-lg px-gutter-lg py-gutter-md min-h-[44px] rounded-full shadow-md hover:-translate-y-0.5 transition-transform duration-state-change ease-state-change whitespace-nowrap cursor-pointer"
            >
              <span>ENTER THE ROOT4 WORLD</span>
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                arrow_forward
              </span>
            </button>

            <a
              href={PAGE_PATHS.menu}
              onClick={(e) => handleLinkClick(e, 'menu')}
              className="inline-flex items-center justify-center gap-gutter-sm bg-surface-container-lowest text-primary border-2 border-dashed border-primary font-label text-label-lg px-gutter-lg py-gutter-md min-h-[44px] rounded-full hover:bg-pistachio transition-colors duration-state-change whitespace-nowrap"
            >
              <span>EXPLORE THE MENU</span>
            </a>
          </div>
        </div>

        {/* Right: Polaroids + Giant Interactive Milo Cup Sticker */}
        <div className="lg:col-span-6 relative min-h-[420px] flex items-center justify-center">
          {/* Polaroid 1 */}
          <div className="bg-surface-container-lowest p-gutter-md pb-gutter-xl shadow-xl border border-outline-variant w-56 absolute -top-2 left-0 -rotate-6 hover:rotate-0 transition-transform duration-state-change z-30">
            <div className="washi-pink w-20 h-5 absolute -top-2.5 left-1/2 -translate-x-1/2 rotate-2" aria-hidden="true" />
            <ScrapbookImage
              src={IMAGES.friendsMoment}
              alt="Friends clinking glasses of iced specialty coffee on a sunny afternoon at ROOT4 café"
              className="w-full h-40 object-cover"
              loading="eager"
              fetchPriority="high"
            />
            <p className="font-hand text-hand-md text-center mt-gutter-sm text-on-surface">
              sunny iced coffee cheers
            </p>
          </div>

          {/* Polaroid 2 */}
          <div className="bg-surface-container-lowest p-gutter-md pb-gutter-xl shadow-xl border border-outline-variant w-56 absolute bottom-0 right-0 rotate-6 hover:rotate-0 transition-transform duration-state-change z-10">
            <div className="washi-green w-20 h-5 absolute -top-2.5 left-1/2 -translate-x-1/2 -rotate-3" aria-hidden="true" />
            <ScrapbookImage
              src={IMAGES.drinksOverhead}
              alt="Layered iced strawberry matcha and cappuccino latte art photographed from above"
              className="w-full h-40 object-cover"
              loading="eager"
            />
            <p className="font-hand text-hand-md text-center mt-gutter-sm text-on-surface">
              strawberry matcha club
            </p>
          </div>

          {/* Giant Hero Milo Sticker (Clickable) */}
          <button
            type="button"
            onClick={handleHeroMiloJump}
            aria-label="Tap Milo the coffee cup mascot to make him jump"
            className="relative z-20 sticker-shadow cursor-pointer flex flex-col items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <div className="bg-sticky-yellow border border-outline-variant px-gutter-md py-gutter-xs rounded-md shadow-md mb-gutter-xs float-soft">
              <span className="font-hand text-hand-md text-primary">
                {HERO_BUBBLES[heroBubbleIdx]}
              </span>
            </div>
            <div key={jumpKey} className={jumpKey > 0 ? 'animate-jump' : ''}>
              <HeroMiloSvg className="w-56 h-56 overflow-visible" />
            </div>
          </button>

          {/* Hidden Milo #1 */}
          <button
            type="button"
            onClick={() => onFindMilo('Hero Polaroid Corner')}
            title="Hidden Milo!"
            aria-label="Spot hidden Milo sticker number 1"
            className={`absolute bottom-4 left-6 z-30 w-10 h-10 rounded-full border border-primary flex items-center justify-center shadow-md hover:scale-110 transition-transform cursor-pointer ${
              isFound('Hero Polaroid Corner') ? 'bg-pistachio' : 'bg-butter'
            }`}
          >
            <span className="font-label text-label-sm text-primary">
              {isFound('Hero Polaroid Corner') ? '✓' : '√4'}
            </span>
          </button>
        </div>
      </section>

      {/* SECTION A: WHAT'S YOUR COFFEE MOOD? */}
      <section id="moods" className="max-w-6xl mx-auto px-gutter-md lg:px-gutter-xl py-section">
        <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-lg">
          <div>
            <span className="font-hand text-hand-lg text-secondary block">pick a sticky note ↓</span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              WHAT'S YOUR COFFEE MOOD?
            </h2>
          </div>
          <span className="font-body text-body-md text-on-surface-variant">
            Pick a card to reveal your drink match &amp; Milo's reaction.
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {COFFEE_MOODS.map((item) => {
            const active = selectedMood?.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedMood(item)}
                className={`h-full text-left ${item.bg} p-gutter-lg shadow-md border-t-8 ${item.border} cursor-pointer hover:-translate-y-1 transition-transform duration-state-change ease-state-change flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  active ? 'ring-2 ring-primary -translate-y-1' : ''
                }`}
              >
                <div>
                  <span className="font-hand text-hand-md text-on-surface-variant block">
                    {item.label}
                  </span>
                  <h3 className="font-headline text-title-lg text-on-surface mt-gutter-xs">
                    {item.mood}
                  </h3>
                </div>
                <p className="font-body text-body-md text-on-surface mt-gutter-md">
                  → {item.drink}
                </p>
              </button>
            );
          })}
        </div>

        {/* Expanded Mood Reveal */}
        <div className="mt-gutter-lg bg-surface-container-lowest p-gutter-lg rounded-md border border-outline-variant shadow-md flex flex-col md:flex-row items-center justify-between gap-gutter-lg">
          <div className="flex items-center gap-gutter-md">
            <div className="w-14 h-14 rounded-full bg-pistachio flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-primary text-2xl" aria-hidden="true">
                local_cafe
              </span>
            </div>
            <div>
              <h3 className="font-headline text-title-lg text-on-surface">
                {selectedMood ? `${selectedMood.mood} — ${selectedMood.drink}` : 'Pick a mood card above'}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {selectedMood ? selectedMood.desc : "We'll match your vibe to the right ROOT4 cup."}
              </p>
            </div>
          </div>
          <span className="font-hand text-hand-lg text-secondary text-center md:text-right">
            {selectedMood ? `“${selectedMood.milo}”` : '“Waiting for your order!”'}
          </span>
        </div>
      </section>

      {/* SECTION B: MEET THE ROOT4 GANG */}
      <section id="story" className="max-w-6xl mx-auto px-gutter-md lg:px-gutter-xl py-section">
        <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-lg">
          <div>
            <span className="font-hand text-hand-lg text-secondary block">stickers with feelings</span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              MEET THE ROOT4 GANG
            </h2>
          </div>
          <a
            href={PAGE_PATHS.story}
            onClick={(e) => handleLinkClick(e, 'story')}
            className="font-label text-label-sm text-primary underline decoration-dashed underline-offset-4 hover:text-secondary transition-colors"
          >
            Read the ROOT4 origin story →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
          {/* Milo Card */}
          <article className="bg-surface-container-lowest p-gutter-xl rounded-md shadow-lg border border-outline-variant relative flex flex-col sm:flex-row items-center gap-gutter-lg">
            <div className="washi-lavender w-24 h-6 absolute -top-3 left-8 -rotate-2" aria-hidden="true" />
            <div key={danceKey} className={`shrink-0 sticker-shadow ${danceKey > 0 ? 'animate-dance' : ''}`}>
              <MiloStickerSvg className="w-36 h-36" backdrop="#FFF3B0" />
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <h3 className="font-headline text-headline-md text-on-surface">
                Milo — The Coffee Cup
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {miloQuoteIdx !== null
                  ? MILO_QUOTES[miloQuoteIdx]
                  : 'Always caffeinated, slightly dramatic, and ready to dance if you tap below.'}
              </p>
              <div className="flex flex-wrap gap-gutter-sm mt-gutter-xs">
                <button
                  type="button"
                  onClick={() => setDanceKey((k) => k + 1)}
                  className="bg-bubblegum text-primary font-label text-label-sm px-gutter-md py-gutter-xs min-h-[36px] rounded-full hover:-translate-y-0.5 transition-transform cursor-pointer"
                >
                  Dance
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setMiloQuoteIdx((prev) => (prev === null ? 1 : (prev + 1) % MILO_QUOTES.length))
                  }
                  className="bg-pistachio text-primary font-label text-label-sm px-gutter-md py-gutter-xs min-h-[36px] rounded-full hover:-translate-y-0.5 transition-transform cursor-pointer"
                >
                  Say Hi
                </button>
              </div>
            </div>
          </article>

          {/* Croissy Card */}
          <article className="bg-surface-container-lowest p-gutter-xl rounded-md shadow-lg border border-outline-variant relative flex flex-col sm:flex-row items-center gap-gutter-lg">
            <div className="washi-pink w-24 h-6 absolute -top-3 right-8 rotate-2" aria-hidden="true" />
            <CroissyStickerSvg className="w-36 h-36 shrink-0 sticker-shadow animate-wiggle" />
            <div className="flex flex-col gap-gutter-sm">
              <h3 className="font-headline text-headline-md text-on-surface">
                Croissy — The Croissant
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {croissyQuoteIdx !== null
                  ? CROISSY_QUOTES[croissyQuoteIdx]
                  : 'Golden, flaky, and secretly judging anyone who skips dessert.'}
              </p>
              <div className="flex flex-wrap gap-gutter-sm mt-gutter-xs">
                <button
                  type="button"
                  onClick={() =>
                    setCroissyQuoteIdx((prev) =>
                      prev === null ? 1 : (prev + 1) % CROISSY_QUOTES.length
                    )
                  }
                  className="bg-tangerine text-primary font-label text-label-sm px-gutter-md py-gutter-xs min-h-[36px] rounded-full hover:-translate-y-0.5 transition-transform cursor-pointer"
                >
                  Peek &amp; Chat
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* SECTION C: THE GOOD STUFF */}
      <section id="menu" className="max-w-6xl mx-auto px-gutter-md lg:px-gutter-xl py-section">
        <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-lg">
          <div>
            <span className="font-hand text-hand-lg text-secondary block">
              fresh out of the kitchen
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              THE GOOD STUFF
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onFindMilo('Menu Sticker')}
            className={`border border-outline-variant px-gutter-md py-gutter-xs rounded-full font-label text-label-sm text-primary hover:scale-105 transition-transform cursor-pointer ${
              isFound('Menu Sticker') ? 'bg-pistachio' : 'bg-sticky-pink'
            }`}
          >
            {isFound('Menu Sticker') ? '✓ Found Milo #2!' : '★ Spot Hidden Milo #2'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-stretch">
          {/* Large Left Photo */}
          <article className="md:col-span-7 bg-surface-container-lowest p-gutter-md rounded-sm shadow-lg border border-outline-variant flex flex-col justify-between">
            <ScrapbookImage
              src={IMAGES.interiorEclectic}
              alt="Sunlit interior of ROOT4 café with colourful chairs, terrazzo tables, and plants"
              className="w-full h-64 object-cover"
              loading="lazy"
            />
            <div className="pt-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
              <div>
                <h3 className="font-headline text-title-lg text-on-surface">The ROOT4 Corner</h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Colourful chairs, sunlit tables, and playlists worth Shazaming.
                </p>
              </div>
              <a
                href={PAGE_PATHS.gallery}
                onClick={(e) => handleLinkClick(e, 'gallery')}
                className="font-hand text-hand-md bg-sticky-yellow px-gutter-md py-gutter-xs rounded-sm whitespace-nowrap hover:bg-tangerine transition-colors"
              >
                view café gallery →
              </a>
            </div>
          </article>

          {/* Right Stacked Food Polaroid */}
          <article className="md:col-span-5 bg-surface-container-lowest p-gutter-md rounded-sm shadow-lg border border-outline-variant flex flex-col justify-between gap-gutter-sm">
            <ScrapbookImage
              src={IMAGES.pastriesPlate}
              alt="Freshly baked chocolate croissant and blueberry cheesecake on a plate at ROOT4 bakery"
              className="w-full h-56 object-cover"
              loading="lazy"
            />
            <header>
              <h3 className="font-headline text-title-lg text-on-surface">
                Chocolate Croissant &amp; Cheesecake
              </h3>
              <p className="font-hand text-hand-md text-secondary">croissy's personal favourites</p>
            </header>
            <div className="flex flex-wrap items-end justify-between gap-gutter-sm">
              <p className="font-body text-body-md text-on-surface-variant">
                Fresh coffee and desserts baked every morning with dark chocolate batons and wild blueberry compote.
              </p>
              <a
                href={PAGE_PATHS.menu}
                onClick={(e) => handleLinkClick(e, 'menu')}
                className="font-label text-label-sm text-primary underline decoration-dashed underline-offset-4 hover:text-secondary transition-colors"
              >
                Browse full café menu →
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* SECTION D & E: A LITTLE SECRET + A NOTE FROM MILO */}
      <section
        id="playground"
        className="max-w-6xl mx-auto px-gutter-md lg:px-gutter-xl py-section grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch"
      >
        {/* D. A Little Secret */}
        <div className="bg-sticky-lavender p-gutter-xl rounded-md shadow-lg border border-outline-variant flex flex-col justify-between gap-gutter-md">
          <div>
            <span className="font-hand text-hand-md text-on-surface-variant block">
              mystery envelope
            </span>
            <h2 className="font-headline text-headline-md text-on-surface">A LITTLE SECRET</h2>
            <p className="font-body text-body-lg text-on-surface mt-gutter-sm">
              {secretIdx !== null
                ? SECRETS[secretIdx]
                : 'Tap the button below to unseal a random ROOT4 fun fact or hidden café note.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <button
              type="button"
              onClick={() =>
                setSecretIdx((prev) => (prev === null ? 1 : (prev + 1) % SECRETS.length))
              }
              className="bg-primary text-on-primary font-label text-label-lg px-gutter-lg py-gutter-sm min-h-[44px] rounded-full hover:bg-primary-container transition-colors cursor-pointer"
            >
              Open Mystery Box
            </button>
            <button
              type="button"
              onClick={() => onFindMilo('Secret Corner')}
              aria-label="Spot hidden Milo sticker number 3"
              className={`border border-primary px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm text-primary cursor-pointer ${
                isFound('Secret Corner') ? 'bg-pistachio' : 'bg-surface-container-lowest'
              }`}
            >
              {isFound('Secret Corner') ? '✓ #3' : '√4 #3'}
            </button>
          </div>
        </div>

        {/* E. A Note From Milo */}
        <div className="bg-sticky-yellow p-gutter-xl rounded-md shadow-lg border border-outline-variant flex flex-col justify-between gap-gutter-md">
          <div>
            <span className="font-hand text-hand-md text-on-surface-variant block">
              pinned on the counter
            </span>
            <h2 className="font-headline text-headline-md text-on-surface">A NOTE FROM MILO</h2>
            <p className="font-hand text-hand-lg text-primary mt-gutter-md">
              {MILO_NOTES[noteIdx]}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <button
              type="button"
              onClick={() => setNoteIdx((i) => (i + 1) % MILO_NOTES.length)}
              className="bg-surface-container-lowest text-primary border-2 border-dashed border-primary font-label text-label-lg px-gutter-lg py-gutter-sm min-h-[44px] rounded-full hover:bg-pistachio transition-colors cursor-pointer"
            >
              Next Note from Milo →
            </button>
            <a
              href={PAGE_PATHS.playground}
              onClick={(e) => handleLinkClick(e, 'playground')}
              className="font-label text-label-sm text-primary underline decoration-dashed underline-offset-4 hover:text-secondary transition-colors"
            >
              Play in the Playground →
            </a>
          </div>
        </div>
      </section>

      {/* SECTION F: VISIT ROOT4 (Local SEO Ready with Editable Placeholders) */}
      <section className="max-w-6xl mx-auto px-gutter-md lg:px-gutter-xl pb-gutter-xl">
        <div className="bg-surface-container-lowest p-gutter-xl rounded-md shadow-md border border-outline-variant flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <div className="space-y-gutter-xs">
            <h2 className="font-headline text-headline-md text-on-surface">
              Plan Your ROOT4 Café Experience
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {SITE_CONFIG.contact.streetAddress}, {SITE_CONFIG.contact.city} ·{' '}
              {SITE_CONFIG.contact.hoursDisplay}
            </p>
          </div>
          <div className="flex flex-wrap gap-gutter-sm shrink-0">
            <a
              href={PAGE_PATHS.events}
              onClick={(e) => handleLinkClick(e, 'events')}
              className="bg-sticky-pink text-primary font-label text-label-sm px-gutter-md py-gutter-sm min-h-[40px] inline-flex items-center rounded-full hover:opacity-90 transition-opacity"
            >
              Upcoming Café Events
            </a>
            <a
              href={PAGE_PATHS.contact}
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="bg-tangerine text-primary font-label text-label-sm px-gutter-md py-gutter-sm min-h-[40px] inline-flex items-center rounded-full hover:opacity-90 transition-opacity"
            >
              Location &amp; Contact
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
