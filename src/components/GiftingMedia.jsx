import { useEffect, useRef, useState } from "react";
import { Play, Pause, Film, Gift } from "lucide-react";
import { BotanicalSprig } from "./BotanicalMotifs";

/**
 * Displays an uploaded gifting photograph unmodified with lazy loading.
 * If the photo file has not yet been placed in `public/gifting/images/`,
 * renders a serene botanical placeholder without using unrelated stock photos.
 */
export function GiftingPhoto({
  src,
  alt,
  title,
  subtitle,
  className = "",
  imgClassName = "",
  eager = false,
  fit = "cover",
}) {
  const [failed, setFailed] = useState(!src);

  useEffect(() => {
    setFailed(!src);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt || title || "Gifting photograph placeholder"}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#EFE8DC] via-[#F8F5EE] to-[#E6DDCC] text-center ${className}`}
      >
        <div
          className="pointer-events-none absolute inset-2.5 rounded-[inherit] border border-[#B89A62]/25"
          aria-hidden="true"
        />
        <BotanicalSprig className="mb-2.5 h-10 w-10 text-[#87947A]/85" />
        <div className="max-w-[230px] px-4">
          <p className="font-serif text-lg font-medium leading-snug text-[#344B38]">
            {title || "Gifting Showcase"}
          </p>
          <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#87947A]">
            {subtitle || "Original Photo Slot"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
      className={`block h-full w-full ${
        fit === "contain" ? "object-contain" : "object-cover"
      } object-center ${className} ${imgClassName}`}
    />
  );
}

/**
 * Dedicated 20–25 second MP4 video showcase with poster support, mobile playsInline,
 * play/pause controls, no autoplay with sound, and a clean placeholder when the
 * video file has not yet been uploaded.
 */
export function GiftingVideoShowcase({ video }) {
  const videoRef = useRef(null);
  const [hasVideo, setHasVideo] = useState(null);
  const [hasPoster, setHasPoster] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let active = true;
    // Check cleanly whether the MP4 file exists without loading the video body upfront
    fetch(video.src, { method: "HEAD" })
      .then((res) => {
        if (!active) return;
        const type = res.headers.get("content-type") || "";
        setHasVideo(res.ok && !type.includes("text/html"));
      })
      .catch(() => {
        if (active) setHasVideo(false);
      });

    if (video.poster) {
      fetch(video.poster, { method: "HEAD" })
        .then((res) => {
          if (!active) return;
          const type = res.headers.get("content-type") || "";
          setHasPoster(res.ok && type.startsWith("image/"));
        })
        .catch(() => {
          if (active) setHasPoster(false);
        });
    }

    return () => {
      active = false;
    };
  }, [video.src, video.poster]);

  const togglePlayback = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  };

  if (!hasVideo) {
    return (
      <div className="relative overflow-hidden rounded-3xl border border-[#B89A62]/35 bg-gradient-to-br from-[#EFE8DC] via-[#F8F5EE] to-[#E6DDCC] p-8 sm:p-12 text-center shadow-xs">
        <div
          className="pointer-events-none absolute inset-3 rounded-2xl border border-[#B89A62]/25"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-lg">
          <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full border border-[#B89A62]/50 bg-[#F8F5EE] text-[#344B38] shadow-xs">
            <Film className="h-7 w-7 text-[#344B38]" aria-hidden="true" />
          </div>
          <p className="mt-5 text-xs font-medium uppercase tracking-[0.22em] text-[#87947A]">
            20–25 Second Gifting Showcase Video
          </p>
          <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#344B38]">
            {video.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#49392E]/80">
            {video.description}
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#344B38]/20 bg-[#F8F5EE]/90 px-5 py-2 text-xs font-medium text-[#344B38]">
            <Gift className="h-3.5 w-3.5 text-[#B89A62]" aria-hidden="true" />
            <span>
              Original MP4 showcase video slot ready at{" "}
              <code className="font-mono text-[11px]">
                public/gifting/video/gifting-showcase.mp4
              </code>
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-[#49392E]/15 bg-[#233226] shadow-md">
      <div className="relative aspect-video w-full bg-[#1C281E]">
        <video
          ref={videoRef}
          src={hasPoster ? video.src : `${video.src}#t=0.1`}
          poster={hasPoster ? video.poster : undefined}
          controls
          playsInline
          preload="metadata"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
          onError={() => setHasVideo(false)}
          className="h-full w-full object-contain"
        >
          Your browser does not support the video tag.
        </video>

        {!isPlaying && (
          <button
            type="button"
            onClick={togglePlayback}
            aria-label="Play gifting showcase video"
            className="cursor-pointer absolute inset-0 flex items-center justify-center bg-[#233226]/25 transition-colors hover:bg-[#233226]/35"
          >
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-[#F8F5EE]/60 bg-[#344B38]/92 text-[#F8F5EE] shadow-lg transition-transform hover:scale-105">
              <Play className="ml-0.5 h-7 w-7" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#344B38] px-6 py-4 text-[#F8F5EE]">
        <div>
          <h3 className="font-serif text-xl font-semibold">{video.title}</h3>
          <p className="text-xs text-[#F8F5EE]/75">{video.description}</p>
        </div>
        <button
          type="button"
          onClick={togglePlayback}
          className="cursor-pointer inline-flex items-center gap-2 rounded-full border border-[#F8F5EE]/35 px-4 py-2 text-xs font-medium uppercase tracking-wider text-[#F8F5EE] transition-colors hover:bg-[#F8F5EE] hover:text-[#344B38]"
        >
          {isPlaying ? (
            <>
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Play Video</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
