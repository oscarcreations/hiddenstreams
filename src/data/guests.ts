import { ALL_CONVERSATIONS, Episode } from './episodes';

export interface GuestProfile {
  slug: string;
  name: string;
  portrait: string;
  portraitAlt: string;
  conversationLabel: string;
  topics: string[];
  isUpcoming?: boolean;
}

export const GUESTS: GuestProfile[] = [
  {
    slug: 'lp-zoe',
    name: 'L.P. Zoe',
    portrait: '/images/guests/lp-zoe.jpg',
    portraitAlt: 'L.P. Zoe on Hidden Streams',
    conversationLabel: 'Featured on Relationships',
    topics: ['Relationships', 'Emotional Intelligence', 'Self-Awareness'],
  },
  {
    slug: 'commander-el',
    name: 'Commander El',
    portrait: '/images/guests/commander-el.jpg',
    portraitAlt: 'Commander El on Hidden Streams',
    conversationLabel: 'Featured on Purpose & Calling',
    topics: ['Gifts & Talents', 'Purpose & Calling', 'Stewardship'],
  },
  {
    slug: 'paa-kwesi-folson',
    name: 'Paa Kwesi Folson',
    portrait: '/images/guests/paa-kwesi-folson.jpg',
    portraitAlt: 'Paa Kwesi Folson on Hidden Streams',
    conversationLabel: 'Featured on Personal Growth',
    topics: ['Personal Growth', 'Discipline', 'Foundations of Success'],
  },
  {
    slug: 'mr-eras',
    name: 'Mr Eras',
    portrait: '/images/guests/mr-eras.jpg',
    portraitAlt: 'Mr Eras on Hidden Streams',
    conversationLabel: 'Featured across 2 Conversations',
    topics: ['Personal Growth', 'Mindset', 'Life & Society'],
  },
  {
    slug: 'pastor-luminos',
    name: 'Pastor Luminos',
    portrait: '/images/guests/pastor-luminos.jpg',
    portraitAlt: 'Pastor Luminos on Hidden Streams',
    conversationLabel: 'Featured on Faith & Relationships',
    topics: ['Faith & Spirituality', 'Scripture', 'Deep Meditation'],
  },
  {
    slug: 'dominic-amposnah',
    name: 'Dominic Amposnah',
    portrait: '/images/guests/dominic-amposnah.jpg',
    portraitAlt: 'Open scripture artwork for Dominic Amposnah upcoming conversation',
    conversationLabel: 'Upcoming Conversation',
    topics: [
      'Apologetics',
      'Church History',
      'The Biblical Canon',
      'Theology',
      'Deeper Biblical Perspectives',
    ],
    isUpcoming: true,
  },
];

export function getGuestBySlug(slug: string): GuestProfile | undefined {
  return GUESTS.find((guest) => guest.slug === slug);
}

export function getEpisodesForGuest(guestSlug: string): Episode[] {
  return ALL_CONVERSATIONS.filter((ep) => ep.guestSlug === guestSlug);
}
