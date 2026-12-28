import React, { useCallback, useEffect, useRef, useState } from "react";
import { Play, Pause, Volume2, VolumeX, Maximize2, PictureInPicture2 } from "lucide-react";
import { VSL_POSTER } from "./vslPoster";

interface VslPlayerProps {
  onCtaClick?: () => void;
  /** Video file to stream. Defaults to the main VSL. */
  src?: string;
  /** Poster frame shown before playback. Defaults to the main VSL poster. */
  poster?: string;
}

/** Main VSL streamed by the hero player. */
const VIDEO_SRC = "https://storage.googleapis.com/youtube34/VSL.mp4";

const formatTime = (secs: number) => {
  if (!Number.isFinite(secs) || secs < 0) return "0:00";
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
};

export const VslPlayer: React.FC<VslPlayerProps> = ({ src = VIDEO_SRC, poster = VSL_POSTER }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isScrubbing, setIsScrubbing] = useState(false);

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused || video.ended) {
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, []);

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  }, []);

  const seekTo = useCallback((clientX: number, element: HTMLElement) => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;
    const rect = element.getBoundingClientRect();
    const ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
    video.currentTime = ratio * video.duration;
    setCurrentTime(video.currentTime);
  }, []);

  // Keep local state in sync when the element changes outside of our handlers.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onEnded = () => setIsPlaying(false);
    const onTimeUpdate = () => {
      if (!isScrubbing) setCurrentTime(video.currentTime);
    };
    const onLoadedMetadata = () => setDuration(video.duration);
    const onVolumeChange = () => setIsMuted(video.muted);

    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    video.addEventListener("ended", onEnded);
    video.addEventListener("timeupdate", onTimeUpdate);
    video.addEventListener("loadedmetadata", onLoadedMetadata);
    video.addEventListener("durationchange", onLoadedMetadata);
    video.addEventListener("volumechange", onVolumeChange);

    if (video.readyState >= 1) setDuration(video.duration);

    return () => {
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("ended", onEnded);
      video.removeEventListener("timeupdate", onTimeUpdate);
      video.removeEventListener("loadedmetadata", onLoadedMetadata);
      video.removeEventListener("durationchange", onLoadedMetadata);
      video.removeEventListener("volumechange", onVolumeChange);
    };
  }, [isScrubbing]);

  const handleFullscreen = () => {
    const frame = frameRef.current;
    if (!frame) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
    } else {
      void frame.requestFullscreen().catch(() => {});
    }
  };

  const handlePictureInPicture = () => {
    const video = videoRef.current;
    if (!video) return;
    if (document.pictureInPictureElement) {
      void document.exitPictureInPicture().catch(() => {});
    } else {
      void video.requestPictureInPicture().catch(() => {});
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-neutral-200/90 bg-neutral-950 shadow-2xl transition-all">
      {/* Video frame — 16:9 */}
      <div ref={frameRef} className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-950">
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          playsInline
          preload="metadata"
          className="h-full w-full object-cover"
          onClick={togglePlay}
        />

        {/* Center play button before the first play */}
        {!isPlaying && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label="Play video"
            className="group absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white shadow-2xl backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-black/80 cursor-pointer sm:h-20 sm:w-20"
          >
            <Play className="ml-1 h-7 w-7 fill-white text-white transition-transform group-hover:scale-110 sm:h-9 sm:w-9" />
          </button>
        )}

        {/* Muted hint while playing */}
        {isPlaying && isMuted && (
          <button
            type="button"
            onClick={toggleMute}
            className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-md transition-colors hover:bg-black/85 cursor-pointer"
          >
            <VolumeX className="h-3.5 w-3.5" />
            Tap to unmute
          </button>
        )}
      </div>

      {/* Bottom controls */}
      <div className="flex items-center gap-3 bg-neutral-950/95 px-3.5 py-2.5 text-xs text-white sm:gap-4 sm:px-4">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause" : "Play"}
          className="text-neutral-200 transition-colors hover:text-white cursor-pointer"
        >
          {isPlaying ? (
            <Pause className="h-4 w-4 fill-white" />
          ) : (
            <Play className="h-4 w-4 fill-white" />
          )}
        </button>

        <span className="shrink-0 font-mono text-[11px] font-medium text-neutral-300 sm:text-xs">
          {formatTime(currentTime)} / {formatTime(duration)}
        </span>

        {/* Scrub bar */}
        <div
          role="slider"
          tabIndex={0}
          aria-label="Video progress"
          aria-valuemin={0}
          aria-valuemax={Math.round(duration)}
          aria-valuenow={Math.round(currentTime)}
          className="relative flex-1 cursor-pointer py-2"
          onPointerDown={(e) => {
            setIsScrubbing(true);
            e.currentTarget.setPointerCapture(e.pointerId);
            seekTo(e.clientX, e.currentTarget);
          }}
          onPointerMove={(e) => {
            if (isScrubbing) seekTo(e.clientX, e.currentTarget);
          }}
          onPointerUp={(e) => {
            setIsScrubbing(false);
            e.currentTarget.releasePointerCapture(e.pointerId);
          }}
          onKeyDown={(e) => {
            const video = videoRef.current;
            if (!video) return;
            if (e.key === "ArrowRight")
              video.currentTime = Math.min(video.currentTime + 5, duration);
            if (e.key === "ArrowLeft") video.currentTime = Math.max(video.currentTime - 5, 0);
          }}
        >
          <div className="h-1 w-full rounded-full bg-neutral-700">
            <div
              className="h-1 rounded-full bg-white transition-[width] duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Volume */}
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? "Unmute" : "Mute"}
          className="text-neutral-300 transition-colors hover:text-white cursor-pointer"
        >
          {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>

        {/* PiP */}
        <button
          type="button"
          onClick={handlePictureInPicture}
          aria-label="Picture in picture"
          className="hidden text-neutral-300 transition-colors hover:text-white cursor-pointer sm:block"
        >
          <PictureInPicture2 className="h-4 w-4" />
        </button>

        {/* Fullscreen */}
        <button
          type="button"
          onClick={handleFullscreen}
          aria-label="Fullscreen"
          className="text-neutral-300 transition-colors hover:text-white cursor-pointer"
        >
          <Maximize2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
