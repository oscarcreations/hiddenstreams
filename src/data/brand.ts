export interface SocialLink {
  id: 'youtube' | 'spotify' | 'instagram' | 'tiktok';
  label: string;
  url: string;
  handle?: string;
}

export const BRAND = {
  name: 'HIDDEN STREAMS',
  tagline: 'Conversations that transform.',
  supportingStatement: 'Real talks uncover deep truths and healing begins to flow.',
  description:
    'Hidden Streams is a Ghanaian podcast and digital conversations platform that explores meaningful subjects through honest, thought-provoking discussions across relationships, faith, personal growth, purpose, calling, emotional intelligence, leadership and human experiences.',
  mission:
    'To create meaningful conversations that challenge perspectives, uncover deeper truths and inspire transformation.',
  vision:
    'To build a trusted contemporary African media voice where depth replaces noise and honest dialogue sparks lasting healing and clarity.',
  location: 'Ghana',
  email: 'streams.hidden@gmail.com',
  channelStats: {
    youtubeHandle: '@Hidden_Streams',
    subscribers: '1.02K',
    publishedVideos: '123',
    channelCta: 'SUBSCRIBE if you want more conversations that inspire transformation.',
    closingStatement: "Let's Transform The World Together.",
  },
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'youtube',
    label: 'YouTube',
    url: 'https://www.youtube.com/@Hidden_Streams',
    handle: '@Hidden_Streams',
  },
  {
    id: 'spotify',
    label: 'Spotify',
    url: 'https://open.spotify.com/s/3H3yYxy',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/hidden.streams?igsi=MXg2MDZ5cHNuMXlhdQ==&utm_source=qr',
    handle: '@hidden.streams',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    url: 'https://www.tiktok.com/@hiddenstreams?_r=1&_t=ZS-99Azyay8Tbh',
    handle: '@hiddenstreams',
  },
];

/**
 * Centralized donation configuration.
 * Set `paymentUrl` to a verified payment provider link when ready.
 * When `paymentUrl` is null or empty, the Donate page directs supporters
 * to streams.hidden@gmail.com without displaying placeholder payment details.
 */
export const DONATION_CONFIG: {
  paymentUrl: string | null;
  providerLabel: string;
  enquiriesEmail: string;
} = {
  paymentUrl: null,
  providerLabel: 'Official Support Portal',
  enquiriesEmail: BRAND.email,
};

/**
 * Hero background media configuration.
 * Drop a real MP4/WebM clip in `public/videos/` and set `videoUrl` (e.g. '/videos/hero-loop.mp4')
 * to render a looping background video behind the hero. When null, the cinematic ambient
 * motion + live waveform backdrop renders smoothly over the poster image.
 */
export const HERO_MEDIA_CONFIG: {
  videoUrl: string | null;
  posterUrl: string;
} = {
  videoUrl: null,
  posterUrl: '/images/hidden-streams-studio-backdrop.jpg',
};
