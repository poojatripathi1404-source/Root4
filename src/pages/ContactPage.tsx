import { FormEvent, MouseEvent, useState } from 'react';
import { PageId } from '../data/cafeData';
import { PAGE_PATHS } from '../seo/seoConfig';
import { isPlaceholderValue, SITE_CONFIG } from '../seo/siteConfig';
import { CroissyMiniSvg } from '../components/Mascots';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: boolean; email?: boolean; message?: boolean }>({});
  const [sent, setSent] = useState(false);

  const { contact } = SITE_CONFIG;

  const handleLink = (e: MouseEvent<HTMLAnchorElement>, page: PageId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(page);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimName = name.trim();
    const trimEmail = email.trim();
    const trimMsg = message.trim();
    const emailOk = trimEmail.includes('@') && trimEmail.includes('.');

    const nextErrors = {
      name: !trimName,
      email: !emailOk,
      message: !trimMsg,
    };
    setErrors(nextErrors);

    if (nextErrors.name || nextErrors.email || nextErrors.message) {
      return;
    }

    setSent(true);
  };

  const handleReset = () => {
    setSent(false);
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
  };

  const inputClass =
    'bg-surface-container-lowest border border-outline-variant rounded-DEFAULT px-gutter-md py-gutter-sm min-h-[44px] text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20';

  return (
    <div className="max-w-6xl mx-auto w-full px-gutter-md lg:px-gutter-xl py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
      {/* Left: Location, Hours & Croissy Message Bubble */}
      <section className="lg:col-span-5 space-y-gutter-lg">
        <div>
          <span className="font-hand text-hand-lg text-secondary block">say hello anytime</span>
          <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
            LET'S HAVE A LITTLE COFFEE MOMENT.
          </h1>
        </div>

        {/* Consistent NAP (Name, Address, Phone) Block using editable placeholders */}
        <address className="not-italic bg-surface-container-lowest p-gutter-lg rounded-md shadow-md border border-outline-variant space-y-gutter-sm">
          <p className="font-body text-body-md text-on-surface">
            <strong>Business:</strong> {SITE_CONFIG.legalName}
          </p>
          <p className="font-body text-body-md text-on-surface">
            <strong>Address:</strong> {contact.streetAddress}, {contact.city}, {contact.region}{' '}
            {contact.postalCode}
          </p>
          <p className="font-body text-body-md text-on-surface">
            <strong>Phone:</strong> {contact.phone}
          </p>
          <p className="font-body text-body-md text-on-surface">
            <strong>Hours:</strong> {contact.hoursDisplay}
          </p>
          <p className="font-body text-body-md text-on-surface">
            <strong>Email:</strong> {contact.email}
          </p>
          <p className="font-body text-body-md text-on-surface">
            <strong>Social:</strong> {contact.instagramHandle} · {contact.tiktokHandle}
          </p>
        </address>

        {/* Croissy Holding a Message Bubble */}
        <div className="bg-sticky-green p-gutter-lg rounded-md shadow-md border border-outline-variant flex items-center gap-gutter-md">
          <CroissyMiniSvg className="w-24 h-20 shrink-0 animate-wiggle" />
          <div className="bg-surface-container-lowest px-gutter-md py-gutter-sm rounded-md border border-primary">
            <span className="font-hand text-hand-md text-primary">
              Croissy says: “Drop by for a warm croissant!”
            </span>
          </div>
        </div>

        {/* Google Maps Integration Placeholder */}
        <div className="bg-sticky-yellow p-gutter-lg rounded-md border-2 border-dashed border-primary text-center space-y-gutter-xs">
          <span className="material-symbols-outlined text-primary text-2xl" aria-hidden="true">
            location_on
          </span>
          <h2 className="font-label text-label-lg text-primary">
            Find ROOT4 on Google Maps
          </h2>
          {contact.mapsEmbedUrl && !isPlaceholderValue(contact.mapsEmbedUrl) ? (
            <iframe
              title="ROOT4 Café location map"
              src={contact.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-48 rounded-sm border border-outline-variant mt-gutter-sm"
            />
          ) : (
            <p className="font-body text-body-md text-on-surface">
              Google Maps integration placeholder · {contact.landmarkNote}
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-gutter-md font-label text-label-sm">
          <a
            href={PAGE_PATHS.reservations}
            onClick={(e) => handleLink(e, 'reservations')}
            className="text-primary underline decoration-dashed underline-offset-4 hover:text-secondary"
          >
            Reserve a table →
          </a>
          <a
            href={PAGE_PATHS.events}
            onClick={(e) => handleLink(e, 'events')}
            className="text-primary underline decoration-dashed underline-offset-4 hover:text-secondary"
          >
            See upcoming events →
          </a>
        </div>
      </section>

      {/* Right: Contact Form */}
      <section className="lg:col-span-7 bg-surface-container-lowest p-gutter-xl rounded-sm shadow-lg border border-outline-variant">
        <h2 className="font-headline text-headline-md text-on-surface mb-gutter-md">
          Send Us a Note
        </h2>

        {!sent ? (
          <form noValidate onSubmit={handleSubmit} className="space-y-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-on-surface">Your Name *</span>
              <input
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Rivera"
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
                placeholder="alex@example.com"
                className={inputClass}
              />
              {errors.email && (
                <span role="alert" className="text-error text-label-sm font-label">
                  Please enter a valid email.
                </span>
              )}
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-on-surface">Message *</span>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your event, workshop idea, or favourite drink..."
                className={inputClass}
              />
              {errors.message && (
                <span role="alert" className="text-error text-label-sm font-label">
                  Please write a short message.
                </span>
              )}
            </label>

            <button
              type="submit"
              className="bg-tangerine text-primary font-label text-label-lg px-gutter-xl py-gutter-md min-h-[44px] rounded-full shadow-md hover:-translate-y-0.5 transition-transform cursor-pointer"
            >
              Send Note to ROOT4
            </button>
          </form>
        ) : (
          <div className="bg-sticky-green p-gutter-lg rounded-md border border-primary space-y-gutter-md">
            <p className="font-body text-body-lg text-primary">
              Got it! Milo &amp; the team will reply soon.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="bg-primary text-on-primary font-label text-label-sm px-gutter-md py-gutter-xs min-h-[40px] rounded-full cursor-pointer hover:bg-primary-container transition-colors"
            >
              Send Another Note
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
