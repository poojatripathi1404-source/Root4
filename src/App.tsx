import { useEffect, useState } from 'react';
import { PageId } from './data/cafeData';
import { PAGE_PATHS, PATH_TO_PAGE, RoutePageId } from './seo/seoConfig';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SeoHead } from './components/SeoHead';
import { Breadcrumbs } from './components/Breadcrumbs';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { StoryPage } from './pages/StoryPage';
import { PlaygroundPage } from './pages/PlaygroundPage';
import { GalleryPage } from './pages/GalleryPage';
import { EventsPage } from './pages/EventsPage';
import { ReservationRecord, ReservationsPage } from './pages/ReservationsPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '').toLowerCase() || '/';
}

function getInitialRoute(): RoutePageId {
  // Support legacy hash links (#menu, #story, etc.) by resolving cleanly
  const rawHash = window.location.hash.replace(/^#/, '').toLowerCase();
  if (rawHash) {
    const hashMap: Record<string, PageId> = {
      home: 'home',
      menu: 'menu',
      story: 'story',
      'our-story': 'story',
      playground: 'playground',
      gallery: 'gallery',
      events: 'events',
      reservations: 'reservations',
      contact: 'contact',
    };
    if (hashMap[rawHash]) {
      const target = hashMap[rawHash];
      window.history.replaceState(null, '', PAGE_PATHS[target]);
      return target;
    }
  }

  const normalized = normalizePath(window.location.pathname);
  return PATH_TO_PAGE[normalized] ?? 'not-found';
}

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<RoutePageId>(getInitialRoute);
  const [homeFoundSpots, setHomeFoundSpots] = useState<string[]>(() =>
    readStorage<string[]>('root4_home_milo', [])
  );
  const [pgFoundSpots, setPgFoundSpots] = useState<string[]>(() =>
    readStorage<string[]>('root4_pg_milo', [])
  );
  const [rsvpedIds, setRsvpedIds] = useState<string[]>(() =>
    readStorage<string[]>('root4_rsvps', [])
  );
  const [recentReservation, setRecentReservation] = useState<ReservationRecord | null>(() =>
    readStorage<ReservationRecord | null>('root4_last_reservation', null)
  );

  useEffect(() => {
    const handlePopState = () => {
      const normalized = normalizePath(window.location.pathname);
      setActivePage(PATH_TO_PAGE[normalized] ?? 'not-found');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem('root4_home_milo', JSON.stringify(homeFoundSpots));
    } catch {
      // ignore storage errors
    }
  }, [homeFoundSpots]);

  useEffect(() => {
    try {
      window.localStorage.setItem('root4_pg_milo', JSON.stringify(pgFoundSpots));
    } catch {
      // ignore storage errors
    }
  }, [pgFoundSpots]);

  useEffect(() => {
    try {
      window.localStorage.setItem('root4_rsvps', JSON.stringify(rsvpedIds));
    } catch {
      // ignore storage errors
    }
  }, [rsvpedIds]);

  const navigate = (page: PageId) => {
    const targetPath = PAGE_PATHS[page];
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFindHomeMilo = (spot: string) => {
    setHomeFoundSpots((prev) => (prev.includes(spot) ? prev : [...prev, spot]));
  };

  const handleSpotPgMilo = (id: string) => {
    setPgFoundSpots((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleToggleRsvp = (eventId: string) => {
    setRsvpedIds((prev) =>
      prev.includes(eventId) ? prev.filter((id) => id !== eventId) : [...prev, eventId]
    );
  };

  const handleSaveReservation = (rec: ReservationRecord) => {
    setRecentReservation(rec);
    try {
      window.localStorage.setItem('root4_last_reservation', JSON.stringify(rec));
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div className="min-h-screen bg-surface paper-dots text-on-surface font-body flex flex-col">
      <SeoHead pageId={activePage} />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-primary focus:text-on-primary focus:px-4 focus:py-2 focus:rounded-full focus:font-label focus:text-label-sm"
      >
        Skip to main content
      </a>

      <Header
        activePage={activePage}
        onNavigate={navigate}
        homeMiloCount={homeFoundSpots.length}
        pgMiloCount={pgFoundSpots.length}
      />

      <main id="main-content" className="flex-1">
        <Breadcrumbs pageId={activePage} onNavigate={navigate} />

        {activePage === 'home' && (
          <HomePage
            onNavigate={navigate}
            foundSpots={homeFoundSpots}
            onFindMilo={handleFindHomeMilo}
          />
        )}
        {activePage === 'menu' && <MenuPage onNavigate={navigate} />}
        {activePage === 'story' && <StoryPage onNavigate={navigate} />}
        {activePage === 'playground' && (
          <PlaygroundPage
            pgFound={pgFoundSpots}
            onSpotPgMilo={handleSpotPgMilo}
            onNavigate={navigate}
          />
        )}
        {activePage === 'gallery' && <GalleryPage onNavigate={navigate} />}
        {activePage === 'events' && (
          <EventsPage
            rsvpedIds={rsvpedIds}
            onToggleRsvp={handleToggleRsvp}
            onNavigate={navigate}
          />
        )}
        {activePage === 'reservations' && (
          <ReservationsPage
            onSaveReservation={handleSaveReservation}
            recentReservation={recentReservation}
            onNavigate={navigate}
          />
        )}
        {activePage === 'contact' && <ContactPage onNavigate={navigate} />}
        {activePage === 'not-found' && <NotFoundPage onNavigate={navigate} />}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
