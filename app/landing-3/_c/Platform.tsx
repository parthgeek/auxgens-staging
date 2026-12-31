"use client";

import { useEffect, useRef, useState } from "react";
import { PiPauseFill, PiPlayFill, PiSpeakerHighFill, PiSpeakerSlashFill } from "react-icons/pi";
import Frameworks from "./Frameworks";
import { Eyebrow, Lines, Reveal } from "./ui";

/** CISOPrime film. Plays muted while on screen; sound is the visitor's choice. */
export default function Platform() {
  const video = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) userPaused.current = true;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) el.pause();
        else if (!userPaused.current) el.play().catch(() => {});
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const togglePlay = () => {
    const el = video.current;
    if (!el) return;
    userPaused.current = !el.paused;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  const toggleSound = () => {
    const el = video.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
    if (!el.muted) {
      // the narration only makes sense from the start
      el.currentTime = 0;
      userPaused.current = false;
      el.play().catch(() => {});
    }
  };

  return (
    <section className="ax-section ax-platform" id="platform">
      <div className="ax-wrap ax-center-head">
        <Reveal y={14}>
          <Eyebrow tone="dark">Auxgens brings CISOPrime</Eyebrow>
        </Reveal>
        <h2 className="ax-h2">
          <Lines
            lines={[
              <>Prove posture. Pass&nbsp;audits.</>,
              <span className="ax-grad" key="g">
                Defend every decision.
              </span>,
            ]}
          />
        </h2>
        <Reveal delay={0.15}>
          <p className="ax-lead">
            A cyber and AI risk governance and assurance platform that connects existing security investments to
            executive decisions, clear accountability and evidence.
          </p>
        </Reveal>
      </div>

      <div className="ax-wrap">
        <div className="ax-film">
          <video
            ref={video}
            src="/videos/cisoprime.mp4"
            poster="/videos/cisoprime.jpg"
            width={1600}
            height={900}
            muted
            loop
            playsInline
            preload="none"
            aria-label="CISOPrime overview film"
            onClick={togglePlay}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
          <div className="ax-film-controls">
            <button type="button" onClick={togglePlay} aria-label={playing ? "Pause video" : "Play video"}>
              {playing ? <PiPauseFill aria-hidden="true" /> : <PiPlayFill aria-hidden="true" />}
            </button>
            <button type="button" onClick={toggleSound}>
              {muted ? <PiSpeakerSlashFill aria-hidden="true" /> : <PiSpeakerHighFill aria-hidden="true" />}
              {muted ? "Play with sound" : "Mute"}
            </button>
          </div>
        </div>
        <Frameworks />
      </div>
    </section>
  );
}
