"use client";

import { useEffect, useRef, useState } from "react";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showContent, setShowContent] = useState(false);
  const [intensity, setIntensity] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.play().catch(() => {});

    const interval = setInterval(() => {
      if (!video) return;

      if (video.currentTime >= 6 && video.currentTime <= 8) {
        const progress = (video.currentTime - 6) / 2;
        setIntensity(progress);
      }

      if (video.currentTime >= 8) {
        video.pause();
        setShowContent(true);
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* VIDEO */}
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        className="absolute inset-0 -top-2 -left-2 w-[calc(100%+4px)] h-[calc(100%+4px)] object-cover"
        style={{
          objectPosition: "center 10%",
          imageRendering: "auto",
          willChange: "transform, filter",
          filter: `blur(${intensity * 8}px) brightness(${1 - intensity * 0.3})`,
        }}
      >
        <source
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/AQNbLjVgNnCLvlA40XuA4-pfia0H7S5gaJfOqxrLvE3DxfvWWfmVRZqMNBnQBQhCdu6UXYWT70dVuGpeo-h_o2wh-qpE2ADBUrZ7bUO9QoYpGkv7HkYdnhH.mp4"
          type="video/mp4"
        />
      </video>

      {/* DARK OVERLAY */}
      <div
        className="absolute inset-0"
        style={{
          background: `rgba(0,0,0,${intensity * 0.4})`,
          transition: "background 0.1s linear",
        }}
      />

      {/* CONTENT */}
      <div className="relative z-10 flex items-center justify-center h-full px-6">
        <div
          className={`text-center text-white max-w-3xl transition-all duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)]
            ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}`}
        >
          <h1
            className="text-5xl md:text-6xl font-semibold tracking-tight"
            style={{
              textShadow: "0 6px 40px rgba(255,255,255,0.35)",
            }}
          >
            Building Quality Homes
          </h1>

          <p className="mt-6 text-lg md:text-xl text-white/90">
            Ornate Constructions – Your Trust is Our Foundation
          </p>

          <div className="mt-10">
            <a
              href="#projects"
              className="inline-block px-8 py-3 bg-purple-600 text-white font-medium
              hover:bg-purple-700 transition-all duration-300 rounded-sm
              shadow-xl shadow-purple-600/40"
            >
              Explore Our Projects
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
