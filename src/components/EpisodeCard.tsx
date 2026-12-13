import React from 'react';
import { Link } from 'react-router-dom';
import { Episode } from '../data/episodes';
import { DECORATIVES } from '../data/decoratives';
import { SafeImage } from './SafeImage';

interface EpisodeCardProps {
  episode: Episode;
}

export const EpisodeCard: React.FC<EpisodeCardProps> = ({ episode }) => {
  return (
    <article className="common-episode-card p-xxl-8 p-6 bgc-2 rounded-4 hs-hover-card d-flex flex-column h-100">
      <Link
        to={`/episodes/${episode.slug}`}
        className="d-block mb-5 position-relative overflow-hidden rounded-3"
      >
        <SafeImage
          src={episode.thumbnail}
          alt={episode.thumbnailAlt}
          fallbackLabel={episode.category}
          className="hs-card-img"
        />
        <span
          className="tag-btn position-absolute top-0 start-0 m-3 fs-xs"
          style={{ padding: '6px 14px' }}
        >
          {episode.category}
        </span>
        {episode.isUpcoming && (
          <span
            className="position-absolute top-0 end-0 m-3 fs-xs fw-semibold px-3 py-1 rounded-pill"
            style={{
              background: 'rgb(var(--primary-1))',
              color: 'rgb(var(--n900))',
            }}
          >
            Upcoming
          </span>
        )}
      </Link>

      <div className="card-top d-between gap-4 mb-4 flex-wrap">
        <div className="d-flex align-items-center gap-4 flex-wrap">
          <Link
            to={`/guests/${episode.guestSlug}`}
            className="d-flex align-items-center gap-2 fs-sm tcn-0 link-text"
          >
            <i className="ti ti-microphone tcp-1" aria-hidden="true" />
            <span>{episode.guestName}</span>
          </Link>

          {episode.duration && (
            <span className="d-flex align-items-center gap-2 fs-sm tcn-40">
              <i className="ti ti-clock tcp-1" aria-hidden="true" />
              <span>{episode.duration}</span>
            </span>
          )}

          {episode.views && (
            <span className="d-flex align-items-center gap-2 fs-sm tcn-40">
              <i className="ti ti-eye tcp-1" aria-hidden="true" />
              <span>{episode.views}</span>
            </span>
          )}
        </div>

        <img
          src={DECORATIVES.TRACK_CARD}
          alt=""
          className="d-none d-sm-block"
          style={{ height: '28px', width: 'auto' }}
        />
      </div>

      <Link to={`/episodes/${episode.slug}`} className="link-text mb-3">
        <h3 className="fs-four fw-semibold">{episode.title}</h3>
      </Link>

      <p className="fs-sm fw-normal tcn-40 flex-grow-1 mb-6">{episode.summary}</p>

      <div className="d-between flex-wrap gap-4 pt-4 bt-2 mt-auto">
        <div className="d-flex align-items-center gap-3 flex-wrap">
          <Link to={`/episodes/${episode.slug}`} className="bttn-1">
            <span className="text-nowrap fw-semibold">
              {episode.isUpcoming ? 'Preview' : 'View Episode'}
            </span>
            <span className="icon icon-right">
              <i className="ti ti-player-play" aria-hidden="true" />
            </span>
          </Link>

          {!episode.isUpcoming && (
            <a
              href={episode.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="fs-sm tcp-1 fw-medium d-inline-flex align-items-center gap-1"
            >
              <span>YouTube</span>
              <i className="ti ti-arrow-up-right" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
