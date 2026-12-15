"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";

export default function AboutVideoPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      try {
        await video.play();
      } catch {
        video.muted = true;
        await video.play().catch(() => {});
      }
    } else {
      video.pause();
    }
  };

  return (
    <div className="relative rounded-xl overflow-hidden shadow-lg bg-black group">
      <video
        ref={videoRef}
        className="w-full max-h-[520px] object-contain"
        controls
        playsInline
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      >
        <source
          src="/images/aboutpage/about_video.mp4#t=0.5"
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>

      {!isPlaying && (
        <button
          type="button"
          onClick={handlePlay}
          aria-label="Play video"
          className="absolute inset-0 flex items-center justify-center bg-black/15 hover:bg-black/25 transition-colors cursor-pointer"
        >
          <span className="w-16 h-16 sm:w-20 sm:h-20 bg-[#00418d] rounded-full flex items-center justify-center shadow-xl transform group-hover:scale-105 transition-transform">
            <Play className="w-8 h-8 sm:w-9 sm:h-9 text-white fill-white ml-1" />
          </span>
        </button>
      )}
    </div>
  );
}
