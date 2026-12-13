import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { SOCIAL_LINKS } from '../data/brand';
import { getEpisodeBySlug, getRelatedEpisodes } from '../data/episodes';
import { EpisodeCard } from '../components/EpisodeCard';
import { SafeImage } from '../components/SafeImage';
import { NotFoundPage } from './NotFoundPage';

export const EpisodeDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [copied, setCopied] = useState(false);

  const episode = slug ? getEpisodeBySlug(slug) : undefined;
  if (!episode) {
    return <NotFoundPage />;
  }

  const relatedEpisodes = getRelatedEpisodes(episode, 3);
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';

  const handleCopyLink = async () => {
    if (!currentUrl || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <section className="texture-bg-2 pt-120 pb-120">
        <div className="container">
          <Link
            to="/episodes"
            className="d-inline-flex align-items-center gap-2 fs-base tcn-30 mb-8 link-text"
          >
            <i className="ti ti-arrow-left tcp-1" aria-hidden="true" />
            <span>Back to All Episodes</span>
          </Link>

          <div className="row g-8 align-items-start">
            <div className="col-lg-6">
              <div
                className="bgc-2 p-4 rounded-4 position-relative"
                style={{ border: '1px solid rgba(255, 179, 64, 0.25)' }}
              >
                <div className="position-relative overflow-hidden rounded-4">
                  <SafeImage
                    src={episode.thumbnail}
                    alt={episode.thumbnailAlt}
                    fallbackLabel={episode.category}
                    className="w-100"
                    style={{ aspectRatio: '16 / 9', objectFit: 'cover' }}
                  />
                  {!episode.isUpcoming && (
                    <a
                      href={episode.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Watch ${episode.title} on YouTube`}
                      className="position-absolute top-0 start-0 w-100 h-100 d-center flex-column gap-3"
                      style={{ background: 'rgba(20, 21, 24, 0.35)' }}
                    >
                      <span
                        className="d-center rounded-circle"
                        style={{
                          width: '68px',
                          height: '68px',
                          background: 'rgb(var(--primary-1))',
                          color: 'rgb(var(--n900))',
                        }}
                      >
                        <i className="ti ti-player-play fs-three" aria-hidden="true" />
                      </span>
                      <span className="tag-btn">Watch on @Hidden_Streams</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="d-flex flex-wrap gap-3 mb-4">
                <Link
                  to={`/episodes?category=${encodeURIComponent(episode.category)}`}
                  className="tag-btn"
                >
                  {episode.category}
                </Link>
                {episode.isUpcoming && (
                  <span
                    className="tag-btn"
                    style={{
                      background: 'rgb(var(--primary-1))',
                      color: 'rgb(var(--n900))',
                    }}
                  >
                    Upcoming Conversation
                  </span>
                )}
              </div>

              <h1 className="fs-one fw-bold mb-5">{episode.title}</h1>

              <div className="d-flex flex-wrap gap-5 pb-5 mb-5 bt-2 pt-4">
                <Link
                  to={`/guests/${episode.guestSlug}`}
                  className="d-flex align-items-center gap-2 fs-base fw-medium"
                >
                  <i className="ti ti-microphone tcp-1" aria-hidden="true" />
                  <span>
                    Guest: <span className="tcp-1">{episode.guestName}</span>
                  </span>
                </Link>
                {episode.duration && (
                  <span className="d-flex align-items-center gap-2 fs-base tcn-30">
                    <i className="ti ti-clock tcp-1" aria-hidden="true" />
                    <span>{episode.duration}</span>
                  </span>
                )}
                {episode.views && (
                  <span className="d-flex align-items-center gap-2 fs-base tcn-30">
                    <i className="ti ti-eye tcp-1" aria-hidden="true" />
                    <span>{episode.views}</span>
                  </span>
                )}
              </div>

              <p className="fs-lg tcn-20 mb-6">{episode.summary}</p>

              <div className="d-flex flex-wrap gap-2 mb-8">
                {episode.themes.map((theme) => (
                  <span
                    key={theme}
                    className="px-4 py-2 rounded-pill fs-xs bgc-3 tcn-10"
                  >
                    {theme}
                  </span>
                ))}
              </div>

              <div className="d-flex flex-wrap gap-4 mb-8">
                <a
                  href={episode.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bttn-1"
                >
                  <span className="fw-semibold">
                    {episode.isUpcoming
                      ? 'Follow @Hidden_Streams'
                      : 'Watch on YouTube'}
                  </span>
                  <span className="icon icon-right">
                    <i className="ti ti-arrow-up-right" aria-hidden="true" />
                  </span>
                </a>

                <Link
                  to={`/guests/${episode.guestSlug}`}
                  className="bttn-1 bttn-outline"
                >
                  <span className="fw-semibold">Guest Profile</span>
                  <span className="icon icon-right">
                    <i className="ti ti-arrow-right" aria-hidden="true" />
                  </span>
                </Link>
              </div>

              <div className="pt-5 bt-2 d-flex flex-wrap align-items-center justify-content-between gap-4">
                <div className="d-flex flex-wrap align-items-center gap-3">
                  <span className="fs-sm tcn-40">Share:</span>
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="tag-btn fs-xs"
                    style={{ padding: '8px 16px' }}
                  >
                    {copied ? 'Link Copied' : 'Copy Link'}
                  </button>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(
                      `${episode.title} — Hidden Streams ${currentUrl}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tag-btn fs-xs"
                    style={{ padding: '8px 16px' }}
                  >
                    WhatsApp
                  </a>
                </div>

                <div className="d-flex gap-3">
                  {SOCIAL_LINKS.map((s) => (
                    <a
                      key={s.id}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="fs-sm tcp-1"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="texture-bg-1 pt-120 pb-120">
        <div className="container">
          <div className="d-between flex-wrap gap-4 mb-10">
            <div>
              <span className="fs-sm fw-semibold tcp-1 text-uppercase d-block mb-2">
                Continue Listening
              </span>
              <h2 className="display-four fw-bold">Related Conversations.</h2>
            </div>
            <Link to="/episodes" className="bttn-1 bttn-outline">
              <span className="fw-semibold">All Episodes</span>
              <span className="icon icon-right">
                <i className="ti ti-arrow-right" aria-hidden="true" />
              </span>
            </Link>
          </div>

          <div className="row g-6">
            {relatedEpisodes.map((rel) => (
              <div key={rel.id} className="col-lg-4 col-md-6">
                <EpisodeCard episode={rel} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
