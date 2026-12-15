import { useEffect, useRef, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FiChevronDown, FiPause, FiPlay, FiVolume2 } from "react-icons/fi";
import pitch from "../data/pitch.json";
import useInView from "../hooks/useInView";
import { WHATSAPP_URL } from "../site";

// Must match the breakpoint where .pitch-frame turns 16:9 (Tailwind's md).
const WIDE = "(min-width: 768px)";
const WEBM = 'video/webm; codecs="vp9, opus"';
// Share of the frame on screen that starts the silent preview, and below
// which it pauses until the visitor scrolls back.
const START = 0.6;
const STOP = 0.25;
const { base, duration, title, transcript } = pitch;

// The 30-second pitch.
//
// Before it plays it behaves like a project image: a halftone poster that
// resolves to colour on hover, focus or mid-screen. Nothing downloads yet.
//
// When most of it scrolls into view it plays silently with captions (browsers
// only allow sound after a click), pausing whenever it leaves the screen.
// "Play with sound" restarts it with the voiceover and the browser's own
// controls. Visitors who ask for reduced motion or less data, and browsers
// that refuse autoplay, get the poster and a play button instead.
//
// It ends on the real version of the call to action the film closes with.
const PitchVideo = () => {
  const [ref, inView, near] = useInView();
  const frameRef = useRef(null);
  const videoRef = useRef(null);
  const endActionRef = useRef(null);
  const focusAfter = useRef(null); // "video" | "end": where focus goes after the next state change
  // idle: the poster. loading: pressed play, waiting for frames.
  // preview: playing silently because it scrolled into view.
  // playing: with sound. ended: the closing actions. error: nothing plays.
  const [state, setState] = useState("idle");
  const [held, setHeld] = useState(false); // the visitor paused the preview
  const [caption, setCaption] = useState("");
  const live = useRef({ state, held });
  live.current = { state, held };
  const syncPreview = useRef(null);

  // As in ProjectCase: the colour spreads from where the pointer came in.
  const onEnter = (e) => {
    const frame = frameRef.current;
    if (!frame || e.pointerType === "touch") return;
    const r = frame.getBoundingClientRect();
    const pct = (v, size) => Math.min(100, Math.max(0, (v / size) * 100));
    frame.style.setProperty("--mx", `${pct(e.clientX - r.left, r.width)}%`);
    frame.style.setProperty("--my", `${pct(e.clientY - r.top, r.height)}%`);
  };

  // The silent preview: starts when most of the frame is on screen, pauses
  // when it leaves the screen or the tab is hidden, resumes on return.
  useEffect(() => {
    const frame = frameRef.current;
    const video = videoRef.current;
    if (!frame || !video || typeof IntersectionObserver === "undefined") return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      navigator.connection?.saveData
    ) {
      return;
    }
    let ratio = 0;
    let refused = false; // e.g. iOS Low Power Mode blocks autoplay

    const sync = () => {
      const { state, held } = live.current;
      const showing = ratio >= START && !document.hidden;
      if (state === "idle" && showing && !refused) {
        video.muted = true;
        video.play()?.catch((err) => {
          if (err?.name === "NotAllowedError") refused = true;
        });
      } else if (state === "preview") {
        if (showing && !held && video.paused) video.play()?.catch(() => {});
        if ((ratio < STOP || document.hidden) && !video.paused) video.pause();
      }
    };
    syncPreview.current = sync;
    const io = new IntersectionObserver(
      ([entry]) => {
        ratio = entry.intersectionRatio;
        sync();
      },
      { threshold: [0, STOP, START, 1] }
    );
    io.observe(frame);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      syncPreview.current = null;
    };
  }, []);

  // A preview that took a while to start may begin after the visitor has
  // scrolled on: check the screen again the moment it starts.
  useEffect(() => {
    if (state === "preview") syncPreview.current?.();
  }, [state]);

  // Captions for the silent preview, drawn by the page so they sit above its
  // controls. With sound, the browser's own caption menu takes over.
  useEffect(() => {
    const track = videoRef.current?.textTracks?.[0];
    if (!track) return;
    if (state !== "preview") {
      if (track.mode === "hidden") track.mode = "disabled";
      setCaption("");
      return;
    }
    track.mode = "hidden";
    const show = () =>
      setCaption(
        [...(track.activeCues || [])].map((cue) => cue.getCueAsHTML().textContent).join("\n")
      );
    show();
    track.addEventListener("cuechange", show);
    return () => track.removeEventListener("cuechange", show);
  }, [state]);

  // Keep keyboard and screen reader users where the action is: on the
  // player once it starts with sound, on the closing actions once it ends.
  useEffect(() => {
    if (state === "playing" && focusAfter.current === "video") {
      videoRef.current?.focus({ preventScroll: true });
    } else if (state === "ended" && focusAfter.current === "end") {
      endActionRef.current?.focus({ preventScroll: true });
    } else {
      return;
    }
    focusAfter.current = null;
  }, [state]);

  // Play with sound: from the poster, from the silent preview (back to the
  // start, so the voiceover is heard whole) or again from the end.
  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    // Every source already failed (missing file, or a format this browser can't play).
    if (video.networkState === video.NETWORK_NO_SOURCE) return setState("error");
    const from = live.current.state;
    focusAfter.current = "video";
    setHeld(false);
    setState(from === "idle" || from === "loading" ? "loading" : "playing");
    // The browser picked a <source> for the window's shape at page load. If
    // the window has since crossed the breakpoint, pick again now: on press,
    // never before, since reloading starts a download.
    const wide = window.matchMedia(WIDE).matches;
    if (video.currentSrc && video.paused && wide !== video.currentSrc.includes("/wide.")) {
      video.load();
    }
    video.muted = false;
    if (from === "preview" || video.ended) video.currentTime = 0;
    video.play()?.catch((err) => {
      // AbortError: something reloaded the video before it started.
      if (err?.name === "AbortError") return setState("idle");
      setState(video.error || err?.name === "NotSupportedError" ? "error" : "idle");
    });
  };

  const togglePreview = () => {
    const video = videoRef.current;
    if (!video) return;
    if (held) video.play()?.catch(() => {});
    else video.pause();
    setHeld(!held);
  };

  // When every <source> fails, the browser leaves play() waiting for another
  // one instead of rejecting it, so the last source's error is the signal.
  const fail = () => setState("error");

  const onEnded = () => {
    const video = videoRef.current;
    if (document.activeElement === video) focusAfter.current = "end";
    // Leave full screen so the closing actions are visible.
    if (document.fullscreenElement === video) document.exitFullscreen?.().catch(() => {});
    if (video?.webkitDisplayingFullscreen) video.webkitExitFullscreen?.();
    setState("ended");
  };

  const onTimeUpdate = (e) => {
    const video = e.currentTarget;
    const total = video.duration || duration;
    frameRef.current?.style.setProperty("--p", String(Math.min(1, video.currentTime / total)));
  };

  return (
    <figure className="m-0">
      <div ref={ref} data-inview={inView} onPointerEnter={onEnter} className="case">
        <div ref={frameRef} className="case-frame pitch-frame" data-state={state}>
          <video
            ref={videoRef}
            preload="none"
            playsInline
            controls={state === "playing"}
            onPlaying={(e) => setState(e.currentTarget.muted ? "preview" : "playing")}
            onEnded={onEnded}
            onError={fail}
            onTimeUpdate={onTimeUpdate}
            onClick={state === "preview" ? play : undefined}
            aria-label={title}
          >
            <source src={`${base}/wide.webm`} type={WEBM} media={WIDE} />
            <source src={`${base}/wide.mp4`} type="video/mp4" media={WIDE} />
            <source src={`${base}/tall.webm`} type={WEBM} />
            <source src={`${base}/tall.mp4`} type="video/mp4" onError={fail} />
            <track kind="captions" src={`${base}/captions.en.vtt`} srcLang="en" label="English" />
          </video>

          <div className="pitch-poster" aria-hidden="true">
            <div
              className="dots"
              style={
                near
                  ? {
                      "--dots-wide": `url(${base}/wide-dots.webp)`,
                      "--dots-ink-wide": `url(${base}/wide-dots-ink.webp)`,
                      "--dots-tall": `url(${base}/tall-dots.webp)`,
                      "--dots-ink-tall": `url(${base}/tall-dots-ink.webp)`,
                    }
                  : undefined
              }
            />
            <picture>
              <source media={WIDE} srcSet={`${base}/wide.webp`} width="1600" height="900" />
              <img src={`${base}/tall.webp`} alt="" width="900" height="1600" loading="lazy" decoding="async" />
            </picture>
          </div>

          {(state === "idle" || state === "loading") && (
            <button
              type="button"
              className="pitch-play"
              onClick={play}
              aria-label={`Play the pitch, ${duration} seconds, with sound`}
            >
              <span className="pill pill-primary">
                <FiPlay aria-hidden="true" />
                {state === "loading" ? "Loading…" : "Play the pitch"}
              </span>
            </button>
          )}

          {state === "preview" && (
            <>
              {caption && (
                <p className="pitch-caption" aria-hidden="true">
                  <span>{caption}</span>
                </p>
              )}
              <div className="pitch-controls">
                <button
                  type="button"
                  className="pill pill-primary"
                  onClick={play}
                  aria-label="Play with sound, from the start"
                >
                  <FiVolume2 aria-hidden="true" /> Play with sound
                </button>
                <button
                  type="button"
                  className="pitch-icon"
                  onClick={togglePreview}
                  aria-label={held ? "Resume the silent preview" : "Pause the silent preview"}
                >
                  {held ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}
                </button>
              </div>
              <div className="pitch-progress" aria-hidden="true" />
            </>
          )}

          {state === "error" && (
            <p className="pitch-note" role="status">
              This video won’t play in this browser. The transcript below has every word.
            </p>
          )}

          {state === "ended" && (
            <div className="pitch-end">
              <p className="display text-3xl md:text-5xl">
                Have something to <span className="accent">build</span>?
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <a
                  ref={endActionRef}
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill pill-primary"
                  aria-label="Chat on WhatsApp (opens in a new tab)"
                >
                  <FaWhatsapp size={18} aria-hidden="true" /> Chat on WhatsApp
                </a>
                <button type="button" className="pill pill-quiet" onClick={play}>
                  Watch again
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <figcaption className="mt-5">
        <details className="pitch-transcript">
          <summary className="textlink">
            Read the transcript <FiChevronDown aria-hidden="true" />
          </summary>
          <div className="measure mt-4 grid gap-3">
            {transcript.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </details>
      </figcaption>
    </figure>
  );
};

export default PitchVideo;
