export type TopicCategory =
  | 'Relationships'
  | 'Faith & Spirituality'
  | 'Personal Growth'
  | 'Purpose & Calling'
  | 'Life & Society';

export interface Episode {
  id: string;
  slug: string;
  title: string;
  guestName: string;
  guestSlug: string;
  category: TopicCategory;
  duration?: string;
  views?: string;
  thumbnail: string;
  thumbnailAlt: string;
  summary: string;
  themes: string[];
  youtubeUrl: string;
  featured?: boolean;
  isUpcoming?: boolean;
}

export const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@Hidden_Streams';

export const EPISODES: Episode[] = [
  {
    id: 'ep-01',
    slug: 'relationships-and-self-awareness',
    title:
      "I Spent 17 Years in Relationships Before 24. Here's What I Discovered About Relationships",
    guestName: 'L.P. Zoe',
    guestSlug: 'lp-zoe',
    category: 'Relationships',
    duration: '1:03:36',
    views: '4.5K views',
    thumbnail: '/images/episodes/ep-relationships.jpg',
    thumbnailAlt:
      "L.P. Zoe speaking on Hidden Streams — I Discovered This About Relationships",
    summary:
      'An unfiltered conversation with L.P. Zoe unpacking seventeen years of relational lessons before twenty-four—examining emotional maturity, attachment patterns, self-awareness, and what honest healing requires.',
    themes: ['Relationships', 'Emotional Intelligence', 'Self-Awareness', 'Healing'],
    youtubeUrl: 'https://www.youtube.com/watch?v=uks_ahyqPAY',
    featured: true,
  },
  {
    id: 'ep-02',
    slug: 'gifts-talents-and-calling',
    title: 'What You Need to Understand About Gifts, Talents And Calling',
    guestName: 'Commander El',
    guestSlug: 'commander-el',
    category: 'Purpose & Calling',
    duration: '1:17:03',
    views: '1.8K views',
    thumbnail: '/images/episodes/ep-gifts-calling.jpg',
    thumbnailAlt:
      'Commander El on Hidden Streams — What To Do With Your Gifts',
    summary:
      'Commander El joins Hidden Streams to distinguish raw natural ability from stewarded purpose—exploring how gifts are discerned, refined through responsibility, and aligned with true calling.',
    themes: ['Purpose & Calling', 'Gifts & Talents', 'Stewardship', 'Leadership'],
    youtubeUrl: 'https://www.youtube.com/watch?v=I5FrFT9GF3g',
    featured: true,
  },
  {
    id: 'ep-03',
    slug: 'what-it-really-takes-to-succeed-in-life',
    title: 'What It Really Takes to Succeed in Life',
    guestName: 'Paa Kwesi Folson',
    guestSlug: 'paa-kwesi-folson',
    category: 'Personal Growth',
    duration: '1:06:47',
    views: '1K views',
    thumbnail: '/images/episodes/ep-succeed-life.jpg',
    thumbnailAlt:
      'Paa Kwesi Folson on Hidden Streams — You Need These For Success',
    summary:
      'A grounded dialogue with Paa Kwesi Folson looking past surface-level hustle slogans to examine the character, discipline, perspective, and long-term consistency behind meaningful success.',
    themes: ['Personal Growth', 'Discipline', 'Character', 'Life Foundations'],
    youtubeUrl: 'https://www.youtube.com/watch?v=3HUSt40_HX0',
    featured: true,
  },
  {
    id: 'ep-04',
    slug: 'the-mind-exposed-personal-growth',
    title:
      'The Mind Exposed — Truth They Never Told You About Personal Growth and Development',
    guestName: 'Mr Eras',
    guestSlug: 'mr-eras',
    category: 'Personal Growth',
    duration: '57:11',
    views: '313 views',
    thumbnail: '/images/episodes/ep-mind-exposed.jpg',
    thumbnailAlt:
      'Hidden Streams conversation — Truth About The Mind',
    summary:
      'Mr Eras challenges conventional self-improvement narratives, exploring how mindset conditioning works beneath the surface and why authentic personal growth demands deep internal honesty.',
    themes: ['Mindset', 'Personal Growth', 'Self-Examination', 'Truth'],
    youtubeUrl: 'https://www.youtube.com/watch?v=K4nIjDGHchE',
  },
  {
    id: 'ep-05',
    slug: 'how-trends-are-controlling-your-mind',
    title: "How Trends Are Controlling Your Mind And You Don't See It",
    guestName: 'Mr Eras',
    guestSlug: 'mr-eras',
    category: 'Life & Society',
    duration: '51:29',
    views: '513 views',
    thumbnail: '/images/episodes/ep-trends-mind.jpg',
    thumbnailAlt:
      'Mr Eras on Hidden Streams — How To Avoid Distractions',
    summary:
      'In a sharp cultural conversation, Mr Eras examines how social currents, digital algorithms, and unspoken cultural scripts subtly shape our desires, convictions, and daily choices.',
    themes: ['Life & Society', 'Cultural Awareness', 'Media Literacy', 'Independent Thinking'],
    youtubeUrl: 'https://www.youtube.com/watch?v=pXFWGVNTc6w',
  },
  {
    id: 'ep-06',
    slug: 'why-you-struggle-to-read-the-bible',
    title: 'Why You Struggle to Read The Bible || The Secret to Deep Meditation',
    guestName: 'Pastor Luminos',
    guestSlug: 'pastor-luminos',
    category: 'Faith & Spirituality',
    duration: '1:02:51',
    views: '164 views',
    thumbnail: '/images/episodes/ep-bible-meditation.jpg',
    thumbnailAlt:
      'Pastor Luminos on Hidden Streams — How to Meditate',
    summary:
      'Pastor Luminos addresses why modern believers often feel disconnected during scripture reading and shares practical, spiritual rhythms for unhurried meditation and deeper understanding.',
    themes: ['Faith & Spirituality', 'Scripture', 'Meditation', 'Spiritual Depth'],
    youtubeUrl: 'https://www.youtube.com/watch?v=LLfibBuCswg',
    featured: true,
  },
  {
    id: 'ep-07',
    slug: 'relationship-compatibility-genotype-zodiac-marriage',
    title:
      'Relationship Compatibility || Genotype, Zodiac, Marriage and Dating Truth Exposed',
    guestName: 'Pastor Luminos',
    guestSlug: 'pastor-luminos',
    category: 'Relationships',
    duration: '1:16:05',
    views: '292 views',
    thumbnail: '/images/episodes/ep-compatibility.jpg',
    thumbnailAlt:
      'Pastor Luminos on Hidden Streams — Beyond Zodiac & Genotype',
    summary:
      'Pastor Luminos returns to examine relationship compatibility beyond surface labels like zodiac signs and popular myths—bringing clarity to dating, genotype awareness, and covenant readiness.',
    themes: ['Relationships', 'Marriage', 'Dating Truth', 'Discernment'],
    youtubeUrl: 'https://www.youtube.com/watch?v=J0r6ajoXr4Q',
  },
  {
    id: 'ep-08',
    slug: 'finance-wealth-kingdom-way',
    title: 'Finance, Wealth and How To Make Money The Kingdom Way',
    guestName: 'Hidden Streams',
    guestSlug: 'commander-el',
    category: 'Purpose & Calling',
    duration: '1:38:37',
    views: '315 views',
    thumbnail: '/images/episodes/ep-kingdom-money.jpg',
    thumbnailAlt:
      'Hidden Streams conversation — The Kingdom Way To Make Money',
    summary:
      'An honest conversation on stewardship, value creation, wealth building, and aligning financial ambition with integrity and Kingdom principles.',
    themes: ['Stewardship', 'Purpose & Calling', 'Finance', 'Integrity'],
    youtubeUrl: 'https://www.youtube.com/watch?v=ePNiLV2BQJ8',
  },
];

export const UPCOMING_CONVERSATIONS: Episode[] = [
  {
    id: 'upcoming-01',
    slug: 'upcoming-apologetics-and-the-biblical-canon',
    title: 'Apologetics, Church History, Theology & The Biblical Canon',
    guestName: 'Dominic Amposnah',
    guestSlug: 'dominic-amposnah',
    category: 'Faith & Spirituality',
    thumbnail: '/images/topic-faith.jpg',
    thumbnailAlt:
      'An open vintage cloth-bound book illuminated by quiet morning sunlight representing apologetics and biblical theology',
    summary:
      'An upcoming Hidden Streams conversation featuring Dominic Amposnah exploring apologetics, church history, the formation of the biblical canon, theology, and deeper biblical perspectives.',
    themes: [
      'Apologetics',
      'Church History',
      'The Biblical Canon',
      'Theology',
      'Deeper Biblical Perspectives',
    ],
    youtubeUrl: YOUTUBE_CHANNEL_URL,
    isUpcoming: true,
  },
];

export const ALL_CONVERSATIONS: Episode[] = [...EPISODES, ...UPCOMING_CONVERSATIONS];

export function getEpisodeBySlug(slug: string): Episode | undefined {
  return ALL_CONVERSATIONS.find((ep) => ep.slug === slug);
}

export function getRelatedEpisodes(episode: Episode, limit = 3): Episode[] {
  const sameCategory = EPISODES.filter(
    (ep) => ep.slug !== episode.slug && ep.category === episode.category
  );
  const others = EPISODES.filter(
    (ep) => ep.slug !== episode.slug && ep.category !== episode.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}
