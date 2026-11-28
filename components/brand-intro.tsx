"use client";

import { useEffect, useState } from "react";

export function BrandIntro() {
  const [leaving, setLeaving] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const leave = window.setTimeout(() => setLeaving(true), 1350);
    const remove = window.setTimeout(() => setVisible(false), 1850);
    return () => {
      window.clearTimeout(leave);
      window.clearTimeout(remove);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={`brand-intro${leaving ? " brand-intro-leaving" : ""}`} aria-label="Isuzu Motors">
      <img src="/media/isuzu-logo-intro.webp" alt="Isuzu" fetchPriority="high" />
      <style jsx>{`
        .brand-intro {
          position: fixed;
          inset: 0;
          z-index: 2147483000;
          display: grid;
          place-items: center;
          overflow: hidden;
          background: #fff;
          opacity: 1;
          visibility: visible;
          transition: opacity .5s ease, visibility .5s ease;
        }
        .brand-intro img {
          display: block;
          width: min(82vw, 980px);
          max-height: 42vh;
          height: auto;
          object-fit: contain;
          opacity: 0;
          transform: translateY(8px) scale(.985);
          animation: brandLogoIn .65s cubic-bezier(.2,.75,.25,1) .08s forwards;
        }
        .brand-intro-leaving { opacity: 0; visibility: hidden; pointer-events: none; }
        @keyframes brandLogoIn { to { opacity: 1; transform: translateY(0) scale(1); } }
        @media (max-width: 600px) {
          .brand-intro img { width: 88vw; max-height: 32vh; }
        }
        @media (prefers-reduced-motion: reduce) {
          .brand-intro img { animation: none; opacity: 1; transform: none; }
          .brand-intro { transition: none; }
        }
      `}</style>
    </div>
  );
}
