"use client";

import { useEffect, useRef, useState } from "react";

const INTRO_KEY = "isuzu-cinematic-intro-seen";

export function CinematicIntro() {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const finish = () => setLeaving(true);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(INTRO_KEY)) return;
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {}
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setVisible(true);
  }, []);

  useEffect(() => {
    if (!visible || !videoRef.current) return;
    const playback = videoRef.current.play();
    if (playback && typeof playback.catch === "function") playback.catch(finish);
    const fallback = window.setTimeout(finish, 7600);
    return () => window.clearTimeout(fallback);
  }, [visible]);

  useEffect(() => {
    if (!leaving) return;
    const timeout = window.setTimeout(() => setVisible(false), 650);
    return () => window.clearTimeout(timeout);
  }, [leaving]);

  if (!visible) return null;

  return (
    <>
      <style>{`
        .isuzu-cinematic-intro{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;overflow:hidden;background:#030405;color:#fff;animation:isuzuIntroIn .45s ease-out both}
        .isuzu-cinematic-intro.is-leaving{animation:isuzuIntroOut .65s cubic-bezier(.7,0,.2,1) both;pointer-events:none}
        .isuzu-cinematic-intro video{width:100%;height:100%;object-fit:contain;background:#030405}
        .isuzu-intro-brand{position:absolute;top:clamp(22px,4vw,42px);left:clamp(22px,5vw,58px);font:700 10px/1.5 Manrope,Arial,sans-serif;letter-spacing:.24em;color:rgba(255,255,255,.7)}
        .isuzu-intro-brand span{display:block;color:#e31b23;font-size:8px;letter-spacing:.3em;margin-top:5px}
        .isuzu-intro-skip{position:absolute;bottom:clamp(24px,5vw,48px);left:50%;transform:translateX(-50%);border:1px solid rgba(255,255,255,.34);border-radius:999px;padding:11px 20px;background:rgba(255,255,255,.09);color:#fff;font:600 9px Manrope,Arial,sans-serif;letter-spacing:.18em;text-transform:uppercase;backdrop-filter:blur(18px);cursor:pointer;transition:background .2s,border-color .2s}
        .isuzu-intro-skip:hover{background:rgba(255,255,255,.18);border-color:rgba(255,255,255,.65)}
        @keyframes isuzuIntroIn{from{opacity:0}to{opacity:1}}
        @keyframes isuzuIntroOut{to{opacity:0;visibility:hidden}}
        @media(prefers-reduced-motion:reduce){.isuzu-cinematic-intro{display:none}}
      `}</style>
      <div className={"isuzu-cinematic-intro" + (leaving ? " is-leaving" : "")} role="dialog" aria-label="Isuzu Motors cinematic introduction">
        <video ref={videoRef} src="/media/isuzu-cinematic-intro.mp4" autoPlay muted playsInline preload="auto" onEnded={finish} aria-hidden="true" />
        <div className="isuzu-intro-brand">ISUZU MOTORS<span>EAST AFRICA</span></div>
        <button className="isuzu-intro-skip" type="button" onClick={finish}>Skip introduction <span aria-hidden="true">↗</span></button>
      </div>
    </>
  );
}
