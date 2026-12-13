import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND } from '../data/brand';
import { SafeImage } from '../components/SafeImage';

export const AboutPage: React.FC = () => {
  return (
    <>
      <section className="texture-bg-2 pt-120 pb-120">
        <div className="container">
          <div className="row g-8 align-items-center">
            <div className="col-lg-6">
              <span className="d-inline-flex align-items-center gap-2 fs-sm fw-semibold tcp-1 mb-3 text-uppercase">
                <i className="ti ti-rocket" aria-hidden="true" />
                About Hidden Streams
              </span>
              <h1 className="display-three fw-bold mb-5">
                Conversations built to outlast the noise.
              </h1>
              <p className="fs-lg tcn-20 mb-4">{BRAND.description}</p>
              <p className="fs-base tcn-40 mb-8">
                Rooted in {BRAND.location}, Hidden Streams is growing into a trusted
                digital media platform where real talks uncover deep truths and healing
                begins to flow.
              </p>

              <div className="d-flex flex-wrap gap-4">
                <Link to="/episodes" className="bttn-1">
                  <span className="fw-semibold">Explore Episodes</span>
                  <span className="icon icon-right">
                    <i className="ti ti-arrow-right" aria-hidden="true" />
                  </span>
                </Link>
                <Link to="/donate" className="bttn-1 bttn-outline">
                  <span className="fw-semibold">Support Hidden Streams</span>
                  <span className="icon icon-right">
                    <i className="ti ti-arrow-right" aria-hidden="true" />
                  </span>
                </Link>
              </div>
            </div>

            <div className="col-lg-6">
              <SafeImage
                src="/images/hidden-streams-studio-backdrop.jpg"
                alt="Hidden Streams studio table and signature brand backdrop"
                fallbackLabel="HIDDEN STREAMS"
                className="w-100 rounded-4"
                style={{ aspectRatio: '1 / 1', objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="texture-bg-1 pt-80 pb-80">
        <div className="container">
          <div className="row g-6 text-center">
            {[
              { label: 'Location', value: BRAND.location },
              { label: 'Subscribers', value: BRAND.channelStats.subscribers },
              { label: 'Published Videos', value: BRAND.channelStats.publishedVideos },
              { label: 'YouTube Handle', value: BRAND.channelStats.youtubeHandle },
            ].map((stat) => (
              <div key={stat.label} className="col-lg-3 col-sm-6">
                <div className="bgc-2 p-6 rounded-4 hs-hover-card">
                  <span className="fs-xs tcp-1 text-uppercase fw-semibold d-block mb-2">
                    {stat.label}
                  </span>
                  <span className="fs-three fw-bold tcn-0">{stat.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="texture-bg-2 pt-120 pb-120">
        <div className="container">
          <div className="mb-10">
            <span className="fs-sm fw-semibold tcp-1 text-uppercase d-block mb-2">
              Mission &amp; Vision
            </span>
            <h2 className="display-four fw-bold">Why We Sit Down to Talk.</h2>
          </div>

          <div className="row g-6">
            <div className="col-lg-4">
              <article className="bgc-2 p-8 rounded-4 h-100 hs-hover-card">
                <span className="brand-icon bgc-3 tcp-1 mb-5">
                  <i className="ti ti-microphone fs-four" aria-hidden="true" />
                </span>
                <h3 className="fs-four fw-semibold mb-3">Our Mission</h3>
                <p className="fs-base tcn-30">{BRAND.mission}</p>
              </article>
            </div>
            <div className="col-lg-4">
              <article className="bgc-2 p-8 rounded-4 h-100 hs-hover-card">
                <span className="brand-icon bgc-3 tcp-1 mb-5">
                  <i className="ti ti-compass fs-four" aria-hidden="true" />
                </span>
                <h3 className="fs-four fw-semibold mb-3">Our Vision</h3>
                <p className="fs-base tcn-30">{BRAND.vision}</p>
              </article>
            </div>
            <div className="col-lg-4">
              <article className="bgc-2 p-8 rounded-4 h-100 hs-hover-card">
                <span className="brand-icon bgc-3 tcp-1 mb-5">
                  <i className="ti ti-heart fs-four" aria-hidden="true" />
                </span>
                <h3 className="fs-four fw-semibold mb-3">Our Philosophy</h3>
                <p className="fs-base tcn-30">
                  “{BRAND.supportingStatement}” Honest dialogue spoken with warmth sparks
                  clarity and lasting growth.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
