import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { getEpisodesForGuest, getGuestBySlug } from '../data/guests';
import { EpisodeCard } from '../components/EpisodeCard';
import { SafeImage } from '../components/SafeImage';
import { NotFoundPage } from './NotFoundPage';

export const GuestDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const guest = slug ? getGuestBySlug(slug) : undefined;

  if (!guest) {
    return <NotFoundPage />;
  }

  const episodes = getEpisodesForGuest(guest.slug);

  return (
    <>
      <section className="texture-bg-2 pt-120 pb-100">
        <div className="container">
          <Link
            to="/guests"
            className="d-inline-flex align-items-center gap-2 fs-base tcn-30 mb-8 link-text"
          >
            <i className="ti ti-arrow-left tcp-1" aria-hidden="true" />
            <span>Back to All Guests</span>
          </Link>

          <div className="row g-8 align-items-center">
            <div className="col-lg-4 col-md-5">
              <div
                className="hs-guest-frame"
                style={{ border: '2px solid rgb(var(--primary-1))' }}
              >
                <SafeImage
                  src={guest.portrait}
                  alt={guest.portraitAlt}
                  fallbackLabel={guest.name}
                />
              </div>
            </div>

            <div className="col-lg-8 col-md-7">
              {guest.isUpcoming ? (
                <span
                  className="px-4 py-2 rounded-pill fs-xs fw-semibold d-inline-block mb-4"
                  style={{
                    background: 'rgb(var(--primary-1))',
                    color: 'rgb(var(--n900))',
                  }}
                >
                  Upcoming Conversation
                </span>
              ) : (
                <span className="fs-sm fw-semibold tcp-1 text-uppercase d-block mb-3">
                  Featured Guest
                </span>
              )}

              <h1 className="display-three fw-bold mb-4">{guest.name}</h1>

              <p className="fs-lg tcn-30 mb-6" style={{ maxWidth: '52ch' }}>
                {guest.isUpcoming
                  ? `${guest.name} is featured in an upcoming Hidden Streams conversation centered on ${guest.topics
                      .join(', ')
                      .toLowerCase()}.`
                  : `${guest.name} has joined Hidden Streams across ${episodes.length} ${
                      episodes.length === 1 ? 'conversation' : 'conversations'
                    }.`}
              </p>

              <div className="d-flex flex-wrap gap-2 mb-8">
                {guest.topics.map((topic) => (
                  <span key={topic} className="tag-btn fs-sm" style={{ padding: '8px 18px' }}>
                    {topic}
                  </span>
                ))}
              </div>

              <a
                href="https://www.youtube.com/@Hidden_Streams"
                target="_blank"
                rel="noopener noreferrer"
                className="bttn-1"
              >
                <span className="fw-semibold">Watch on @Hidden_Streams</span>
                <span className="icon icon-right">
                  <i className="ti ti-arrow-up-right" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="texture-bg-1 pt-100 pb-120">
        <div className="container">
          <div className="d-between flex-wrap gap-4 mb-10">
            <div>
              <span className="fs-sm fw-semibold tcp-1 text-uppercase d-block mb-2">
                Conversations
              </span>
              <h2 className="display-four fw-bold">
                {guest.isUpcoming
                  ? `Upcoming Discussion with ${guest.name}`
                  : `Episodes Featuring ${guest.name}`}
              </h2>
            </div>
            <Link to="/episodes" className="bttn-1 bttn-outline">
              <span className="fw-semibold">Explore All Episodes</span>
              <span className="icon icon-right">
                <i className="ti ti-arrow-right" aria-hidden="true" />
              </span>
            </Link>
          </div>

          <div className="row g-6">
            {episodes.map((ep) => (
              <div key={ep.id} className="col-lg-6">
                <EpisodeCard episode={ep} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
