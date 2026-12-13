import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  EPISODES,
  TopicCategory,
  UPCOMING_CONVERSATIONS,
} from '../data/episodes';
import { DECORATIVES } from '../data/decoratives';
import { EpisodeCard } from '../components/EpisodeCard';
import { SafeImage } from '../components/SafeImage';

const CATEGORIES: Array<'All' | TopicCategory> = [
  'All',
  'Relationships',
  'Faith & Spirituality',
  'Personal Growth',
  'Purpose & Calling',
  'Life & Society',
];

export const EpisodesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category');

  const isValidCategory = (value: string | null): value is TopicCategory =>
    Boolean(value && CATEGORIES.includes(value as TopicCategory));

  const [selectedCategory, setSelectedCategory] = useState<'All' | TopicCategory>(
    isValidCategory(initialCategory) ? initialCategory : 'All'
  );
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (isValidCategory(paramCat)) {
      setSelectedCategory(paramCat);
    } else if (!paramCat) {
      setSelectedCategory('All');
    }
  }, [searchParams]);

  const handleCategoryChange = (category: 'All' | TopicCategory) => {
    setSelectedCategory(category);
    if (category === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category }, { replace: true });
    }
  };

  const featuredEpisode = EPISODES[0];

  const filteredEpisodes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return EPISODES.filter((ep) => {
      const matchesCategory =
        selectedCategory === 'All' || ep.category === selectedCategory;
      const matchesSearch =
        !query ||
        ep.title.toLowerCase().includes(query) ||
        ep.guestName.toLowerCase().includes(query) ||
        ep.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const filteredUpcoming = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return UPCOMING_CONVERSATIONS.filter((ep) => {
      const matchesCategory =
        selectedCategory === 'All' || ep.category === selectedCategory;
      const matchesSearch =
        !query ||
        ep.title.toLowerCase().includes(query) ||
        ep.guestName.toLowerCase().includes(query) ||
        ep.themes.some((theme) => theme.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <>
      <section className="texture-bg-2 pt-120 pb-60">
        <div className="container">
          <span className="d-inline-flex align-items-center gap-2 fs-sm fw-semibold tcp-1 mb-3 text-uppercase">
            <i className="ti ti-rocket" aria-hidden="true" />
            Episodes Archive
          </span>
          <h1 className="display-three fw-bold mb-4">
            Every conversation has a story.
          </h1>
          <p className="fs-lg tcn-30" style={{ maxWidth: '58ch' }}>
            Search by episode title or guest name and filter by topic to explore Hidden
            Streams conversations.
          </p>
        </div>
      </section>

      {/* Featured Episode Banner */}
      <section className="texture-bg-1 pt-60 pb-60">
        <div className="container">
          <div className="unique-episode-card d-flex flex-column flex-lg-row rounded-4 bcp-1-2 overflow-hidden">
            <div
              className="card-banner p-4 d-flex align-items-center"
              style={{ maxWidth: '460px', width: '100%' }}
            >
              <SafeImage
                src={featuredEpisode.thumbnail}
                alt={featuredEpisode.thumbnailAlt}
                fallbackLabel={featuredEpisode.category}
                className="w-100 rounded-4"
                style={{ aspectRatio: '16 / 10', objectFit: 'cover' }}
              />
            </div>

            <div className="card-content p-xxl-10 p-6 flex-grow-1">
              <div className="card-top d-between gap-4 mb-4 flex-wrap">
                <span className="tag-btn alt-color">Featured Episode</span>
                <img
                  src={DECORATIVES.TRACK_DARK}
                  alt=""
                  className="d-none d-sm-block"
                  style={{ height: '30px', width: 'auto' }}
                />
              </div>

              <Link to={`/episodes/${featuredEpisode.slug}`} className="tcn-700 d-block mb-3">
                <h2 className="fs-three fw-semibold">{featuredEpisode.title}</h2>
              </Link>

              <div className="d-flex flex-wrap gap-4 mb-4 fs-base tcn-700">
                <span>
                  Guest:{' '}
                  <Link
                    to={`/guests/${featuredEpisode.guestSlug}`}
                    className="fw-semibold tcn-900 text-decoration-underline"
                  >
                    {featuredEpisode.guestName}
                  </Link>
                </span>
                {featuredEpisode.duration && <span>• {featuredEpisode.duration}</span>}
                {featuredEpisode.views && <span>• {featuredEpisode.views}</span>}
              </div>

              <p className="fs-base tcn-700 mb-6">{featuredEpisode.summary}</p>

              <div className="d-flex flex-wrap gap-3">
                <Link
                  to={`/episodes/${featuredEpisode.slug}`}
                  className="bttn-1 bttn-fill fill-alt"
                >
                  <span className="fw-semibold">View Episode</span>
                  <span className="icon icon-right">
                    <i className="ti ti-arrow-right" aria-hidden="true" />
                  </span>
                </Link>
                <a
                  href={featuredEpisode.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bttn-1 bttn-outline-2"
                >
                  <span className="fw-semibold">Watch on YouTube</span>
                  <span className="icon icon-right">
                    <i className="ti ti-arrow-up-right" aria-hidden="true" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search, Filter & Grid */}
      <section className="texture-bg-2 pt-60 pb-120">
        <div className="container">
          <div className="bgc-2 p-6 rounded-4 mb-10" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="row g-4 align-items-center justify-content-between mb-5">
              <div className="col-lg-6">
                <label htmlFor="episode-search" className="sr-only">
                  Search episodes by title or guest name
                </label>
                <div className="position-relative">
                  <input
                    id="episode-search"
                    type="search"
                    className="hs-input"
                    placeholder="Search by episode title or guest name..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{ paddingLeft: '46px' }}
                  />
                  <i
                    className="ti ti-search tcp-1 position-absolute top-50 start-0 translate-middle-y ms-4 fs-five"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="col-lg-auto">
                <span className="fs-base tcn-30">
                  Showing <strong className="tcp-1">{filteredEpisodes.length}</strong>{' '}
                  published {filteredEpisodes.length === 1 ? 'episode' : 'episodes'}
                </span>
              </div>
            </div>

            <div className="d-flex flex-wrap gap-3" role="group" aria-label="Filter by topic">
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleCategoryChange(category)}
                    className={isActive ? 'bttn-1' : 'tag-btn'}
                    style={
                      isActive
                        ? { padding: '10px 22px' }
                        : { border: '1px solid rgba(255,255,255,0.1)' }
                    }
                  >
                    <span className="fw-medium">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {filteredEpisodes.length > 0 ? (
            <div className="row g-6">
              {filteredEpisodes.map((episode) => (
                <div key={episode.id} className="col-lg-4 col-md-6">
                  <EpisodeCard episode={episode} />
                </div>
              ))}
            </div>
          ) : (
            <div className="bgc-2 p-10 rounded-4 text-center">
              <h3 className="fs-three fw-semibold mb-3">
                No matching conversations found
              </h3>
              <p className="fs-base tcn-40 mb-6">
                Try another search term or reset the category filter to view all Hidden
                Streams episodes.
              </p>
              <button
                type="button"
                className="bttn-1"
                onClick={() => {
                  setSearchQuery('');
                  handleCategoryChange('All');
                }}
              >
                <span className="fw-semibold">Reset Filters</span>
              </button>
            </div>
          )}

          {filteredUpcoming.length > 0 && (
            <div className="mt-15 pt-10 bt-2">
              <span className="d-inline-flex align-items-center gap-2 fs-sm fw-semibold tcp-1 mb-3 text-uppercase">
                <i className="ti ti-sparkles" aria-hidden="true" />
                In Preparation
              </span>
              <h2 className="fs-two fw-bold mb-6">Upcoming Conversations</h2>
              <div className="row g-6">
                {filteredUpcoming.map((upcoming) => (
                  <div key={upcoming.id} className="col-lg-6">
                    <EpisodeCard episode={upcoming} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
