"use client";

import { useEffect, useRef, useState } from "react";
import { cldVideo } from "../../lib/cloudinary";

// Decorative background video. Only downloads on wide screens, when the visitor
// hasn't asked for less data or less motion, and once it is near the viewport.
export default function BackgroundVideo({ src, className = "" }) {
  const ref = useRef(null);
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const allowed =
      window.matchMedia("(min-width: 1024px)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      !navigator.connection?.saveData;
    if (!allowed) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setLoad(true);
      },
      { rootMargin: "300px" }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`absolute inset-0 ${className}`} aria-hidden="true">
      {load && (
        <video
          className={`h-full w-full object-cover transition-opacity duration-700 ${
            ready ? "opacity-100" : "opacity-0"
          }`}
          src={cldVideo(src)}
          autoPlay
          loop
          muted
          playsInline
          onCanPlay={() => setReady(true)}
        />
      )}
    </div>
  );
}
