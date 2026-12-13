import React, { useEffect, useRef } from 'react';
import { HERO_MEDIA_CONFIG } from '../data/brand';

export const HeroAmbientBackdrop: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId = 0;
    let time = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const drawFrame = () => {
      const parent = canvas.parentElement;
      const w = parent ? parent.clientWidth : 1200;
      const h = parent ? parent.clientHeight : 720;

      ctx.clearRect(0, 0, w, h);

      // Draw subtle flowing golden acoustic streams
      const streamCount = 5;
      for (let s = 0; s < streamCount; s++) {
        ctx.beginPath();
        const baseY = h * (0.28 + s * 0.11);
        const amp = 22 + s * 7;
        const freq = 0.0028 + s * 0.0005;
        const phase = time * (0.45 + s * 0.12) + s * 1.1;

        for (let x = 0; x <= w; x += 24) {
          const y =
            baseY +
            Math.sin(x * freq + phase) * amp +
            Math.cos(x * freq * 0.6 - phase * 0.7) * (amp * 0.4);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle =
          s % 2 === 0
            ? 'rgba(255, 179, 64, 0.16)'
            : 'rgba(255, 255, 255, 0.06)';
        ctx.lineWidth = s === 2 ? 1.8 : 1.1;
        ctx.stroke();
      }

      if (!prefersReducedMotion) {
        time += 0.016;
        animId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener('resize', resize);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div className="hs-hero-backdrop" aria-hidden="true">
      {HERO_MEDIA_CONFIG.videoUrl ? (
        <video
          className="hs-hero-video"
          autoPlay
          muted
          loop
          playsInline
          poster={HERO_MEDIA_CONFIG.posterUrl}
        >
          <source src={HERO_MEDIA_CONFIG.videoUrl} type="video/mp4" />
        </video>
      ) : (
        <div
          className="hs-hero-kenburns"
          style={{ backgroundImage: `url(${HERO_MEDIA_CONFIG.posterUrl})` }}
        />
      )}

      <canvas ref={canvasRef} className="hs-hero-canvas" />
      <div className="hs-hero-scrim" />
    </div>
  );
};
