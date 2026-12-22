/**
 * Central editable site & Local SEO configuration for ROOT4.
 * Replace placeholder values below with verified business details before launch.
 * Empty/placeholder values are intentionally omitted from structured data so
 * search engines never receive fabricated addresses, phone numbers, or ratings.
 */
export const SITE_CONFIG = {
  brandName: 'ROOT4',
  legalName: 'ROOT4 Café',
  tagline: 'Rooted in Coffee, Made for Moments.',
  /** Live production domain (no trailing slash). */
  siteUrl: 'https://root4-git-main-pooja-8a75.vercel.app',
  locale: 'en_US',
  /** Social share preview image (1200x630 ideal; currently using ROOT4 hero café photo). */
  ogImage:
    'https://lh3.googleusercontent.com/aida/ALJJyrD8hjNzxAVgBwSlZOCXHQoUCBA31VyD6J2EBFpIFBaa8Dwnz7WDHs2da_Om9EZYtP-iT_wtp_cps8uguiklPMTdQi9-RU1IKr_IEPv3gOdJw9VtJiwcYbK7fGngPYs--_Tz2GhpHqPlN_pHo9iTkLtSzyg5VCmkdHBpFQArHpzrYjXocrhzEW_m5HmPwk5PwqswWEo3OBMMEeV1nhCXfRzKDdwHpd-9ogdeH6bgSnSmKBSy10GFMBXgkMnthFvRAjw',
  ogImageAlt: 'ROOT4 sunlit specialty café interior with colourful chairs and warm lighting',

  /** Editable Local Business / NAP Placeholders (set real details to activate LocalBusiness fields) */
  contact: {
    streetAddress: '[Your Street Address]',
    city: '[City]',
    region: '[State / Region]',
    postalCode: '[Postal Code]',
    country: '[Country]',
    phone: '[Your Phone Number]',
    email: '[hello@yourdomain.com]',
    hoursDisplay: '[Opening Hours — e.g., Daily 8:00 AM – 8:00 PM]',
    landmarkNote: '[Add nearby landmark or transit stop for local visitors]',
    mapsEmbedUrl: '',
    googleBusinessUrl: '',
    instagramHandle: '[Your Instagram @handle]',
    tiktokHandle: '[Your TikTok @handle]',
    isAddressVerified: false,
    isPhoneVerified: false,
    isEmailVerified: false,
    isHoursVerified: false,
  },
} as const;

export function getResolvedOrigin(): string {
  const configured: string = SITE_CONFIG.siteUrl;
  if (configured) {
    return configured.replace(/\/+$/, '');
  }
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  return '';
}

export function isPlaceholderValue(value: string): boolean {
  return !value || value.trim().startsWith('[') || value.trim() === '';
}
