import { useState, useEffect } from "react";

interface DriveVideoPlayerProps {
  /** Direct CORS-enabled MP4 stream (e.g., drive.usercontent.google.com) */
  streamUrl?: string;
  /** Fallback iframe embed URL (e.g., drive.google.com/file/d/.../preview) */
  embedUrl: string;
  title: string;
  posterUrl?: string;
  className?: string;
}

/**
 * Plays Google Drive MP4s natively inside HTML5 `<video>` using CORS mode
 * (`crossOrigin="anonymous"` bypasses `CORP: same-site` because Drive returns
 * `Access-Control-Allow-Origin: *` and supports HTTP `Range` 206 requests).
 * Automatically falls back to the Drive `/preview` iframe if streaming errors.
 */
export default function DriveVideoPlayer({
  streamUrl,
  embedUrl,
  title,
  posterUrl,
  className = "h-full w-full",
}: DriveVideoPlayerProps) {
  const [useFallbackEmbed, setUseFallbackEmbed] = useState(!streamUrl);

  useEffect(() => {
    setUseFallbackEmbed(!streamUrl);
  }, [streamUrl, embedUrl]);

  if (useFallbackEmbed) {
    return (
      <iframe
        src={embedUrl}
        title={title}
        allow="autoplay; fullscreen"
        allowFullScreen
        loading="lazy"
        className={`${className} border-0`}
      />
    );
  }

  return (
    <video
      src={streamUrl}
      poster={posterUrl}
      crossOrigin="anonymous"
      controls
      autoPlay
      playsInline
      preload="auto"
      onError={() => setUseFallbackEmbed(true)}
      className={`${className} bg-black object-contain`}
    >
      Your browser does not support inline video playback.
    </video>
  );
}
