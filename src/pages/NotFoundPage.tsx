import React from 'react';
import { Link } from 'react-router-dom';

export const NotFoundPage: React.FC = () => {
  return (
    <section className="texture-bg-2 pt-120 pb-120" style={{ minHeight: '68vh' }}>
      <div className="container">
        <div className="py-10" style={{ maxWidth: '640px' }}>
          <span className="fs-sm fw-semibold tcp-1 text-uppercase d-block mb-3">
            404 — Page Not Found
          </span>
          <h1 className="display-two fw-bold mb-5">
            This stream could not be found.
          </h1>
          <p className="fs-lg tcn-30 mb-8">
            The page you requested may have been moved, removed, or does not exist on
            Hidden Streams. Explore our conversations or return home.
          </p>
          <div className="d-flex flex-wrap gap-4">
            <Link to="/" className="bttn-1">
              <span className="fw-semibold">Return Home</span>
              <span className="icon icon-right">
                <i className="ti ti-arrow-right" aria-hidden="true" />
              </span>
            </Link>
            <Link to="/episodes" className="bttn-1 bttn-outline">
              <span className="fw-semibold">Explore Episodes</span>
              <span className="icon icon-right">
                <i className="ti ti-arrow-right" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
