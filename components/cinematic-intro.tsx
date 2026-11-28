"use client";

import { useEffect, useRef, useState } from "react";

export function CinematicIntro() {
  // Keep the opaque cover in the initial server render to prevent a homepage flash.
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const finish = () => setLeaving(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      return;
    }

    const video = videoRef.current;
    if (video) {
      video.muted = true;
      const playback = video.play();
      if (playback && typeof playback.catch === "function") playback.catch(finish);
    }

    const fallback = window.setTimeout(finish, 6800);
    return () => window.clearTimeout(fallback);
  }, []);

  useEffect(() => {
    if (!leaving) return;
    const timeout = window.setTimeout(() => setVisible(false), 650);
    return () => window.clearTimeout(timeout);
  }, [leaving]);

  if (!visible) return null;

  return (
    <>
      <style>{`
        .isuzu-cinematic-intro{position:fixed;inset:0;width:100%;height:100%;height:100dvh;z-index:2147483000;overflow:hidden;background:#000;color:#fff;isolation:isolate;opacity:1;visibility:visible}
        .isuzu-cinematic-intro.is-leaving{animation:isuzuIntroOut .65s ease-in both;pointer-events:none}
        .isuzu-cinematic-intro video{position:absolute;left:50%;top:50%;display:block;width:100vw;height:100%;max-width:none;max-height:none;transform:translate(-50%,-50%);object-fit:contain;object-position:center;background:#000;border:0;border-radius:0;box-shadow:none;outline:0}
        .isuzu-intro-loader{position:absolute;left:50%;bottom:max(25px,env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;align-items:center;gap:12px;padding:10px 15px;border:1px solid rgba(255,255,255,.14);border-radius:999px;background:rgba(5,7,9,.72);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 8px 30px rgba(0,0,0,.4);white-space:nowrap}
        .isuzu-loader-orbit{position:relative;width:23px;height:23px;flex:0 0 23px;border:1px solid rgba(255,255,255,.16);border-radius:50%;animation:isuzuOrbit 1.6s linear infinite}
        .isuzu-loader-orbit:before{content:"";position:absolute;inset:-1px;border:2px solid transparent;border-top-color:#ed252d;border-right-color:rgba(237,37,45,.35);border-radius:50%}
        .isuzu-loader-orbit:after{content:"";position:absolute;width:4px;height:4px;top:1px;left:3px;border-radius:50%;background:#fff;box-shadow:0 0 9px #ed252d}
        .isuzu-loader-copy{display:flex;flex-direction:column;gap:4px}
        .isuzu-loader-title{font:700 8px/1.2 Arial,sans-serif;letter-spacing:.2em;color:rgba(255,255,255,.92)}
        .isuzu-loader-subtitle{font:500 7px/1.2 Arial,sans-serif;letter-spacing:.16em;color:rgba(255,255,255,.48)}
        .isuzu-loader-equalizer{display:flex;align-items:center;gap:2px;height:15px;margin-left:3px}
        .isuzu-loader-equalizer i{display:block;width:2px;height:5px;border-radius:2px;background:#e3262e;animation:isuzuBars .75s ease-in-out infinite alternate}
        .isuzu-loader-equalizer i:nth-child(2){animation-delay:.15s}
        .isuzu-loader-equalizer i:nth-child(3){animation-delay:.3s}
        .isuzu-loader-equalizer i:nth-child(4){animation-delay:.45s}
        @keyframes isuzuIntroOut{to{opacity:0;visibility:hidden}}
        @keyframes isuzuOrbit{to{transform:rotate(360deg)}}
        @keyframes isuzuBars{from{height:4px;opacity:.55}to{height:14px;opacity:1}}
        @media(max-width:380px){.isuzu-intro-loader{gap:9px;padding:9px 12px}.isuzu-loader-title{font-size:7px}.isuzu-loader-subtitle{font-size:6px}}
        @media(prefers-reduced-motion:reduce){.isuzu-cinematic-intro{display:none}}
      `}</style>
      <div className={"isuzu-cinematic-intro" + (leaving ? " is-leaving" : "")} role="dialog" aria-label="Isuzu Motors introduction">
        <video
          ref={videoRef}
          src="/media/isuzu-cinematic-intro.mp4"
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={finish}
          aria-hidden="true"
        />
        <div className="isuzu-intro-loader" aria-label="Loading Isuzu Motors">
          <span className="isuzu-loader-orbit" aria-hidden="true" />
          <span className="isuzu-loader-copy">
            <span className="isuzu-loader-title">PREPARING YOUR DRIVE</span>
            <span className="isuzu-loader-subtitle">ISUZU MOTORS · EAST AFRICA</span>
          </span>
          <span className="isuzu-loader-equalizer" aria-hidden="true"><i /><i /><i /><i /></span>
        </div>
      </div>
    </>
  );
}
