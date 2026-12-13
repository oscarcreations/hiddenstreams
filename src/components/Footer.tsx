import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND, SOCIAL_LINKS } from '../data/brand';
import { DECORATIVES } from '../data/decoratives';
import { BrandMark } from './BrandMark';

const SOCIAL_ICON_CLASS: Record<string, string> = {
  youtube: 'ti ti-brand-youtube',
  spotify: 'ti ti-brand-spotify',
  instagram: 'ti ti-brand-instagram',
  tiktok: 'ti ti-brand-tiktok',
};

export const Footer: React.FC = () => {
  return (
    <footer className="footer-section texture-bg-1 pt-120">
      <div className="container">
        <div className="footer-top d-between gap-lg-6 gap-4 flex-wrap flex-lg-nowrap">
          <BrandMark />

          <div className="record-footer-img d-none d-lg-block">
            <img
              src={DECORATIVES.TRACK_FOOTER}
              alt="Audio waveform graphic"
              className="record-img"
            />
          </div>

          <div className="footer-podcast-icons d-flex align-items-center gap-xl-6 flex-sm-nowrap flex-wrap gap-4">
            <p className="fs-lg fw-medium text-nowrap tcn-0">Follow Us :</p>
            <ul className="d-flex align-items-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Hidden Streams on ${social.label}`}
                    className="brand-icon brand-icon-mid bgc-3 tcp-1"
                    style={{ transition: 'var(--transition)' }}
                  >
                    <i
                      className={`${SOCIAL_ICON_CLASS[social.id] || 'ti ti-link'} fs-five`}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <span className="d-block my-xxl-15 my-lg-10 my-sm-8 my-6 bt-2" />

        <div className="row g-6 justify-content-between">
          <div className="col-lg-3 footer-right-border">
            <div className="footer-widget">
              <h4 className="fs-four fw-semibold mb-lg-6 mb-4 tcn-0">Pages</h4>
              <ul className="footer-menu d-grid gap-3">
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/episodes">Episodes</Link>
                </li>
                <li>
                  <Link to="/guests">Guests</Link>
                </li>
                <li>
                  <Link to="/about">About</Link>
                </li>
                <li>
                  <Link to="/contact">Contact</Link>
                </li>
                <li>
                  <Link to="/donate">Support Hidden Streams</Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="col-lg-4 footer-right-border">
            <div className="footer-widget">
              <h4 className="fs-four fw-semibold mb-lg-6 mb-4 tcn-0">Topics</h4>
              <ul className="footer-menu d-grid gap-3">
                <li>
                  <Link to="/episodes?category=Relationships">Relationships</Link>
                </li>
                <li>
                  <Link to="/episodes?category=Faith%20%26%20Spirituality">
                    Faith &amp; Spirituality
                  </Link>
                </li>
                <li>
                  <Link to="/episodes?category=Personal%20Growth">Personal Growth</Link>
                </li>
                <li>
                  <Link to="/episodes?category=Purpose%20%26%20Calling">
                    Purpose &amp; Calling
                  </Link>
                </li>
                <li>
                  <Link to="/episodes?category=Life%20%26%20Society">Life &amp; Society</Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="footer-widget">
              <h4 className="fs-four fw-semibold mb-lg-6 mb-4 tcn-0">Contact</h4>
              <ul className="footer-menu d-grid gap-4">
                <li>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="d-flex align-items-center gap-3"
                  >
                    <span className="icon-circle-box tcn-900 flex-shrink-0">
                      <i className="ti ti-mail" aria-hidden="true" />
                    </span>
                    <span className="alt text-break">{BRAND.email}</span>
                  </a>
                </li>
                <li className="d-flex align-items-center gap-3">
                  <span className="icon-circle-box tcn-900 flex-shrink-0">
                    <i className="ti ti-map-pin" aria-hidden="true" />
                  </span>
                  <span className="alt">
                    {BRAND.location} • {BRAND.channelStats.youtubeHandle}
                  </span>
                </li>
                <li className="pt-2">
                  <p className="fs-sm tcn-40 mb-3">{BRAND.supportingStatement}</p>
                  <a
                    href="https://www.youtube.com/@Hidden_Streams"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bttn-1 bttn-outline"
                  >
                    <span className="fw-semibold">Watch on YouTube</span>
                    <span className="icon icon-right">
                      <i className="ti ti-arrow-right" aria-hidden="true" />
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom d-between flex-wrap-reverse gap-3 mt-lg-15 mt-sm-10 mt-6 py-lg-8 py-sm-6 py-4 bt-2">
          <p className="fs-sm tcn-30">
            Copyright © {new Date().getFullYear()}{' '}
            <span className="tcp-1 fw-medium">{BRAND.name}</span>. All Rights Reserved.
          </p>
          <p className="fs-sm tcp-1 fw-medium">
            {BRAND.channelStats.closingStatement}
          </p>
        </div>
      </div>
    </footer>
  );
};
