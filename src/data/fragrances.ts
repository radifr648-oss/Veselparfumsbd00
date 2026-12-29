export type VoyageId = 'day' | 'bright' | 'night';

export interface Fragrance {
  id: string;
  voyageId: VoyageId;
  index: string;
  voyageLabel: string;
  name: string;
  profile: string;
  description: string;
  occasions: string[];
  occasionLine: string;
  horizonActive: {
    morning: boolean;
    day: boolean;
    evening: boolean;
  };
  moodNote: string;
  palette: {
    bgTop: string;
    bgBottom: string;
    glow: string;
    liquidTop: string;
    liquidBottom: string;
    cap: string;
    accentText: string;
    waveBack: string;
    waveFront: string;
  };
}

export const WHATSAPP_URL = 'https://wa.me/message/LLPXHCYTQUKFH1';
export const INSTAGRAM_URL = 'https://www.instagram.com/veselparfumsbd/';
export const INSTAGRAM_HANDLE = '@veselparfumsbd';
export const FACEBOOK_URL = 'https://www.facebook.com/share/1LGhKwCcQW/';

export const FRAGRANCES: Fragrance[] = [
  {
    id: 'azure-blue-sea',
    voyageId: 'day',
    index: '01',
    voyageLabel: 'The Day Voyage',
    name: 'Azure Blue Sea',
    profile: 'Fresh · Citrusy',
    description:
      'A fresh, citrusy fragrance for bright beginnings and confident everyday wear. Made for mornings, the office, university and corporate settings.',
    occasions: ['Mornings', 'Office', 'University', 'Corporate Settings'],
    occasionLine: 'Morning · Office · University',
    horizonActive: {
      morning: true,
      day: true,
      evening: false,
    },
    moodNote: 'Crisp, assured, and tailored for bright starts.',
    palette: {
      bgTop: '#0d2238',
      bgBottom: '#0a1222',
      glow: 'rgba(67, 152, 206, 0.28)',
      liquidTop: '#6ec4e8',
      liquidBottom: '#1c5c8a',
      cap: '#c8d6e5',
      accentText: '#8fd0f0',
      waveBack: 'rgba(38, 108, 158, 0.42)',
      waveFront: 'rgba(20, 62, 98, 0.72)',
    },
  },
  {
    id: 'marielle',
    voyageId: 'bright',
    index: '02',
    voyageLabel: 'The Bright Voyage',
    name: 'Marielle',
    profile: 'Fresh · Citrusy-Fruity · Feminine',
    description:
      'A fresh, citrusy-fruity fragrance with a lively, feminine character. A lovely choice for daytime plans and moments when you want to feel fresh and radiant.',
    occasions: ['Daytime Plans', 'Casual Outings', 'Radiant Everyday Wear'],
    occasionLine: 'Fresh · Fruity · Feminine',
    horizonActive: {
      morning: true,
      day: true,
      evening: false,
    },
    moodNote: 'Lively, sunlit, and effortlessly radiant.',
    palette: {
      bgTop: '#331c2b',
      bgBottom: '#12101f',
      glow: 'rgba(224, 122, 134, 0.28)',
      liquidTop: '#f3b3a6',
      liquidBottom: '#b8536e',
      cap: '#ebd0b8',
      accentText: '#f0b6b3',
      waveBack: 'rgba(184, 83, 110, 0.34)',
      waveFront: 'rgba(104, 42, 68, 0.65)',
    },
  },
  {
    id: 'ember-tide',
    voyageId: 'night',
    index: '03',
    voyageLabel: 'The Night Voyage',
    name: 'Ember Tide',
    profile: 'Evening · Deeper Presence',
    description:
      'A fragrance for nights that deserve a little more presence. Made for parties, evening outings, date nights and special occasions.',
    occasions: ['Parties', 'Evening Outings', 'Date Nights', 'Special Occasions'],
    occasionLine: 'Evening · Dates · Occasions',
    horizonActive: {
      morning: false,
      day: false,
      evening: true,
    },
    moodNote: 'Warm, magnetic, and crafted for unforgettable nights.',
    palette: {
      bgTop: '#341e17',
      bgBottom: '#0d0f1b',
      glow: 'rgba(222, 126, 56, 0.3)',
      liquidTop: '#f2b16e',
      liquidBottom: '#8c3b1b',
      cap: '#d9a46c',
      accentText: '#e8b77a',
      waveBack: 'rgba(186, 92, 38, 0.36)',
      waveFront: 'rgba(98, 42, 22, 0.7)',
    },
  },
];

export const VOYAGE_FILTERS: { id: 'all' | VoyageId; label: string }[] = [
  { id: 'all', label: 'All Voyages' },
  { id: 'day', label: 'Day' },
  { id: 'bright', label: 'Bright' },
  { id: 'night', label: 'Night' },
];

export interface SocialLink {
  id: 'whatsapp' | 'instagram' | 'facebook';
  title: string;
  subtitle: string;
  actionLabel: string;
  href: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'whatsapp',
    title: 'WhatsApp Community',
    subtitle: 'Join for drops, restocks & orders',
    actionLabel: 'Open WhatsApp',
    href: WHATSAPP_URL,
  },
  {
    id: 'instagram',
    title: 'Instagram',
    subtitle: `${INSTAGRAM_HANDLE} · Explore our scents`,
    actionLabel: 'Visit Profile',
    href: INSTAGRAM_URL,
  },
  {
    id: 'facebook',
    title: 'Facebook Page',
    subtitle: 'Follow updates & message us directly',
    actionLabel: 'Visit Page',
    href: FACEBOOK_URL,
  },
];
