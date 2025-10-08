import React, { useEffect, useMemo, useState } from "react";

// Renders a list of text cues that appear only within their scroll Y ranges
// props.cues: Array of { id, text, startY, endY, className }
// Optional props: offsetY (number) to shift all ranges globally
const ScrollTextCues = ({ cues = [], offsetY = 0, containerHeight = 0 }) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY || window.pageYOffset || 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const visibleCues = useMemo(() => {
    const y = scrollY;
    return cues.filter((c) => {
      const start = (c.startY || 0) + offsetY;
      const end = (c.endY ?? c.startY) + offsetY;
      return y >= start && y < end;
    });
  }, [cues, offsetY, scrollY]);

  return (
    <div className="pointer-events-none select-none">
      {visibleCues.map((c) => (
        <div
          key={c.id}
          className={
            c.className ||
            "fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white text-4xl font-bold drop-shadow-lg z-20 text-center px-6"
          }
          aria-live="polite"
        >
          {c.text}
        </div>
      ))}
    </div>
  );
};

export default ScrollTextCues;


