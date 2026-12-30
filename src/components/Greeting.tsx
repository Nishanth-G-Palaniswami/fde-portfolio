import { useEffect, useRef, useState } from "react";

const WAVE = "/photos/wave.webp";

// The FDE Guy's character looks over the top of the panel, waves once and goes. Decoration only,
// so it is hidden from screen readers and never shown to visitors who prefer less motion.
export default function Greeting({ text }: { text: string }) {
  const spot = useRef<HTMLDivElement>(null);
  const [waving, setWaving] = useState(false);

  useEffect(() => {
    if (!spot.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const image = new Image();
        image.src = WAVE;
        // Without the picture there is no greeting, and nothing else changes.
        image.decode().then(
          () => setWaving(true),
          () => {},
        );
      },
      // Clear of the header, and not at the very bottom of the window.
      { rootMargin: "-80px 0px -20% 0px", threshold: 1 },
    );
    observer.observe(spot.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="greeting" ref={spot} aria-hidden="true">
      {waving && (
        <div
          className="visit"
          onAnimationEnd={(e) => e.target === e.currentTarget && setWaving(false)}
        >
          <span>{text}</span>
          <i style={{ backgroundImage: `url(${WAVE})` }} />
        </div>
      )}
    </div>
  );
}
