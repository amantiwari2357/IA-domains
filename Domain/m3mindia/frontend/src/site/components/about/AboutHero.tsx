"use client";

import { useRef, useState } from "react";
import { aboutData } from "@/site/lib/about-data";

function GoldCornerBorder({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="304"
      height="45"
      viewBox="0 0 304 45"
      fill="none"
      aria-hidden="true"
    >
      <path
        opacity="0.3"
        d="M303.967 1.33203H17C8.16344 1.33203 1 8.49547 1 17.332V44.3719"
        stroke="#DDBD81"
      />
    </svg>
  );
}

function VolumeOffIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 9a5 5 0 0 1 .95 2.293" />
      <path d="M19.364 5.636a9 9 0 0 1 1.889 9.96" />
      <path d="m2 2 20 20" />
      <path d="m7 7-.587.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298V11" />
      <path d="M9.828 4.172A.686.686 0 0 1 11 4.657v.686" />
    </svg>
  );
}

function VolumeOnIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 4.702a.705.705 0 0 0-1.203-.498L4.897 9H3a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h1.897l5.1 4.8a.705.705 0 0 0 1.203-.498V4.702Z" />
      <path d="M16 9a5 5 0 0 1 0 6" />
      <path d="M19.364 5.636a9 9 0 0 1 0 12.728" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <g opacity="0.8">
        <rect width="48" height="48" rx="24" fill="#151519" />
        <path
          d="M18 30.4V17.6C18 17.2686 18.2686 17 18.6 17H21.4C21.7314 17 22 17.2686 22 17.6V30.4C22 30.7314 21.7314 31 21.4 31H18.6C18.2686 31 18 30.7314 18 30.4Z"
          fill="#DDBD81"
        />
        <path
          d="M25 30.4V17.6C25 17.2686 25.2686 17 25.6 17H28.4C28.7314 17 29 17.2686 29 17.6V30.4C29 30.7314 28.7314 31 28.4 31H25.6C25.2686 31 25 30.7314 25 30.4Z"
          fill="#DDBD81"
        />
      </g>
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <g opacity="0.8">
        <rect width="48" height="48" rx="24" fill="#151519" />
        <path d="M19 16.5L32 24L19 31.5V16.5Z" fill="#DDBD81" />
      </g>
    </svg>
  );
}

export default function AboutHero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);

  const { hero } = aboutData;

  function toggleMute() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  }

  function togglePlay() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  }

  return (
    <section
      className="relative grid grid-cols-1 md:grid-cols-7 gap-6 lg:gap-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-20 pt-6 sm:py-12 lg:py-[7.125rem] sm:items-center"
    >
      {/* Left — text */}
      <div className="md:col-span-3 relative z-[2] flex flex-col justify-center h-full lg:py-16">
        <GoldCornerBorder className="absolute top-0 hidden lg:block xl:left-40 lg:left-10" />
        <GoldCornerBorder className="absolute bottom-0 xl:left-40 lg:left-10 hidden lg:block scale-y-[-1]" />

        <h1 className="relative z-[1] max-w-[395px] text-[1.75rem] sm:text-[43px] leading-[1.2] font-bold text-white font-serif">
          {hero.title}
          <br />
          {hero.titleAccent}
        </h1>
        <p className="relative z-[1] max-w-[390px] text-sm sm:text-lg leading-[1.5] sm:leading-[1.4] text-white/80 font-light pt-2 sm:pt-3">
          {hero.subtitle}
        </p>
      </div>

      {/* Right — video (overlay text is baked into HoABL-style hero video) */}
      <div className="md:col-span-4 relative z-[2] sm:mx-0 group">
        <video
          ref={videoRef}
          src={hero.video}
          className="w-full h-[200px] sm:h-auto lg:max-h-[393px] lg:h-full rounded-lg object-cover aspect-video"
          autoPlay
          muted
          loop
          playsInline
          poster={hero.poster}
        />

        <button
          type="button"
          onClick={togglePlay}
          className="opacity-100 sm:opacity-0 lg:group-hover:opacity-100 transition-all duration-300 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
          aria-label={playing ? "Pause video" : "Play video"}
        >
          {playing ? <PauseIcon /> : <PlayIcon />}
        </button>

        <button
          type="button"
          onClick={toggleMute}
          className="absolute z-20 text-white top-4 right-4"
          aria-label={muted ? "Unmute video" : "Mute video"}
        >
          {muted ? <VolumeOffIcon /> : <VolumeOnIcon />}
        </button>
      </div>
    </section>
  );
}
