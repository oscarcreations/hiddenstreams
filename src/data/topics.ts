import { TopicCategory } from './episodes';

export interface TopicInfo {
  id: string;
  name: TopicCategory;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const TOPICS: TopicInfo[] = [
  {
    id: 'relationships',
    name: 'Relationships',
    tagline: 'Honesty, healing & human connection',
    description:
      'Unfiltered reflections on emotional maturity, boundaries, love, and what genuine restoration looks like.',
    image: '/images/topic-relationships.jpg',
    imageAlt: 'Two minimalist wooden chairs angled toward each other in warm golden light',
  },
  {
    id: 'faith-spirituality',
    name: 'Faith & Spirituality',
    tagline: 'Scripture, meditation & deeper truth',
    description:
      'Grounded discussions on spiritual formation, reading scripture deeply, theology, and enduring conviction.',
    image: '/images/topic-faith.jpg',
    imageAlt: 'An open vintage cloth-bound book illuminated by quiet morning sunlight',
  },
  {
    id: 'personal-growth',
    name: 'Personal Growth',
    tagline: 'Clarity, character & renewal of mind',
    description:
      'Thought-provoking perspectives on habits, inner transformation, resilience, and purposeful maturity.',
    image: '/images/topic-personal-growth.jpg',
    imageAlt: 'A minimalist stone staircase ascending from shadow toward daylight',
  },
  {
    id: 'purpose-calling',
    name: 'Purpose & Calling',
    tagline: 'Gifts, talents & stewardship',
    description:
      'Exploring how identity, discernment, and responsibility converge in meaningful work and leadership.',
    image: '/images/topic-purpose.jpg',
    imageAlt: 'An antique brass compass beside a linen journal on dark walnut wood',
  },
  {
    id: 'life-society',
    name: 'Life & Society',
    tagline: 'Culture, influence & modern currents',
    description:
      'Examining the subtle trends, social forces, and shared experiences shaping contemporary life.',
    image: '/images/topic-life-society.jpg',
    imageAlt: 'Dusk view overlooking an expressive contemporary West African avenue',
  },
];
