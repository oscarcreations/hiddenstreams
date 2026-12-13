import React from 'react';
import { Link } from 'react-router-dom';
import { GUESTS, getEpisodesForGuest } from '../data/guests';
import { SafeImage } from '../components/SafeImage';

export const GuestsPage: React.FC = () => {
  const publishedGuests = GUESTS.filter((g) => !g.isUpcoming);
  const upcomingGuests = GUESTS.filter((g) => g.isUpcoming);

  return (
    <>
      <section className="texture-bg-2 pt-120 pb-60">
        <div className="container">
          <span className="d-inline-flex align-items-center gap-2 fs-sm fw-semibold tcp-1 mb-3 text-uppercase">
            <i className="ti ti-rocket" aria-hidden="true" />
            Guest Profiles
          </span>
          <h1 className="display-three fw-bold mb-4">
            The Voices Behind the Conversations.
          </h1>
          <p className="fs-lg tcn-30" style={{ maxWidth: '58ch' }}>
            Explore the guests featured on Hidden Streams and jump straight into their
            conversations.
          </p>
        </div>
      </section>

      <section className="texture-bg-1 pt-60 pb-120">
        <div className="container">
          <div className="row g-6">
            {publishedGuests.map((guest) => {
              const episodes = getEpisodesForGuest(guest.slug);
              return (
                <div key={guest.slug} className="col-lg-4 col-md-6">
                  <article className="bgc-2 p-5 rounded-4 hs-hover-card d-flex flex-column h-100">
                    <Link
                      to={`/guests/${guest.slug}`}
                      className="hs-guest-frame d-block mb-5"
                      style={{ border: '2px solid rgba(255, 179, 64, 0.35)' }}
                    >
                      <SafeImage
                        src={guest.portrait}
                        alt={guest.portraitAlt}
                        fallbackLabel={guest.name}
                      />
                    </Link>

                    <span className="fs-xs tcp-1 fw-semibold text-uppercase mb-2">
                      {guest.conversationLabel}
                    </span>

                    <Link to={`/guests/${guest.slug}`} className="link-text mb-3">
                      <h2 className="fs-three fw-semibold">{guest.name}</h2>
                    </Link>

                    <div className="d-flex flex-wrap gap-2 mb-4">
                      {guest.topics.map((topic) => (
                        <span
                          key={topic}
                          className="px-3 py-1 rounded-pill fs-xs bgc-3 tcn-20"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>

                    <ul className="d-grid gap-2 mb-6 flex-grow-1">
                      {episodes.map((ep) => (
                        <li key={ep.id}>
                          <Link
                            to={`/episodes/${ep.slug}`}
                            className="fs-sm tcn-30 link-text"
                          >
                            • {ep.title}
                          </Link>
                        </li>
                      ))}
                    </ul>

                    <Link
                      to={`/guests/${guest.slug}`}
                      className="bttn-1 mt-auto align-self-start"
                    >
                      <span className="fw-semibold">View Conversations</span>
                      <span className="icon icon-right">
                        <i className="ti ti-arrow-right" aria-hidden="true" />
                      </span>
                    </Link>
                  </article>
                </div>
              );
            })}
          </div>

          {upcomingGuests.length > 0 && (
            <div className="mt-15 pt-10 bt-2">
              <span className="fs-sm fw-semibold tcp-1 text-uppercase d-block mb-2">
                Upcoming Voices
              </span>
              <h2 className="fs-two fw-bold mb-6">Upcoming Conversation Guest</h2>
              <div className="row g-6">
                {upcomingGuests.map((guest) => {
                  const episodes = getEpisodesForGuest(guest.slug);
                  return (
                    <div key={guest.slug} className="col-lg-8">
                      <article className="bgc-2 p-6 rounded-4 hs-hover-card row g-6 align-items-center">
                        <div className="col-sm-4">
                          <Link
                            to={`/guests/${guest.slug}`}
                            className="hs-guest-frame d-block"
                          >
                            <SafeImage
                              src={guest.portrait}
                              alt={guest.portraitAlt}
                              fallbackLabel={guest.name}
                            />
                          </Link>
                        </div>
                        <div className="col-sm-8">
                          <span
                            className="px-3 py-1 rounded-pill fs-xs fw-semibold d-inline-block mb-3"
                            style={{
                              background: 'rgb(var(--primary-1))',
                              color: 'rgb(var(--n900))',
                            }}
                          >
                            Upcoming Conversation
                          </span>
                          <h3 className="fs-three fw-semibold mb-3">
                            <Link to={`/guests/${guest.slug}`}>{guest.name}</Link>
                          </h3>
                          <p className="fs-base tcn-30 mb-5">
                            Themes covered: {guest.topics.join(', ')}.
                          </p>
                          {episodes[0] && (
                            <Link
                              to={`/episodes/${episodes[0].slug}`}
                              className="bttn-1"
                            >
                              <span className="fw-semibold">Preview Conversation</span>
                              <span className="icon icon-right">
                                <i className="ti ti-arrow-right" aria-hidden="true" />
                              </span>
                            </Link>
                          )}
                        </div>
                      </article>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
