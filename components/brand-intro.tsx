"use client";

import { useEffect, useState } from "react";

export function BrandIntro() {
  const [leaving, setLeaving] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const leave = window.setTimeout(() => setLeaving(true), 1950);
    const remove = window.setTimeout(() => setVisible(false), 2500);
    return () => {
      window.clearTimeout(leave);
      window.clearTimeout(remove);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`brand-intro${leaving ? " brand-intro-leaving" : ""}`}
      aria-label="Isuzu Motors"
      role="status"
    >
      <div className="brand-intro-content">
        <img
          src="/media/isuzu-logo-intro.webp?v=20261129-red"
          alt="Isuzu"
          fetchPriority="high"
        />
        <span className="brand-intro-spinner" aria-label="Loading" />
      </div>
      <style jsx>{`
        .brand-intro {
          position: fixed;
          inset: 0;
          z-index: 2147483000;
          display: grid;
          place-items: center;
          overflow: hidden;
          background: #000;
          opacity: 1;
          visibility: visible;
          transition: opacity .48s ease, visibility .48s ease;
        }
        .brand-intro-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: clamp(22px, 4vh, 32px);
          width: 100%;
          padding: 24px;
        }
        .brand-intro img {
          display: block;
          width: min(90vw, 1050px);
          max-height: 42vh;
          height: auto;
          object-fit: contain;
          opacity: 0;
          transform: translateY(8px) scale(.985);
          animation: brandLogoIn .62s cubic-bezier(.2,.75,.25,1) .08s forwards;
        }
        .brand-intro-spinner {
          display: block;
          width: 25px;
          height: 25px;
          border: 2px solid rgba(255, 255, 255, .22);
          border-top-color: #f20d18;
          border-right-color: rgba(255, 255, 255, .75);
          border-radius: 50%;
          animation: brandSpin .78s linear infinite, brandSpinnerIn .35s ease .35s both;
        }
        .brand-intro-leaving {
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
        }
        @keyframes brandLogoIn {
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes brandSpin { to { transform: rotate(360deg); } }
        @keyframes brandSpinnerIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @media (max-width: 600px) {
          .brand-intro img { width: min(90vw, 900px); max-height: 46vh; }
          .brand-intro-content { gap: 24px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .brand-intro img {
            animation: none;
            opacity: 1;
            transform: none;
          }
          .brand-intro-spinner { animation: none; opacity: 1; }
          .brand-intro { transition: none; }
        }
      `}</style>
    </div>
  );
}
