"use client";

import { useEffect, useState } from "react";

export function BrandIntro() {
  const [mounted, setMounted] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Decode the logo before revealing it. Inline opacity prevents any
    // pre-hydration browser paint from flashing the image.
    let cancelled = false;
    const logo = new Image();
    logo.src = "/media/isuzu-logo-red.webp?v=20261129-red";
    const reveal = () => {
      if (!cancelled) setMounted(true);
    };
    if (logo.complete) {
      logo.decode().catch(() => undefined).then(reveal);
    } else {
      logo.onload = () => logo.decode().catch(() => undefined).then(reveal);
      logo.onerror = reveal;
    }

    const leave = window.setTimeout(() => setLeaving(true), 2350);
    const remove = window.setTimeout(() => setVisible(false), 2850);
    return () => {
      cancelled = true;
      logo.onload = null;
      logo.onerror = null;
      window.clearTimeout(leave);
      window.clearTimeout(remove);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`brand-intro${mounted ? " brand-intro-ready" : ""}${leaving ? " brand-intro-leaving" : ""}`}
      aria-label="Isuzu Motors"
      role="status"
      aria-live="polite"
    >
      <div className="brand-intro-content">
        <img
          src="/media/isuzu-logo-red.webp?v=20261129-red"
          alt="Isuzu"
          fetchPriority="high"
          draggable={false}
          style={{ opacity: mounted ? 1 : 0 }}
        />
        <div className="brand-loader" aria-label="Loading">
          <span className="loader-halo" />
          <span className="loader-ring loader-ring-outer" />
          <span className="loader-ring loader-ring-inner" />
          <span className="loader-core" />
          <span className="loader-orbit loader-orbit-one"><i /></span>
          <span className="loader-orbit loader-orbit-two"><i /></span>
        </div>
        <div className="brand-loading-caption">
          <span>PREPARING YOUR EXPERIENCE</span>
          <span className="loading-progress"><i /></span>
        </div>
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
          transition: opacity .42s ease, visibility .42s ease;
        }
        .brand-intro-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 22px;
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
          transform: translateY(7px) scale(.99);
          will-change: opacity, transform;
        }
        .brand-intro-ready img {
          animation: brandLogoIn .58s cubic-bezier(.2,.75,.25,1) both;
        }
        .brand-loader {
          position: relative;
          width: 58px;
          height: 58px;
          display: grid;
          place-items: center;
          opacity: 0;
          transform: scale(.8);
        }
        .brand-intro-ready .brand-loader {
          animation: loaderReveal .45s ease .18s forwards;
        }
        .loader-halo {
          position: absolute;
          inset: -12px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(242,13,24,.2), rgba(242,13,24,0) 68%);
          animation: haloPulse 1.5s ease-in-out infinite;
        }
        .loader-ring {
          position: absolute;
          border-radius: 50%;
          box-sizing: border-box;
        }
        .loader-ring-outer {
          inset: 1px;
          border: 1.5px solid rgba(255,255,255,.16);
          border-top-color: #f20d18;
          border-right-color: rgba(242,13,24,.75);
          animation: ringSpin .95s cubic-bezier(.55,.1,.35,.9) infinite;
        }
        .loader-ring-inner {
          inset: 9px;
          border: 1px solid rgba(255,255,255,.12);
          border-bottom-color: rgba(255,255,255,.9);
          border-left-color: #f20d18;
          animation: ringSpinReverse 1.35s linear infinite;
        }
        .loader-core {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #ff2630;
          box-shadow: 0 0 8px #f20d18, 0 0 19px rgba(242,13,24,.9);
          animation: corePulse .85s ease-in-out infinite alternate;
        }
        .loader-orbit {
          position: absolute;
          inset: -5px;
          border-radius: 50%;
          animation: ringSpin 1.8s linear infinite;
        }
        .loader-orbit i {
          position: absolute;
          top: 3px;
          left: 50%;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: #fff;
          box-shadow: 0 0 7px #fff, 0 0 12px #f20d18;
        }
        .loader-orbit-two {
          inset: 6px;
          animation-duration: 1.15s;
          animation-direction: reverse;
        }
        .loader-orbit-two i {
          top: auto;
          bottom: 0;
          width: 3px;
          height: 3px;
          background: #f20d18;
        }
        .brand-loading-caption {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 9px;
          opacity: 0;
          color: rgba(255,255,255,.56);
          font: 500 9px/1.2 Arial, sans-serif;
          letter-spacing: .24em;
        }
        .brand-intro-ready .brand-loading-caption {
          animation: captionIn .4s ease .3s forwards;
        }
        .loading-progress {
          position: relative;
          display: block;
          width: 104px;
          height: 2px;
          overflow: hidden;
          border-radius: 4px;
          background: rgba(255,255,255,.13);
        }
        .loading-progress i {
          position: absolute;
          inset: 0 auto 0 -45%;
          width: 42%;
          border-radius: inherit;
          background: linear-gradient(90deg, transparent, #f20d18, #fff);
          box-shadow: 0 0 8px rgba(242,13,24,.8);
          animation: progressSweep .95s ease-in-out infinite;
        }
        .brand-intro-leaving {
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
        }
        @keyframes brandLogoIn {
          from { opacity: 0; transform: translateY(7px) scale(.99); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes loaderReveal { to { opacity: 1; transform: scale(1); } }
        @keyframes ringSpin { to { transform: rotate(360deg); } }
        @keyframes ringSpinReverse { to { transform: rotate(-360deg); } }
        @keyframes haloPulse { 50% { opacity: .48; transform: scale(1.18); } }
        @keyframes corePulse { to { transform: scale(1.45); opacity: .72; } }
        @keyframes captionIn { to { opacity: 1; } }
        @keyframes progressSweep { to { transform: translateX(350%); } }
        @media (max-width: 600px) {
          .brand-intro img { width: min(90vw, 900px); max-height: 46vh; }
          .brand-intro-content { gap: 20px; }
          .brand-loader { width: 54px; height: 54px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .brand-intro-ready img,
          .brand-intro-ready .brand-loader,
          .brand-intro-ready .brand-loading-caption,
          .loader-halo, .loader-ring-outer, .loader-ring-inner,
          .loader-core, .loader-orbit, .loading-progress i {
            animation: none !important;
          }
          .brand-intro img, .brand-loader, .brand-loading-caption {
            opacity: 1;
            transform: none;
          }
          .brand-intro { transition: none; }
        }
      `}</style>
    </div>
  );
}
