"use client";

import { useEffect, useRef, useState } from "react";

const INTRO_KEY = "isuzu-cinematic-intro-seen";

export function CinematicIntro() {
  // The opaque cover is server-rendered, preventing the page from flashing first.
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
        .isuzu-intro-progress{position:absolute;left:50%;bottom:max(22px,env(safe-area-inset-bottom));transform:translateX(-50%);width:min(180px,42vw);height:2px;background:rgba(255,255,255,.2);overflow:hidden}
        .isuzu-intro-progress span{display:block;width:100%;height:100%;background:#e3262e;transform:scaleX(0);transform-origin:left;animation:isuzuLoad 5.3s linear both}
        @keyframes isuzuIntroOut{to{opacity:0;visibility:hidden}}
        @keyframes isuzuLoad{to{transform:scaleX(1)}}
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
        <div className="isuzu-intro-progress" aria-hidden="true"><span /></div>
      </div>
    </>
  );
}
