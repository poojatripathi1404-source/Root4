import { MouseEvent, useState } from 'react';
import { PageId, QUIZ_OPTIONS, WHEEL_PROMPTS } from '../data/cafeData';
import { PAGE_PATHS } from '../seo/seoConfig';

interface PlaygroundPageProps {
  pgFound: string[];
  onSpotPgMilo: (id: string) => void;
  onNavigate: (page: PageId) => void;
}

const DRINK_CHOICES = [
  { label: 'Strawberry Matcha', bg: 'bg-sticky-green' },
  { label: 'Spanish Latte', bg: 'bg-sticky-pink' },
  { label: 'Cappuccino', bg: 'bg-sticky-yellow' },
];

const DESSERT_CHOICES = [
  { label: 'Chocolate Croissant', bg: 'bg-sticky-yellow' },
  { label: 'Blueberry Cheesecake', bg: 'bg-sticky-lavender' },
];

const MOOD_CHOICES = [
  { label: 'Main Character', bg: 'bg-bubblegum' },
  { label: 'Cozy & Unhurried', bg: 'bg-pistachio' },
];

const VIBE_CHOICES = [
  { display: 'Sunny Window', value: 'Sunny Window Seat', bg: 'bg-tangerine' },
  { display: 'Vinyl Corner', value: 'Indie Vinyl Corner', bg: 'bg-lavender' },
];

export function PlaygroundPage({ pgFound, onSpotPgMilo, onNavigate }: PlaygroundPageProps) {
  const [board, setBoard] = useState({
    drink: 'Strawberry Matcha',
    dessert: 'Chocolate Croissant',
    mood: 'Main Character',
    vibe: 'Sunny Window Seat',
  });
  const [quizResult, setQuizResult] = useState<(typeof QUIZ_OPTIONS)[number] | null>(null);
  const [wheelAngle, setWheelAngle] = useState(0);
  const [wheelPrompt, setWheelPrompt] = useState('“Tap Spin to let Milo decide!”');

  const isSpotted = (id: string) => pgFound.includes(id);

  const spinWheel = () => {
    const nextAngle = wheelAngle + 360 + Math.floor(Math.random() * 300);
    setWheelAngle(nextAngle);
    const pick = WHEEL_PROMPTS[Math.floor(Math.random() * WHEEL_PROMPTS.length)];
    setWheelPrompt(`“${pick}”`);
  };

  const handleLink = (e: MouseEvent<HTMLAnchorElement>, page: PageId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <div className="max-w-6xl mx-auto w-full px-gutter-md lg:px-gutter-xl py-section space-y-section">
      {/* Playground Intro */}
      <section className="bg-surface-container-lowest p-gutter-xl rounded-sm shadow-lg border border-outline-variant relative flex flex-col md:flex-row items-center justify-between gap-gutter-lg">
        <div className="washi-pink w-24 h-5 absolute -top-2.5 left-10 -rotate-2" aria-hidden="true" />
        <div>
          <span className="font-hand text-hand-lg text-secondary block">
            welcome to the creative corner
          </span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface">
            THE ROOT4 PLAYGROUND
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant mt-gutter-xs max-w-prose">
            Build your dream café mood board, discover your coffee personality, spin the wheel, and hunt for 3 hidden Milo stickers.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onSpotPgMilo('pg-1')}
          aria-label="Spot hidden Milo sticker number 1 in the playground"
          className={`border-2 border-dashed border-primary px-gutter-md py-gutter-sm min-h-[40px] rounded-full font-label text-label-sm text-primary shrink-0 hover:scale-105 transition-transform cursor-pointer whitespace-nowrap ${
            isSpotted('pg-1') ? 'bg-pistachio' : 'bg-butter'
          }`}
        >
          {isSpotted('pg-1') ? '✓ Found Milo #1!' : '★ Hidden Milo #1'}
        </button>
      </section>

      {/* A. BUILD YOUR PERFECT CAFÉ MOMENT */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
        <div className="lg:col-span-7 bg-surface-container-lowest p-gutter-xl rounded-md shadow-lg border border-outline-variant space-y-gutter-lg">
          <div>
            <span className="font-hand text-hand-md text-secondary block">
              interactive mood board
            </span>
            <h2 className="font-headline text-headline-md text-on-surface">
              A. BUILD YOUR PERFECT CAFÉ MOMENT
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div>
              <span className="font-label text-label-sm uppercase text-on-surface-variant block mb-gutter-xs">
                1. Drink
              </span>
              <div className="flex flex-wrap gap-gutter-xs">
                {DRINK_CHOICES.map((c) => (
                  <button
                    key={c.label}
                    type="button"
                    onClick={() => setBoard((b) => ({ ...b, drink: c.label }))}
                    className={`${c.bg} px-gutter-md py-gutter-xs min-h-[36px] rounded-full font-label text-label-sm text-primary cursor-pointer transition-transform hover:-translate-y-0.5 ${
                      board.drink === c.label ? 'ring-2 ring-primary' : ''
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="font-label text-label-sm uppercase text-on-surface-variant block mb-gutter-xs">
                2. Dessert
              </span>
              <div className="flex flex-wrap gap-gutter-xs">
                {DESSERT_CHOICES.map((c) => (
                  <button
                    key={c.label}
                    type="button"
                    onClick={() => setBoard((b) => ({ ...b, dessert: c.label }))}
                    className={`${c.bg} px-gutter-md py-gutter-xs min-h-[36px] rounded-full font-label text-label-sm text-primary cursor-pointer transition-transform hover:-translate-y-0.5 ${
                      board.dessert === c.label ? 'ring-2 ring-primary' : ''
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="font-label text-label-sm uppercase text-on-surface-variant block mb-gutter-xs">
                3. Mood
              </span>
              <div className="flex flex-wrap gap-gutter-xs">
                {MOOD_CHOICES.map((c) => (
                  <button
                    key={c.label}
                    type="button"
                    onClick={() => setBoard((b) => ({ ...b, mood: c.label }))}
                    className={`${c.bg} px-gutter-md py-gutter-xs min-h-[36px] rounded-full font-label text-label-sm text-primary cursor-pointer transition-transform hover:-translate-y-0.5 ${
                      board.mood === c.label ? 'ring-2 ring-primary' : ''
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="font-label text-label-sm uppercase text-on-surface-variant block mb-gutter-xs">
                4. Atmosphere
              </span>
              <div className="flex flex-wrap gap-gutter-xs">
                {VIBE_CHOICES.map((c) => (
                  <button
                    key={c.value}
                    type="button"
                    onClick={() => setBoard((b) => ({ ...b, vibe: c.value }))}
                    className={`${c.bg} px-gutter-md py-gutter-xs min-h-[36px] rounded-full font-label text-label-sm text-primary cursor-pointer transition-transform hover:-translate-y-0.5 ${
                      board.vibe === c.value ? 'ring-2 ring-primary' : ''
                    }`}
                  >
                    {c.display}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Live Personalised Mood Board Output */}
        <div className="lg:col-span-5 bg-sticky-yellow p-gutter-xl rounded-md shadow-lg border border-outline-variant flex flex-col justify-between">
          <div>
            <span className="font-hand text-hand-lg text-secondary block">
              your scrapbook mood board
            </span>
            <ul className="mt-gutter-md space-y-gutter-sm font-body text-body-md text-on-surface">
              <li>
                <strong>Drink:</strong> {board.drink}
              </li>
              <li>
                <strong>Dessert:</strong> {board.dessert}
              </li>
              <li>
                <strong>Mood:</strong> {board.mood}
              </li>
              <li>
                <strong>Atmosphere:</strong> {board.vibe}
              </li>
            </ul>
          </div>
          <div className="mt-gutter-lg pt-gutter-md border-t border-outline-variant flex items-center justify-between gap-gutter-sm">
            <a
              href={PAGE_PATHS.menu}
              onClick={(e) => handleLink(e, 'menu')}
              className="font-label text-label-sm text-primary underline decoration-dashed underline-offset-4 hover:text-secondary"
            >
              Order this combo in-café →
            </a>
            <button
              type="button"
              onClick={() => onSpotPgMilo('pg-2')}
              aria-label="Spot hidden Milo sticker number 2"
              className={`border border-primary px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm text-primary cursor-pointer ${
                isSpotted('pg-2') ? 'bg-pistachio' : 'bg-surface-container-lowest'
              }`}
            >
              {isSpotted('pg-2') ? '✓ #2' : '√4 #2'}
            </button>
          </div>
        </div>
      </section>

      {/* B. COFFEE PERSONALITY QUIZ & C. SPIN THE COFFEE WHEEL */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
        {/* B. Personality Quiz */}
        <div className="lg:col-span-7 bg-surface-container-lowest p-gutter-xl rounded-md shadow-lg border border-outline-variant flex flex-col justify-between gap-gutter-md">
          <div>
            <span className="font-hand text-hand-md text-secondary block">3-tap mini quiz</span>
            <h2 className="font-headline text-headline-md text-on-surface">
              B. WHAT'S YOUR COFFEE PERSONALITY?
            </h2>
            <p className="font-body text-body-lg text-on-surface mt-gutter-md">
              It's 9:15 AM on a Saturday. What are you doing first?
            </p>
          </div>

          {!quizResult ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
              {QUIZ_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setQuizResult(opt)}
                  className={`${opt.bgClass} p-gutter-md min-h-[44px] rounded-sm text-left font-label text-label-lg text-primary hover:-translate-y-0.5 transition-transform cursor-pointer`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          ) : (
            <div className="bg-pistachio p-gutter-lg rounded-md border border-primary flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
              <div>
                <h3 className="font-headline text-title-lg text-primary">
                  {quizResult.resultTitle}
                </h3>
                <p className="font-body text-body-md text-primary mt-gutter-xs">
                  {quizResult.resultDesc}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setQuizResult(null)}
                className="bg-primary text-on-primary font-label text-label-sm px-gutter-md py-gutter-xs min-h-[36px] rounded-full shrink-0 cursor-pointer"
              >
                Retake
              </button>
            </div>
          )}
        </div>

        {/* C. Spin the Coffee Wheel */}
        <div className="lg:col-span-5 bg-sticky-pink p-gutter-xl rounded-md shadow-lg border border-outline-variant flex flex-col items-center justify-between text-center gap-gutter-md">
          <div>
            <span className="font-hand text-hand-md text-on-surface-variant block">
              feeling indecisive?
            </span>
            <h2 className="font-headline text-headline-md text-on-surface">
              C. SPIN THE COFFEE WHEEL
            </h2>
          </div>

          <div className="relative flex items-center justify-center">
            <div
              className="w-44 h-44 rounded-full border-4 border-primary shadow-lg transition-transform duration-700"
              aria-hidden="true"
              style={{
                transform: `rotate(${wheelAngle}deg)`,
                background:
                  'conic-gradient(#FF85A1 0 72deg, #A3D9A5 72deg 144deg, #FF9F43 144deg 216deg, #C7A4FF 216deg 288deg, #FFE66D 288deg 360deg)',
              }}
            />
            <div
              className="w-12 h-12 rounded-full bg-surface-container-lowest border-2 border-primary absolute flex items-center justify-center font-headline text-title-md text-primary"
              aria-hidden="true"
            >
              √4
            </div>
          </div>

          <p className="font-hand text-hand-lg text-primary" aria-live="polite">
            {wheelPrompt}
          </p>

          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={spinWheel}
              className="bg-primary text-on-primary font-label text-label-lg px-gutter-lg py-gutter-sm min-h-[44px] rounded-full shadow-md hover:bg-primary-container transition-colors cursor-pointer"
            >
              Spin the Wheel
            </button>
            <button
              type="button"
              onClick={() => onSpotPgMilo('pg-3')}
              aria-label="Spot hidden Milo sticker number 3"
              className={`border border-primary px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm text-primary cursor-pointer ${
                isSpotted('pg-3') ? 'bg-pistachio' : 'bg-surface-container-lowest'
              }`}
            >
              {isSpotted('pg-3') ? '✓ #3' : '√4 #3'}
            </button>
          </div>

          <a
            href={PAGE_PATHS.events}
            onClick={(e) => handleLink(e, 'events')}
            className="font-label text-label-sm text-primary underline decoration-dashed underline-offset-4 hover:text-secondary"
          >
            Check out upcoming café events →
          </a>
        </div>
      </section>
    </div>
  );
}
