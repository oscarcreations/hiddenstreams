import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BRAND, SOCIAL_LINKS } from '../data/brand';
import { DECORATIVES } from '../data/decoratives';
import { EPISODES, UPCOMING_CONVERSATIONS } from '../data/episodes';
import { GUESTS } from '../data/guests';
import { TOPICS } from '../data/topics';
import { EpisodeCard } from '../components/EpisodeCard';
import { HeroAmbientBackdrop } from '../components/HeroAmbientBackdrop';
import { SafeImage } from '../components/SafeImage';

const SOCIAL_ICON_CLASS: Record<string, string> = {
  youtube: 'ti ti-brand-youtube',
  spotify: 'ti ti-brand-spotify',
  instagram: 'ti ti-brand-instagram',
  tiktok: 'ti ti-brand-tiktok',
};

const HOST_FRAME_ACCENTS = [
  '#FFB340',
  '#0DE27C',
  '#7A6EFF',
  '#FF4D42',
  '#FFB340',
];

export const HomePage: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const featuredEpisodes = EPISODES.filter((ep) => ep.featured).slice(0, 3);
  const spotlightEpisode = EPISODES[0];
  const latestSupporting = EPISODES.slice(1, 5);
  const upcomingConversation = UPCOMING_CONVERSATIONS[0];
  const publishedGuests = GUESTS.filter((guest) => !guest.isUpcoming);

  const handleNewsletterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmed) {
      setNewsletterError('Please enter your email address.');
      setNewsletterSubmitted(false);
      return;
    }

    if (!emailPattern.test(trimmed)) {
      setNewsletterError('Please enter a valid email address.');
      setNewsletterSubmitted(false);
      return;
    }

    setNewsletterError('');
    setNewsletterSubmitted(true);
    setNewsletterEmail('');
  };

  return (
    <>
      {/* SECTION 1 — HERO (Podcastio Hero Theme + Ambient Video/Motion Backdrop) */}
      <section className="hero-section texture-bg-2 pt-120 pb-120 position-relative">
        <HeroAmbientBackdrop />
        <div className="sun-shape sun-shape-1 d-none d-md-block">
          <img src={DECORATIVES.SUN_SHAPE} alt="" />
        </div>
        <div className="sun-shape sun-shape-2 d-none d-md-block">
          <img src={DECORATIVES.SUN_SHAPE} alt="" />
        </div>
        <div className="sun-shape sun-shape-3 d-none d-md-block">
          <img src={DECORATIVES.SUN_SHAPE} alt="" />
        </div>

        <div className="container">
          <div className="row g-6 align-items-center">
            <div className="col-lg-7">
              <div className="hero-content-wrapper text-lg-start text-center">
                <div
                  className="img-area mb-4 mx-lg-0 mx-auto"
                  style={{ maxWidth: '340px' }}
                >
                  <img className="w-100" src={DECORATIVES.HERO_WAVE} alt="" />
                </div>

                <span className="d-inline-flex align-items-center gap-2 fs-sm fw-semibold tcp-1 mb-3 text-uppercase" style={{ letterSpacing: '0.14em' }}>
                  <i className="ti ti-rocket" aria-hidden="true" />
                  REAL TALKS. DEEPER PERSPECTIVES.
                </span>

                <h1 className="hero-title display-two mb-6">
                  Some Conversations Change How You See{' '}
                  <span className="tcp-1">Everything.</span>
                </h1>

                <p className="fs-xl fw-normal tcn-30 mb-8" style={{ maxWidth: '52ch' }}>
                  Explore conversations that challenge perspectives, uncover truth and
                  inspire transformation. {BRAND.supportingStatement}
                </p>

                <div className="d-flex align-items-center justify-content-lg-start justify-content-center flex-wrap gap-4 mb-10">
                  <Link to="/episodes" className="bttn-1">
                    <span className="text-nowrap fw-semibold">Explore Episodes</span>
                    <span className="icon icon-right">
                      <i className="ti ti-arrow-right" aria-hidden="true" />
                    </span>
                  </Link>

                  <Link to="/about" className="bttn-1 bttn-outline">
                    <span className="text-nowrap fw-semibold">Our Story</span>
                    <span className="icon icon-right">
                      <i className="ti ti-arrow-right" aria-hidden="true" />
                    </span>
                  </Link>
                </div>

                <div className="listen-to-area">
                  <p className="fs-lg mb-4 fw-medium tcn-20">
                    Listen &amp; Watch {BRAND.name} through :
                  </p>
                  <ul className="d-flex align-items-center justify-content-lg-start justify-content-center gap-3 flex-wrap">
                    {SOCIAL_LINKS.map((social) => (
                      <li key={social.id}>
                        <a
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.label}
                          className="brand-icon bgc-3 tcp-1"
                          style={{ border: '1px solid rgba(255, 179, 64, 0.25)' }}
                        >
                          <i
                            className={`${SOCIAL_ICON_CLASS[social.id] || 'ti ti-link'} fs-four`}
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="position-relative">
                <div
                  className="bgc-2 p-4 rounded-4 position-relative"
                  style={{
                    border: '1px solid rgba(255, 179, 64, 0.28)',
                    boxShadow: 'var(--shadow)',
                  }}
                >
                  <SafeImage
                    src="/images/hero-studio-real.jpg"
                    alt="Hidden Streams hosts in studio conversation"
                    fallbackLabel="HIDDEN STREAMS STUDIO"
                    className="w-100 rounded-4"
                    style={{
                      aspectRatio: '16 / 10',
                      objectFit: 'cover',
                      objectPosition: 'center 25%',
                    }}
                  />

                  <div className="d-flex align-items-center justify-content-between gap-3 pt-4 px-2 flex-wrap">
                    <div>
                      <span className="fs-xs tcp-1 fw-semibold text-uppercase d-block">
                        {BRAND.location} • {BRAND.channelStats.youtubeHandle}
                      </span>
                      <span className="fs-base fw-medium tcn-0">
                        {BRAND.channelStats.subscribers} Subscribers •{' '}
                        {BRAND.channelStats.publishedVideos} Videos
                      </span>
                    </div>
                    <Link
                      to="/episodes"
                      aria-label="Explore Episodes"
                      className="hs-hero-badge d-none d-sm-flex"
                      style={{
                        width: '72px',
                        height: '72px',
                        color: 'rgb(var(--n900))',
                      }}
                    >
                      <span className="hs-hero-badge-ring" />
                      <i className="ti ti-player-play fs-four" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — FEATURED CONVERSATIONS */}
      <section className="featured-shows pt-120 pb-120 texture-bg-1">
        <div className="container">
          <div className="row g-4 align-items-end mb-lg-12 mb-8">
            <div className="col-lg-7">
              <span className="d-inline-flex align-items-center gap-2 fs-sm fw-semibold tcp-1 mb-3 text-uppercase">
                <i className="ti ti-rocket" aria-hidden="true" />
                Featured Conversations
              </span>
              <h2 className="display-four fw-bold">
                Conversations Worth Listening To.
              </h2>
            </div>
            <div className="col-lg-5 text-lg-end">
              <Link to="/episodes" className="bttn-1 bttn-outline">
                <span className="text-nowrap fw-semibold">All Episodes</span>
                <span className="icon icon-right">
                  <i className="ti ti-arrow-right" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>

          <div className="row g-6">
            {featuredEpisodes.map((episode) => (
              <div key={episode.id} className="col-lg-4 col-md-6">
                <EpisodeCard episode={episode} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — WHY HIDDEN STREAMS */}
      <section className="why-choose-us-section pt-120 pb-120 texture-bg-2">
        <div className="sun-shape sun-shape-4 d-none d-md-block">
          <img src={DECORATIVES.SUN_SHAPE} alt="" />
        </div>
        <div className="sun-shape sun-shape-5 d-none d-md-block">
          <img src={DECORATIVES.SUN_SHAPE} alt="" />
        </div>

        <div className="container">
          <div className="row align-items-center g-8">
            <div className="col-lg-6 order-lg-first order-last">
              <div className="row g-4 align-items-center position-relative">
                <div className="col-sm-6">
                  <SafeImage
                    src="/images/hidden-streams-studio-backdrop.jpg"
                    alt="Hidden Streams studio set featuring The Unseen Shapes The Seen"
                    fallbackLabel="HIDDEN STREAMS STUDIO"
                    className="w-100 rounded-4"
                    style={{ aspectRatio: '3 / 4', objectFit: 'cover' }}
                  />
                </div>
                <div className="col-sm-6 d-none d-sm-block pt-8">
                  <SafeImage
                    src="/images/newsletter-visual.jpg"
                    alt="Headphones and notebook on studio slate table"
                    fallbackLabel="STUDIO NOTES"
                    className="w-100 rounded-4"
                    style={{ aspectRatio: '3 / 4', objectFit: 'cover' }}
                  />
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <span className="d-inline-flex align-items-center gap-2 fs-sm fw-semibold tcp-1 mb-3 text-uppercase">
                <i className="ti ti-rocket" aria-hidden="true" />
                Why Hidden Streams
              </span>
              <h2 className="display-four fw-bold mb-5">
                Beyond the Surface. Beyond the Ordinary.
              </h2>
              <p className="fs-lg tcn-20 mb-4">
                Some conversations entertain. Others challenge what we believe, reshape
                how we think and open doors to perspectives we never considered.
              </p>
              <p className="fs-base tcn-40 mb-8">{BRAND.description}</p>

              <div className="row g-4 mb-8">
                {[
                  'Relationships & Emotional Intelligence',
                  'Faith, Scripture & Deep Meditation',
                  'Personal Growth & Mindset Renewal',
                  'Purpose, Gifts & True Calling',
                ].map((item) => (
                  <div key={item} className="col-sm-6">
                    <div className="d-flex align-items-center gap-3">
                      <span className="icon-circle-box tcn-900 flex-shrink-0">
                        <i className="ti ti-check" aria-hidden="true" />
                      </span>
                      <span className="fs-base fw-medium">{item}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="d-flex flex-wrap gap-4">
                <Link to="/about" className="bttn-1">
                  <span className="text-nowrap fw-semibold">Our Story</span>
                  <span className="icon icon-right">
                    <i className="ti ti-arrow-right" aria-hidden="true" />
                  </span>
                </Link>
                <Link to="/donate" className="bttn-1 bttn-outline">
                  <span className="text-nowrap fw-semibold">Support Us</span>
                  <span className="icon icon-right">
                    <i className="ti ti-arrow-right" aria-hidden="true" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — LATEST EPISODES (Podcastio Golden Feature Card + 2-col Cards) */}
      <section className="recent-episodes-section pt-120 pb-120 texture-bg-1">
        <div className="container">
          <div className="row g-6 justify-content-between mb-lg-12 mb-8">
            <div className="col-lg-6">
              <span className="d-inline-flex align-items-center gap-2 fs-sm fw-semibold tcp-1 mb-3 text-uppercase">
                <i className="ti ti-rocket" aria-hidden="true" />
                Recent Episodes
              </span>
              <h2 className="display-four fw-bold">Explore Our Latest Conversations.</h2>
            </div>

            <div className="col-lg-5">
              <p className="mb-6 fw-normal tcn-30">
                Real conversations with thoughtful voices across relationships, faith,
                calling, and contemporary life in Ghana.
              </p>
              <Link to="/episodes" className="bttn-1">
                <span className="text-nowrap fw-semibold">View All Episodes</span>
                <span className="icon icon-right">
                  <i className="ti ti-arrow-right" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>

          <div className="row g-6">
            {/* Large Golden Podcastio Featured Banner Card */}
            <div className="col-12">
              <div className="unique-episode-card d-flex flex-column flex-lg-row rounded-4 bcp-1-2 overflow-hidden">
                <div
                  className="card-banner p-4 d-flex align-items-center"
                  style={{ maxWidth: '460px', width: '100%' }}
                >
                  <SafeImage
                    src={spotlightEpisode.thumbnail}
                    alt={spotlightEpisode.thumbnailAlt}
                    fallbackLabel={spotlightEpisode.category}
                    className="w-100 rounded-4"
                    style={{ aspectRatio: '16 / 10', objectFit: 'cover' }}
                  />
                </div>

                <div className="card-content p-xxl-10 p-6 flex-grow-1">
                  <div className="card-top d-between gap-4 mb-5 flex-wrap">
                    <div className="d-flex align-items-center gap-4 flex-wrap">
                      <Link
                        to={`/guests/${spotlightEpisode.guestSlug}`}
                        className="d-flex align-items-center gap-2 fs-base fw-medium tcn-700"
                      >
                        <i className="ti ti-microphone" aria-hidden="true" />
                        <span>{spotlightEpisode.guestName}</span>
                      </Link>

                      {spotlightEpisode.duration && (
                        <span className="d-flex align-items-center gap-2 fs-base tcn-700">
                          <i className="ti ti-clock" aria-hidden="true" />
                          <span>{spotlightEpisode.duration}</span>
                        </span>
                      )}

                      {spotlightEpisode.views && (
                        <span className="d-flex align-items-center gap-2 fs-base tcn-700">
                          <i className="ti ti-eye" aria-hidden="true" />
                          <span>{spotlightEpisode.views}</span>
                        </span>
                      )}
                    </div>

                    <img
                      src={DECORATIVES.TRACK_DARK}
                      alt=""
                      className="d-none d-sm-block"
                      style={{ height: '32px', width: 'auto' }}
                    />
                  </div>

                  <Link
                    to={`/episodes/${spotlightEpisode.slug}`}
                    className="tcn-700 d-block mb-4"
                  >
                    <h3 className="fs-three fw-semibold">{spotlightEpisode.title}</h3>
                  </Link>

                  <p className="fs-base tcn-700 mb-6">{spotlightEpisode.summary}</p>

                  <div className="d-between flex-wrap gap-4">
                    <div className="d-flex flex-wrap gap-3">
                      <Link
                        to={`/episodes/${spotlightEpisode.slug}`}
                        className="bttn-1 bttn-fill fill-alt"
                      >
                        <span className="fw-semibold">Listen &amp; Details</span>
                        <span className="icon icon-right">
                          <i className="ti ti-player-play" aria-hidden="true" />
                        </span>
                      </Link>
                      <a
                        href={spotlightEpisode.youtubeUrl}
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

                    <span className="tag-btn alt-color">
                      {spotlightEpisode.category}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {latestSupporting.map((episode) => (
              <div key={episode.id} className="col-lg-6">
                <EpisodeCard episode={episode} />
              </div>
            ))}

            {upcomingConversation && (
              <div className="col-12">
                <EpisodeCard episode={upcomingConversation} />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 5 — EXPLORE TOPICS */}
      <section className="pt-120 pb-120 texture-bg-2">
        <div className="container">
          <div className="row g-4 align-items-end mb-lg-12 mb-8">
            <div className="col-lg-7">
              <span className="d-inline-flex align-items-center gap-2 fs-sm fw-semibold tcp-1 mb-3 text-uppercase">
                <i className="ti ti-rocket" aria-hidden="true" />
                Explore Topics
              </span>
              <h2 className="display-four fw-bold">
                Find the Conversations That Speak to You.
              </h2>
            </div>
            <div className="col-lg-5 text-lg-end">
              <Link to="/episodes" className="bttn-1 bttn-outline">
                <span className="fw-semibold">Filter All Topics</span>
                <span className="icon icon-right">
                  <i className="ti ti-arrow-right" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>

          <div className="row g-4">
            {TOPICS.map((topic) => (
              <div key={topic.id} className="col-lg col-md-4 col-sm-6">
                <Link
                  to={`/episodes?category=${encodeURIComponent(topic.name)}`}
                  className="hs-topic-card"
                >
                  <SafeImage
                    src={topic.image}
                    alt={topic.imageAlt}
                    fallbackLabel={topic.name}
                  />
                  <div className="hs-topic-overlay" />
                  <div className="position-relative p-5" style={{ zIndex: 1 }}>
                    <span className="fs-xs tcp-1 fw-semibold text-uppercase d-block mb-1">
                      {topic.tagline}
                    </span>
                    <h3 className="fs-five fw-semibold tcn-0 mb-2">{topic.name}</h3>
                    <span className="fs-sm tcp-1 d-inline-flex align-items-center gap-1 fw-medium">
                      Explore <i className="ti ti-arrow-right" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 — MEET OUR GUESTS (Podcastio Wavy Dividers + Staggered Cards) */}
      <section className="host-profile-section texture-bg-1">
        <div className="mt-n1">
          <img src={DECORATIVES.WAVE_TOP} alt="" className="w-100" />
        </div>

        <div className="container pt-120 pb-120">
          <div className="row align-items-center mb-lg-12 mb-8">
            <div className="col-lg-8">
              <span className="d-inline-flex align-items-center gap-2 fs-sm fw-semibold tcp-1 mb-3 text-uppercase">
                <i className="ti ti-rocket" aria-hidden="true" />
                Guest Voices
              </span>
              <h2 className="display-four fw-bold">
                The Voices Behind the Conversations.
              </h2>
            </div>
            <div className="col-lg-4 text-lg-end mt-4 mt-lg-0">
              <Link to="/guests" className="bttn-1 bttn-outline">
                <span className="fw-semibold">View All Guests</span>
                <span className="icon icon-right">
                  <i className="ti ti-arrow-right" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>

          <div className="row g-5">
            {publishedGuests.map((guest, idx) => {
              const primaryEp = EPISODES.find((ep) => ep.guestSlug === guest.slug);
              return (
                <div key={guest.slug} className="col-lg col-md-4 col-sm-6">
                  <article
                    className={`hs-guest-card ${
                      idx % 2 === 1 ? 'mt-lg-10' : ''
                    }`}
                  >
                    <Link
                      to={`/guests/${guest.slug}`}
                      className="hs-guest-frame d-block"
                      style={{
                        border: `2px solid ${
                          HOST_FRAME_ACCENTS[idx % HOST_FRAME_ACCENTS.length]
                        }`,
                      }}
                    >
                      <SafeImage
                        src={guest.portrait}
                        alt={guest.portraitAlt}
                        fallbackLabel={guest.name}
                      />
                    </Link>

                    <div className="mt-4">
                      <Link
                        to={`/guests/${guest.slug}`}
                        className="fs-four fw-medium link-text d-block mb-1"
                      >
                        {guest.name}
                      </Link>
                      {primaryEp && (
                        <p className="fs-xs tcn-40 mb-2">{primaryEp.category}</p>
                      )}
                      <Link
                        to={`/guests/${guest.slug}`}
                        className="fs-sm tcp-1 fw-medium d-inline-flex align-items-center gap-1"
                      >
                        View conversations{' '}
                        <i className="ti ti-arrow-right" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mb-n1">
          <img src={DECORATIVES.WAVE_BOTTOM} alt="" className="w-100" />
        </div>
      </section>

      {/* SECTION 7 — BRAND PHILOSOPHY */}
      <section className="testimonials-section pt-120 pb-120 texture-bg-2">
        <div className="sun-shape sun-shape-4 d-none d-lg-block">
          <img src={DECORATIVES.SUN_SHAPE} alt="" />
        </div>
        <div className="sun-shape sun-shape-5 d-none d-lg-block">
          <img src={DECORATIVES.SUN_SHAPE} alt="" />
        </div>

        <div className="container">
          <div className="row align-items-center g-8">
            <div className="col-lg-5">
              <div
                className="p-4 bgc-2 rounded-4"
                style={{ border: '1px solid rgba(255, 179, 64, 0.2)' }}
              >
                <SafeImage
                  src="/images/hero-conversation.jpg"
                  alt="Hidden Streams hosts engaged in thoughtful studio dialogue"
                  fallbackLabel="HIDDEN STREAMS"
                  className="w-100 rounded-4"
                  style={{ aspectRatio: '4 / 3', objectFit: 'cover' }}
                />
              </div>
            </div>

            <div className="col-lg-7">
              <span className="d-inline-flex align-items-center gap-2 fs-sm fw-semibold tcp-1 mb-3 text-uppercase">
                <i className="ti ti-rocket" aria-hidden="true" />
                Brand Philosophy
              </span>
              <h2 className="display-four fw-bold mb-6">
                Depth Where the Noise Stops.
              </h2>

              <blockquote
                className="p-6 bgc-2 rounded-4 mb-6"
                style={{ borderLeft: '4px solid rgb(var(--primary-1))' }}
              >
                <p className="fs-three fw-medium tcn-0 mb-2">
                  “{BRAND.supportingStatement}”
                </p>
                <span className="fs-sm tcp-1 fw-semibold">
                  — {BRAND.name} • {BRAND.tagline}
                </span>
              </blockquote>

              <p className="fs-lg tcn-30 mb-6">{BRAND.mission}</p>
              <p className="fs-base tcn-50">
                {BRAND.channelStats.closingStatement}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8 — NEWSLETTER (Exact Podcastio Amber Banner) */}
      <section className="news-letter-section texture-bg-1 pt-120 pb-120" id="newsletter">
        <div className="container news-letter-wrapper rounded-4">
          <div className="row justify-content-between align-items-center">
            <div className="col-xxl-6 col-xl-7 col-lg-8 pt-sm-15 pt-8 pb-lg-15 pb-sm-8 pb-6 px-sm-10 px-6">
              <div className="news-letter-content">
                <h2 className="display-four fw-bold tcn-700 mb-4">
                  Stay Connected to the Conversations.
                </h2>
                <p className="fs-lg fw-normal tcn-700 mb-8">
                  Get updates on new episodes, thought-provoking discussions and upcoming
                  conversations.
                </p>

                <form onSubmit={handleNewsletterSubmit} noValidate>
                  <div className="hs-newsletter-box">
                    <label htmlFor="hs-newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="hs-newsletter-email"
                      type="email"
                      placeholder="Enter your email address"
                      value={newsletterEmail}
                      onChange={(e) => {
                        setNewsletterEmail(e.target.value);
                        if (newsletterError) setNewsletterError('');
                      }}
                    />
                    <button type="submit" className="bttn-1">
                      <span className="text-nowrap fw-semibold">Subscribe</span>
                      <span className="icon icon-right">
                        <i className="ti ti-arrow-right" aria-hidden="true" />
                      </span>
                    </button>
                  </div>

                  {newsletterError && (
                    <p
                      role="alert"
                      className="fs-sm fw-semibold mt-3"
                      style={{ color: '#7A1B14' }}
                    >
                      {newsletterError}
                    </p>
                  )}

                  {newsletterSubmitted && (
                    <div
                      role="status"
                      className="mt-4 p-4 rounded-3"
                      style={{
                        background: 'rgb(var(--bg-1))',
                        color: 'rgb(var(--n0))',
                      }}
                    >
                      <p className="fs-sm mb-0">
                        Email format verified. Automated newsletter delivery is being
                        connected—subscribe on{' '}
                        <a
                          href="https://www.youtube.com/@Hidden_Streams"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="tcp-1 fw-semibold text-decoration-underline"
                        >
                          YouTube ({BRAND.channelStats.youtubeHandle})
                        </a>{' '}
                        or email{' '}
                        <a
                          href={`mailto:${BRAND.email}`}
                          className="tcp-1 fw-semibold text-decoration-underline"
                        >
                          {BRAND.email}
                        </a>
                        .
                      </p>
                    </div>
                  )}
                </form>
              </div>
            </div>

            <div className="col-xl-5 col-lg-4 px-sm-8 px-6 pb-8 pb-lg-0">
              <div className="position-relative">
                <SafeImage
                  src="/images/newsletter-visual.jpg"
                  alt="Studio headphones and notebook"
                  fallbackLabel="HIDDEN STREAMS"
                  className="w-100 rounded-4"
                  style={{
                    aspectRatio: '4 / 3',
                    objectFit: 'cover',
                    boxShadow: 'var(--shadow)',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9 — FINAL CTA */}
      <section className="texture-bg-2 hs-pt-100 hs-pb-100">
        <div className="container">
          <div className="text-center mx-auto" style={{ maxWidth: '700px' }}>
            <span className="d-inline-flex align-items-center gap-2 fs-sm fw-semibold tcp-1 mb-3 text-uppercase">
              <i className="ti ti-rocket" aria-hidden="true" />
              Join The Journey
            </span>
            <h2 className="display-four fw-bold mb-4">
              There&apos;s Always More Beneath the Surface.
            </h2>
            <p className="fs-lg tcn-30 mb-8">
              Join us as we explore the conversations that challenge, inspire and
              transform.
            </p>
            <div className="d-flex justify-content-center flex-wrap gap-4">
              <Link to="/episodes" className="bttn-1">
                <span className="text-nowrap fw-semibold">Explore Episodes</span>
                <span className="icon icon-right">
                  <i className="ti ti-arrow-right" aria-hidden="true" />
                </span>
              </Link>
              <Link to="/donate" className="bttn-1 bttn-outline">
                <span className="text-nowrap fw-semibold">Support Hidden Streams</span>
                <span className="icon icon-right">
                  <i className="ti ti-arrow-right" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
