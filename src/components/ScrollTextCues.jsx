import React, { useEffect, useMemo, useState } from "react";

// Renders a list of cues that appear only within their scroll Y ranges
// props.cues: Array of {
//   id,
//   startY,
//   endY,
//   title?,
//   text?,
//   className?,       // wrapper classes
//   titleClassName?,  // classes for title
//   textClassName?,   // classes for text
// }
// Optional props: offsetY (number) to shift all ranges globally
const ScrollTextCues = ({ cues = [], offsetY = 0 }) => {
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
      {visibleCues.map((c) => {
        const wrapperClass =
          c.className ||
          "fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 text-center px-6";
        const hasStructured = typeof c.title !== "undefined" || typeof c.text !== "undefined";

        return (
          <div key={c.id} className={wrapperClass} aria-live="polite">
            {hasStructured ? (
              <>
                {typeof c.title !== "undefined" && (
                  <div className={c.titleClassName || "text-white text-5xl font-extrabold drop-shadow-lg mb-3"}>{c.title}</div>
                )}
                {typeof c.text !== "undefined" && (
                  <div className={c.textClassName || "text-white/95 text-2xl font-semibold drop-shadow"}>{c.text}</div>
                )}
              </>
            ) : (
              // Backward compatibility: if cues previously only had "text"
              <div className={c.textClassName || "text-white text-4xl font-bold drop-shadow-lg"}>{c.text}</div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default ScrollTextCues;


