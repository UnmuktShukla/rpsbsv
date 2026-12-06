"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Volume2, VolumeX } from "lucide-react";

// A small phone-shaped card that plays a random video from the school's YouTube channel,
// muted and looping, like a window into the campus. It loads only when scrolled into view,
// pauses when scrolled away, and waits for a tap if the visitor prefers reduced motion.

type Props = { ids: string[]; slot?: number; className?: string; label?: string };

// One shuffle per page visit, shared by every card, so cards side by side never repeat a video
let shuffled: { key: string; order: string[] } | null = null;
function pick(ids: string[], slot?: number): string {
  if (slot === undefined) return ids[Math.floor(Math.random() * ids.length)];
  const key = ids.join();
  if (shuffled?.key !== key) {
    const order = [...ids];
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    shuffled = { key, order };
  }
  return shuffled.order[slot % shuffled.order.length];
}

export default function ChannelShort({ ids, slot, className = "", label = "A video from our YouTube channel" }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const inViewRef = useRef(false);
  const command = (func: string, args: unknown[] = []) =>
    frameRef.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args }), "*");
  const [videoId, setVideoId] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  // The thumbnail stays in view until YouTube reports the video is actually playing,
  // so slow connections see a picture instead of a black box
  const [rolling, setRolling] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const onMessage = (e: MessageEvent) => {
      if (e.source !== frameRef.current?.contentWindow || typeof e.data !== "string") return;
      try {
        const msg = JSON.parse(e.data);
        const state = msg?.info?.playerState ?? (msg?.event === "onStateChange" ? msg.info : undefined);
        if (state === 1) setRolling(true);
        // YouTube's own loop is unreliable on phones, so start finished videos again ourselves
        if (state === 0 && inViewRef.current) {
          command("seekTo", [0, true]);
          command("playVideo");
        }
      } catch {
        // not a player message
      }
    };
    window.addEventListener("message", onMessage);
    // Browsers pause video in background tabs; carry on when the visitor comes back
    const onVisible = () => {
      if (document.visibilityState === "visible" && inViewRef.current) command("playVideo");
    };
    document.addEventListener("visibilitychange", onVisible);
    // If the player never reports in, show it anyway rather than hide it for good
    const fallback = setTimeout(() => setRolling(true), 10000);
    return () => {
      window.removeEventListener("message", onMessage);
      document.removeEventListener("visibilitychange", onVisible);
      clearTimeout(fallback);
    };
  }, [playing]);

  // Ask the player to report its state (YouTube's iframe API handshake)
  const listen = () =>
    frameRef.current?.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: videoId }), "*");


  useEffect(() => {
    const box = boxRef.current;
    if (!box || ids.length === 0) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let started = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        if (entry.isIntersecting && !started) {
          // A different video on each visit
          started = true;
          setVideoId(pick(ids, slot));
          if (!calm) setPlaying(true);
        } else if (started) {
          command(entry.isIntersecting ? "playVideo" : "pauseVideo");
        }
      },
      { rootMargin: "100px" },
    );
    io.observe(box);
    return () => io.disconnect();
  }, [ids, slot]);

  const toggleSound = () => {
    command(muted ? "unMute" : "mute");
    setMuted(!muted);
  };

  const src =
    videoId &&
    `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}` +
      `&controls=0&playsinline=1&rel=0&modestbranding=1&enablejsapi=1`;

  return (
    <div
      ref={boxRef}
      className={`relative aspect-[9/16] overflow-hidden rounded-2xl border-2 border-[#5e3536]/70 bg-[#2b2224] shadow-[0_8px_24px_rgba(0,0,0,0.35)] ${className}`}
      style={videoId ? { backgroundImage: `url(https://i.ytimg.com/vi/${videoId}/hqdefault.jpg)`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}
    >
      {playing && src ? (
        <>
          <iframe
            ref={frameRef}
            src={src}
            title={label}
            allow="autoplay; encrypted-media; picture-in-picture"
            onLoad={listen}
            // Taller than the card: the video fills the width, and YouTube's title bar and logo
            // land in the bands above and below it, which the card crops away
            className={`pointer-events-none absolute left-1/2 top-1/2 h-[150%] w-[calc(100%+2px)] -translate-x-1/2 -translate-y-1/2 border-0 transition-opacity duration-500 ${rolling ? "opacity-100" : "opacity-0"}`}
          />
          <button
            type="button"
            onClick={toggleSound}
            aria-label={muted ? "Turn sound on" : "Turn sound off"}
            className="absolute bottom-2 right-2 z-10 grid h-8 w-8 place-items-center rounded-full bg-black/55 text-white backdrop-blur-sm hover:bg-black/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7DF8C]"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </>
      ) : (
        videoId && (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play: ${label}`}
            className="absolute inset-0 grid place-items-center bg-black/25 text-white focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#F7DF8C]"
          >
            <span className="grid h-11 w-11 place-items-center rounded-full bg-[#8b282b]/90">
              <Play className="ml-0.5 h-5 w-5" fill="currentColor" />
            </span>
          </button>
        )
      )}
    </div>
  );
}
