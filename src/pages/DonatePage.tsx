import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND, DONATION_CONFIG } from '../data/brand';

export const DonatePage: React.FC = () => {
  const hasVerifiedPaymentUrl = Boolean(DONATION_CONFIG.paymentUrl);

  return (
    <>
      <section className="texture-bg-2 pt-120 pb-80">
        <div className="container">
          <div style={{ maxWidth: '760px' }}>
            <span className="d-inline-flex align-items-center gap-2 fs-sm fw-semibold tcp-1 mb-3 text-uppercase">
              <i className="ti ti-heart" aria-hidden="true" />
              Support Hidden Streams
            </span>
            <h1 className="display-three fw-bold mb-5">
              Help meaningful conversations reach further.
            </h1>
            <p className="fs-xl tcn-30">
              Your support helps Hidden Streams continue creating thoughtful conversations
              that challenge perspectives, inspire growth and encourage transformation.
            </p>
          </div>
        </div>
      </section>

      <section className="texture-bg-1 pt-80 pb-120">
        <div className="container">
          <div className="row g-8 align-items-start">
            <div className="col-lg-6 d-grid gap-5">
              <span className="fs-sm fw-semibold tcp-1 text-uppercase">
                Why Support Matters
              </span>
              <h2 className="display-four fw-bold">
                Sustaining honest, unhurried dialogue.
              </h2>
              <p className="fs-base tcn-30">
                Creating thoughtful long-form conversations requires research, studio
                production, sound engineering, and consistent distribution across Ghana and
                around the world.
              </p>
              <p className="fs-base tcn-40">
                Every contribution helps Hidden Streams remain focused on depth over
                noise—covering relationships, faith, personal growth, purpose, and
                contemporary society.
              </p>

              <div className="bgc-2 p-6 rounded-4 hs-hover-card">
                <span className="fs-xs tcp-1 text-uppercase fw-semibold d-block mb-2">
                  Donation Enquiries
                </span>
                <p className="fs-sm tcn-30 mb-3">
                  For direct contributions, studio sponsorships, or support enquiries:
                </p>
                <a
                  href={`mailto:${DONATION_CONFIG.enquiriesEmail}?subject=${encodeURIComponent(
                    'Supporting Hidden Streams'
                  )}`}
                  className="fs-lg tcp-1 fw-medium d-inline-flex align-items-center gap-2"
                >
                  <i className="ti ti-mail" aria-hidden="true" />
                  <span>{DONATION_CONFIG.enquiriesEmail}</span>
                </a>
              </div>
            </div>

            <div className="col-lg-6">
              <div
                className="bgc-2 p-xxl-10 p-6 rounded-4"
                style={{ border: '1px solid rgba(255, 179, 64, 0.35)' }}
              >
                <span className="fs-sm fw-semibold tcp-1 text-uppercase d-block mb-3">
                  Direct Support
                </span>
                <h2 className="fs-two fw-bold mb-5">
                  Stand With the Hidden Streams Mission.
                </h2>

                {hasVerifiedPaymentUrl && DONATION_CONFIG.paymentUrl ? (
                  <>
                    <p className="fs-base tcn-30 mb-6">
                      Proceed to our verified {DONATION_CONFIG.providerLabel} to support
                      upcoming conversations and production.
                    </p>
                    <a
                      href={DONATION_CONFIG.paymentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bttn-1"
                    >
                      <span className="fw-semibold">Proceed to Support Portal</span>
                      <span className="icon icon-right">
                        <i className="ti ti-arrow-up-right" aria-hidden="true" />
                      </span>
                    </a>
                  </>
                ) : (
                  <>
                    <div
                      className="p-5 rounded-4 bgc-3 mb-6"
                      style={{ border: '1px solid rgb(var(--primary-1))' }}
                    >
                      <p className="fs-base tcn-10 mb-0">
                        Verified online checkout links are coordinated directly with our
                        team. To support Hidden Streams or request verified contribution
                        details, please email{' '}
                        <a
                          href={`mailto:${DONATION_CONFIG.enquiriesEmail}?subject=${encodeURIComponent(
                            'Support & Contribution Enquiry — Hidden Streams'
                          )}`}
                          className="tcp-1 fw-semibold text-decoration-underline"
                        >
                          {DONATION_CONFIG.enquiriesEmail}
                        </a>
                        .
                      </p>
                    </div>

                    <div className="d-flex flex-wrap gap-4">
                      <a
                        href={`mailto:${DONATION_CONFIG.enquiriesEmail}?subject=${encodeURIComponent(
                          'Support & Contribution Enquiry — Hidden Streams'
                        )}`}
                        className="bttn-1"
                      >
                        <span className="fw-semibold">Email to Support</span>
                        <span className="icon icon-right">
                          <i className="ti ti-mail" aria-hidden="true" />
                        </span>
                      </a>
                      <Link to="/contact" className="bttn-1 bttn-outline">
                        <span className="fw-semibold">Sponsorship Enquiry</span>
                        <span className="icon icon-right">
                          <i className="ti ti-arrow-right" aria-hidden="true" />
                        </span>
                      </Link>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="row g-6 mt-12">
            {[
              {
                icon: 'ti ti-share',
                title: 'Share Conversations',
                desc: 'Send an episode to friends, study groups, or anyone navigating life, faith, or calling.',
              },
              {
                icon: 'ti ti-brand-youtube',
                title: 'Subscribe & Follow',
                desc: BRAND.channelStats.channelCta,
              },
              {
                icon: 'ti ti-heart-handshake',
                title: 'Sponsor & Partner',
                desc: `Reach out to ${BRAND.email} for aligned brand sponsorships and media collaborations.`,
              },
            ].map((item) => (
              <div key={item.title} className="col-lg-4">
                <article className="bgc-2 p-8 rounded-4 h-100 hs-hover-card">
                  <span className="brand-icon bgc-3 tcp-1 mb-4">
                    <i className={`${item.icon} fs-four`} aria-hidden="true" />
                  </span>
                  <h3 className="fs-four fw-semibold mb-3">{item.title}</h3>
                  <p className="fs-base tcn-40 mb-0">{item.desc}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
