import { FormEvent, MouseEvent, useState } from 'react';
import { PageId } from '../data/cafeData';
import { PAGE_PATHS } from '../seo/seoConfig';
import { MiloStickerSvg } from '../components/Mascots';

export interface ReservationRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  notes: string;
}

interface ReservationsPageProps {
  onSaveReservation: (rec: ReservationRecord) => void;
  recentReservation: ReservationRecord | null;
  onNavigate: (page: PageId) => void;
}

export function ReservationsPage({
  onSaveReservation,
  recentReservation,
  onNavigate,
}: ReservationsPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('10:30');
  const [guests, setGuests] = useState('2');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{
    name?: boolean;
    email?: boolean;
    phone?: boolean;
    date?: boolean;
  }>({});
  const [confirmed, setConfirmed] = useState<ReservationRecord | null>(null);

  const handleLink = (e: MouseEvent<HTMLAnchorElement>, page: PageId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(page);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimName = name.trim();
    const trimEmail = email.trim();
    const trimPhone = phone.trim();
    const emailOk = trimEmail.includes('@') && trimEmail.includes('.');

    const nextErrors = {
      name: !trimName,
      email: !emailOk,
      phone: !trimPhone,
      date: !date,
    };
    setErrors(nextErrors);

    if (nextErrors.name || nextErrors.email || nextErrors.phone || nextErrors.date) {
      return;
    }

    const record: ReservationRecord = {
      id: `res-${Date.now()}`,
      name: trimName,
      email: trimEmail,
      phone: trimPhone,
      date,
      time,
      guests,
      notes: notes.trim(),
    };
    onSaveReservation(record);
    setConfirmed(record);
  };

  const handleReset = () => {
    setConfirmed(null);
    setName('');
    setEmail('');
    setPhone('');
    setDate('');
    setTime('10:30');
    setGuests('2');
    setNotes('');
    setErrors({});
  };

  const inputClass =
    'bg-surface-container-lowest border border-outline-variant rounded-DEFAULT px-gutter-md py-gutter-sm min-h-[44px] text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20';

  return (
    <div className="max-w-6xl mx-auto w-full px-gutter-md lg:px-gutter-xl py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
      {/* Left: Reservation Form */}
      <section className="lg:col-span-7 bg-surface-container-lowest p-gutter-xl rounded-sm shadow-lg border border-outline-variant relative">
        <div className="washi-pink w-24 h-5 absolute -top-2.5 left-8 -rotate-2" aria-hidden="true" />
        <span className="font-hand text-hand-lg text-secondary block">save your sunny table</span>
        <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface mb-gutter-lg">
          RESERVE A SPOT AT ROOT4
        </h1>

        {!confirmed ? (
          <form noValidate onSubmit={handleSubmit} className="space-y-gutter-md">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">Name *</span>
                <input
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Maya Lin"
                  className={inputClass}
                />
                {errors.name && (
                  <span role="alert" className="text-error text-label-sm font-label">
                    Please enter your name.
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">Email *</span>
                <input
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="maya@example.com"
                  className={inputClass}
                />
                {errors.email && (
                  <span role="alert" className="text-error text-label-sm font-label">
                    Please enter a valid email.
                  </span>
                )}
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">Phone *</span>
                <input
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(555) 234-5678"
                  className={inputClass}
                />
                {errors.phone && (
                  <span role="alert" className="text-error text-label-sm font-label">
                    Enter a phone number.
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">Date *</span>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className={inputClass}
                />
                {errors.date && (
                  <span role="alert" className="text-error text-label-sm font-label">
                    Pick a date.
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">Time *</span>
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className={inputClass}
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">Number of Guests</span>
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className={inputClass}
                >
                  <option value="1">1 Guest (Solo Coffee Date)</option>
                  <option value="2">2 Guests (√4 Table)</option>
                  <option value="4">4 Guests (Squad Corner)</option>
                  <option value="6">6 Guests (Big Celebration)</option>
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">Special Requests</span>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Window seat, birthday pastry, oat milk..."
                  className={inputClass}
                />
              </label>
            </div>

            <button
              type="submit"
              className="bg-tangerine text-primary font-label text-label-lg px-gutter-xl py-gutter-md min-h-[44px] rounded-full shadow-md hover:-translate-y-0.5 transition-transform cursor-pointer"
            >
              Confirm My Table
            </button>
          </form>
        ) : (
          <div className="bg-sticky-green p-gutter-xl rounded-md border border-primary space-y-gutter-md text-center">
            <span className="material-symbols-outlined text-primary text-4xl" aria-hidden="true">
              celebration
            </span>
            <h2 className="font-headline text-headline-md text-primary">Table Reserved!</h2>
            <p className="font-body text-body-lg text-primary">
              See you on <span className="tabular-nums">{confirmed.date}</span> at{' '}
              <span className="tabular-nums">{confirmed.time}</span>, {confirmed.name}! We reserved
              a spot for <span className="tabular-nums">{confirmed.guests}</span> guest(s).
            </p>
            {confirmed.notes && (
              <p className="font-hand text-hand-md text-primary">Note: “{confirmed.notes}”</p>
            )}
            <button
              type="button"
              onClick={handleReset}
              className="bg-primary text-on-primary font-label text-label-sm px-gutter-lg py-gutter-sm min-h-[40px] rounded-full cursor-pointer hover:bg-primary-container transition-colors"
            >
              Make Another Booking
            </button>
          </div>
        )}
      </section>

      {/* Right: Animated Milo Welcome Card */}
      <aside className="lg:col-span-5 space-y-gutter-lg">
        <div className="bg-sticky-yellow p-gutter-xl rounded-md shadow-lg border border-outline-variant flex flex-col items-center text-center gap-gutter-md">
          <MiloStickerSvg className="w-40 h-40 sticker-shadow" backdrop="#FFFFFF" />
          <h2 className="font-headline text-headline-md text-on-surface">Milo's Table Note</h2>
          <p className="font-hand text-hand-lg text-secondary">
            “We'll keep the croissants warm &amp; the window seat sunny!”
          </p>
          <a
            href={PAGE_PATHS.menu}
            onClick={(e) => handleLink(e, 'menu')}
            className="font-label text-label-sm text-primary underline decoration-dashed underline-offset-4 hover:text-secondary"
          >
            Preview the café menu before your visit →
          </a>
        </div>

        {recentReservation && !confirmed && (
          <div className="bg-surface-container-lowest p-gutter-lg rounded-md shadow-md border border-outline-variant">
            <span className="font-label text-label-sm text-secondary block mb-gutter-xs">
              Your Last Saved Booking
            </span>
            <p className="font-body text-body-md text-on-surface">
              <strong>{recentReservation.name}</strong> ·{' '}
              <span className="tabular-nums">{recentReservation.date}</span> at{' '}
              <span className="tabular-nums">{recentReservation.time}</span> ·{' '}
              <span className="tabular-nums">{recentReservation.guests}</span> guest(s)
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
