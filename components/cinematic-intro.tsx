"use client";

import { useEffect, useRef, useState } from "react";

export function CinematicIntro() {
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
    const timeout = window.setTimeout(() => setVisible(false), 800);
    return () => window.clearTimeout(timeout);
  }, [leaving]);

  if (!visible) return null;

  return (
    <>
      <style>{`
        .isuzu-cinematic-intro{position:fixed;inset:0;width:100%;height:100%;height:100dvh;z-index:2147483000;overflow:hidden;background:#050608;color:#fff;isolation:isolate;opacity:1;visibility:visible}
        .isuzu-cinematic-intro.is-leaving{animation:isuzuIntroOut .8s cubic-bezier(.7,0,.2,1) both;pointer-events:none}
        .isuzu-intro-ambient{position:absolute;inset:-16%;width:132%;height:132%;object-fit:contain;filter:blur(58px) saturate(1.8) brightness(.9);opacity:.95;transform:scale(1.18);-webkit-mask-image:radial-gradient(ellipse 57% 44% at 50% 48%,transparent 48%,rgba(0,0,0,.2) 61%,rgba(0,0,0,.82) 78%,#000 100%);mask-image:radial-gradient(ellipse 57% 44% at 50% 48%,transparent 48%,rgba(0,0,0,.2) 61%,rgba(0,0,0,.82) 78%,#000 100%)}
        .isuzu-intro-vignette{position:absolute;inset:0;background:radial-gradient(ellipse 58% 46% at 50% 48%,transparent 38%,rgba(5,6,8,.08) 57%,rgba(5,6,8,.42) 100%),linear-gradient(180deg,rgba(5,6,8,.10),transparent 28%,transparent 72%,rgba(5,6,8,.32));}
        .isuzu-intro-glow{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 32% 18% at 50% 4%,rgba(220,228,240,.22),transparent 100%),radial-gradient(ellipse 32% 18% at 50% 96%,rgba(215,25,32,.22),transparent 100%),radial-gradient(ellipse 18% 54% at 0% 50%,rgba(215,25,32,.24),transparent 100%),radial-gradient(ellipse 18% 54% at 100% 50%,rgba(174,190,210,.22),transparent 100%);mix-blend-mode:screen;filter:blur(18px);animation:isuzuGlow 5s ease-in-out infinite alternate}
        .isuzu-intro-main{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:center;mix-blend-mode:screen;filter:contrast(1.08) brightness(1.06);background:transparent;border:0;border-radius:0;box-shadow:none;outline:0}
        .isuzu-intro-loader-wrap{position:absolute;left:50%;bottom:max(34px,env(safe-area-inset-bottom));transform:translateX(-50%);width:min(490px,calc(100% - 38px));}
        .isuzu-intro-loader{position:relative;display:grid;grid-template-columns:64px minmax(0,1fr);align-items:center;gap:18px;padding:19px 22px 17px;border:1px solid rgba(255,255,255,.23);border-radius:18px;background:linear-gradient(120deg,rgba(20,23,28,.82),rgba(8,10,13,.66));box-shadow:0 22px 70px rgba(0,0,0,.48),inset 0 1px rgba(255,255,255,.16),0 0 45px rgba(218,224,236,.08);backdrop-filter:blur(24px) saturate(145%);-webkit-backdrop-filter:blur(24px) saturate(145%);overflow:hidden}
        .isuzu-intro-loader:before{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(110deg,rgba(255,255,255,.08),transparent 38%,rgba(255,255,255,.035) 75%,rgba(255,255,255,.08))}
        .isuzu-loader-emblem{position:relative;width:58px;height:58px;border:1px solid rgba(255,255,255,.2);border-radius:50%;display:grid;place-items:center;box-shadow:0 0 28px rgba(215,25,32,.16),inset 0 0 18px rgba(255,255,255,.07)}
        .isuzu-loader-emblem:before,.isuzu-loader-emblem:after{content:"";position:absolute;inset:-5px;border:1px solid transparent;border-top-color:#e3232b;border-right-color:rgba(227,35,43,.35);border-radius:50%;animation:isuzuOrbit 2.8s linear infinite}
        .isuzu-loader-emblem:after{inset:5px;border-top-color:rgba(255,255,255,.8);border-right-color:transparent;animation-duration:1.8s;animation-direction:reverse}
        .isuzu-loader-emblem span{font:900 13px/1 Arial,sans-serif;letter-spacing:-.08em;color:#fff;text-shadow:0 0 14px rgba(255,255,255,.5)}
        .isuzu-loader-content{position:relative;min-width:0}
        .isuzu-loader-overline{font:700 8px/1.2 Arial,sans-serif;letter-spacing:.25em;color:#ed555a;margin-bottom:7px}
        .isuzu-loader-heading{font:800 clamp(13px,2.6vw,16px)/1.2 Arial,sans-serif;letter-spacing:.13em;color:#fff;white-space:nowrap}
        .isuzu-loader-meta{display:flex;justify-content:space-between;gap:12px;margin-top:7px;font:500 8px/1.2 Arial,sans-serif;letter-spacing:.14em;color:rgba(255,255,255,.55)}
        .isuzu-loader-track{height:2px;margin-top:13px;background:rgba(255,255,255,.15);overflow:hidden;border-radius:4px}
        .isuzu-loader-track span{display:block;width:38%;height:100%;background:linear-gradient(90deg,transparent,#e3262e,#fff);box-shadow:0 0 12px #e3262e;animation:isuzuTrack 2.1s cubic-bezier(.65,0,.35,1) infinite}
        @keyframes isuzuIntroOut{to{opacity:0;visibility:hidden}}
        @keyframes isuzuOrbit{to{transform:rotate(360deg)}}
        @keyframes isuzuGlow{from{opacity:.65;transform:scale(1)}to{opacity:1;transform:scale(1.04)}}
        @keyframes isuzuTrack{0%{transform:translateX(-110%)}100%{transform:translateX(280%)}}
        @media(max-width:480px){.isuzu-intro-ambient{filter:blur(42px) saturate(1.8) brightness(.9);-webkit-mask-image:radial-gradient(ellipse 66% 37% at 50% 49%,transparent 45%,rgba(0,0,0,.24) 60%,rgba(0,0,0,.86) 79%,#000 100%);mask-image:radial-gradient(ellipse 66% 37% at 50% 49%,transparent 45%,rgba(0,0,0,.24) 60%,rgba(0,0,0,.86) 79%,#000 100%)}.isuzu-intro-loader-wrap{bottom:max(28px,env(safe-area-inset-bottom));width:calc(100% - 28px)}.isuzu-intro-loader{grid-template-columns:52px minmax(0,1fr);gap:13px;padding:16px 15px 14px;border-radius:15px}.isuzu-loader-emblem{width:49px;height:49px}.isuzu-loader-heading{font-size:12px;letter-spacing:.1em}.isuzu-loader-overline{font-size:7px}.isuzu-loader-meta{font-size:7px;letter-spacing:.1em}}
        @media(prefers-reduced-motion:reduce){.isuzu-cinematic-intro{display:none}}
      `}</style>
      <div className={"isuzu-cinematic-intro" + (leaving ? " is-leaving" : "")} role="dialog" aria-label="Isuzu Motors introduction">
        <video className="isuzu-intro-ambient" src="/media/isuzu-cinematic-intro.mp4" autoPlay muted playsInline loop preload="auto" aria-hidden="true" />
        <div className="isuzu-intro-glow" aria-hidden="true" />
        <div className="isuzu-intro-vignette" aria-hidden="true" />
        <video
          ref={videoRef}
          className="isuzu-intro-main"
          src="/media/isuzu-cinematic-intro.mp4"
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={finish}
          aria-hidden="true"
        />
        <div className="isuzu-intro-loader-wrap" aria-label="Loading Isuzu Motors">
          <div className="isuzu-intro-loader">
            <div className="isuzu-loader-emblem" aria-hidden="true"><span>ISUZU</span></div>
            <div className="isuzu-loader-content">
              <div className="isuzu-loader-overline">ISUZU MOTORS · EAST AFRICA</div>
              <div className="isuzu-loader-heading">YOUR JOURNEY STARTS HERE</div>
              <div className="isuzu-loader-meta"><span>PREPARING YOUR EXPERIENCE</span><span>PLEASE WAIT</span></div>
              <div className="isuzu-loader-track" aria-hidden="true"><span /></div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
