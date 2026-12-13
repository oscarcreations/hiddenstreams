import React from 'react';
import { Link } from 'react-router-dom';

export const BrandMark: React.FC = () => {
  return (
    <Link
      to="/"
      className="d-flex align-items-center gap-3 flex-shrink-0"
      aria-label="Hidden Streams — Home"
    >
      <span
        className="d-center flex-shrink-0 overflow-hidden"
        style={{
          width: '46px',
          height: '46px',
          borderRadius: '12px',
          border: '1px solid rgba(255, 179, 64, 0.45)',
          background: '#050814',
        }}
      >
        <img
          src="/images/logo.jpg"
          alt="Hidden Streams logo"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
          }}
        />
      </span>
      <span className="d-flex flex-column" style={{ lineHeight: 1.08 }}>
        <strong
          className="fs-five fw-bold tcn-0 text-nowrap"
          style={{ letterSpacing: '0.05em' }}
        >
          HIDDEN <span className="tcp-1">STREAMS</span>
        </strong>
        <span
          className="fs-xs tcn-60 d-none d-sm-block text-nowrap"
          style={{ letterSpacing: '0.07em', textTransform: 'uppercase' }}
        >
          Conversations That Transform
        </span>
      </span>
    </Link>
  );
};
