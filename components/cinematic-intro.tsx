"use client";

import { useEffect, useRef, useState } from "react";

const INTRO_KEY = "isuzu-cinematic-intro-seen";

export function CinematicIntro() {
  // Render the cover immediately so the homepage never flashes in first.
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const finish = () => setLeaving(true);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(INTRO_KEY)) {
        setVisible(false);
        return;
      }
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {}

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      return;
    }

    const video = videoRef.current;
    if (video) {
      const playback = video.play();
      if (playback && typeof playback.catch === "function") playback.catch(finish);
    }

    const fallback = window.setTimeout(finish, 7200);
    return () => window.clearTimeout(fallback);
  }, []);

  useEffect(() => {
    if (!leaving) return;
    const timeout = window.setTimeout(() => setVisible(false), 700);
    return () => window.clearTimeout(timeout);
  }, [leaving]);

  if (!visible) return null;

  return (
    <>
      <style>{`
        .isuzu-cinematic-intro{position:fixed;inset:0;width:100vw;height:100svh;height:100dvh;z-index:2147483000;overflow:hidden;background:#020304;color:#fff;isolation:isolate;animation:isuzuIntroIn .35s ease-out both}
        .isuzu-cinematic-intro.is-leaving{animation:isuzuIntroOut .7s cubic-bezier(.7,0,.2,1) both;pointer-events:none}
        .isuzu-cinematic-intro video{position:absolute;inset:0;display:block;width:100%;height:100%;max-width:none;max-height:none;object-fit:cover;object-position:center;background:#020304;border:0;border-radius:0;box-shadow:none;outline:0}
        .isuzu-intro-vignette{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(0,0,0,.38),transparent 28%,transparent 65%,rgba(0,0,0,.62)),radial-gradient(ellipse at center,transparent 35%,rgba(0,0,0,.32) 100%)}
        .isuzu-intro-brand{position:absolute;top:clamp(24px,5vw,54px);left:clamp(24px,5vw,64px);font:800 11px/1.5 Manrope,Arial,sans-serif;letter-spacing:.28em;color:rgba(255,255,255,.9);text-shadow:0 2px 18px #000}
        .isuzu-intro-brand span{display:block;color:#ef2930;font-size:8px;letter-spacing:.34em;margin-top:5px}
        .isuzu-intro-loader{position:absolute;left:50%;bottom:clamp(28px,6vh,58px);transform:translateX(-50%);width:min(230px,62vw);display:flex;flex-direction:column;align-items:center;gap:13px;text-shadow:0 2px 12px #000}
        .isuzu-intro-loader-top{display:flex;align-items:center;gap:10px;font:700 8px Manrope,Arial,sans-serif;letter-spacing:.24em;color:rgba(255,255,255,.86);white-space:nowrap}
        .isuzu-intro-spinner{width:13px;height:13px;border:1px solid rgba(255,255,255,.35);border-top-color:#ed242b;border-right-color:#ed242b;border-radius:50%;animation:isuzuSpin .8s linear infinite;box-shadow:0 0 14px rgba(237,36,43,.35)}
        .isuzu-intro-track{height:2px;width:100%;overflow:hidden;background:rgba(255,255,255,.24);box-shadow:0 0 12px #0008}
        .isuzu-intro-track span{display:block;height:100%;width:100%;background:linear-gradient(90deg,#a80d13,#ff343b,#fff);transform-origin:left;animation:isuzuLoad 5.3s cubic-bezier(.18,.72,.25,1) both;box-shadow:0 0 12px #ed242b}
        .isuzu-intro-loader small{font:500 7px Manrope,Arial,sans-serif;letter-spacing:.22em;color:rgba(255,255,255,.58)}
        @keyframes isuzuIntroIn{from{opacity:0}to{opacity:1}}
        @keyframes isuzuIntroOut{to{opacity:0;visibility:hidden}}
        @keyframes isuzuSpin{to{transform:rotate(360deg)}}
        @keyframes isuzuLoad{from{transform:scaleX(0)}to{transform:scaleX(1)}}
        @media(prefers-reduced-motion:reduce){.isuzu-cinematic-intro{display:none}}
      `}</style>
      <div className={"isuzu-cinematic-intro" + (leaving ? " is-leaving" : "")} role="dialog" aria-label="Isuzu Motors cinematic introduction">
        <video ref={videoRef} src="/media/isuzu-cinematic-intro.mp4" autoPlay muted playsInline preload="auto" onEnded={finish} aria-hidden="true" />
        <div className="isuzu-intro-vignette" />
        <div className="isuzu-intro-brand">ISUZU MOTORS<span>EAST AFRICA</span></div>
        <div className="isuzu-intro-loader" aria-label="Loading">
          <div className="isuzu-intro-loader-top"><i className="isuzu-intro-spinner" /> INITIALIZING EXPERIENCE</div>
          <div className="isuzu-intro-track"><span /></div>
          <small>ISUZU MOTORS · EST. IN MOTION</small>
        </div>
      </div>
    </>
  );
}
