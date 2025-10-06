// src/components/Hero/HeroWithVideo.jsx
import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HeroWithVideo = () => {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const rafId = useRef(null);
  const targetTimeRef = useRef(0);
  const currentTimeRef = useRef(0);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    let isReady = false;

    const init = () => {
      if (!isReady || !video.duration) return;

      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "bottom bottom",
        scrub: 2,
        onUpdate: (self) => {
          // ✅ easing: بطيء في البداية
          let progress = self.progress;
          if (progress < 0.33) {
            // أول 20% من السكروول: بطيء جدًا
            progress = progress * progress * 6; // quadratic ease-in
          }
          targetTimeRef.current = Math.min(progress, 1) * video.duration;
        },
      });

      const update = () => {
        const diff = targetTimeRef.current - currentTimeRef.current;
        if (Math.abs(diff) > 0.001) {
          currentTimeRef.current += diff * 0.7;
          try {
            video.currentTime = currentTimeRef.current;
          } catch (e) {
            console.warn("Seek error:", e.message);
          }
        }
        rafId.current = requestAnimationFrame(update);
      };
      rafId.current = requestAnimationFrame(update);
    };

    const onReady = () => {
      isReady = true;
      init();
    };

    video.addEventListener("loadedmetadata", onReady);
    video.addEventListener("canplay", onReady);

    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div>
      <video
        ref={videoRef}
        src="/Videos/Untitled video - Made with Clipchamp.mp4"
        muted
        playsInline
        preload="auto"
        className="fixed top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto object-cover transform -translate-x-1/2 -translate-y-1/2 z-0"
      />
      <div ref={containerRef} className="h-[1000vh] relative z-10">
        <div className="sticky top-0 h-screen flex items-center justify-center pointer-events-none">
          <div className="text-center text-white bg-black bg-opacity-60 p-8 rounded-lg backdrop-blur-sm">
            <h1 className="text-4xl font-bold mb-4">مرحبًا بك</h1>
            <p className="text-lg">اسكرول لأسفل لرؤية التأثير</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroWithVideo;