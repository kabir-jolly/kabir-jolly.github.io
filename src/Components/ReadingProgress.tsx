import { useEffect, useRef, type RefObject } from "react";

// Reading progress for post pages: a thin decorative line at the top of the
// window that fills as the reader moves through the article. 0% at the top of
// the page, 100% when the end of the article (not the footer) reaches the
// bottom of the window.
const ReadingProgress = ({ target }: { target: RefObject<HTMLElement> }) => {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = target.current;
      const b = bar.current;
      if (!el || !b) return;
      const end = el.getBoundingClientRect().bottom + window.scrollY - window.innerHeight;
      const p = end <= 0 ? 1 : Math.min(1, Math.max(0, window.scrollY / end));
      b.style.setProperty("--progress", String(p));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    // Images load after first paint and lengthen the article.
    const ro = new ResizeObserver(schedule);
    if (target.current) ro.observe(target.current);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      ro.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [target]);

  return (
    <div className="reading-progress" aria-hidden="true">
      <div className="reading-progress-fill" ref={bar} />
    </div>
  );
};

export default ReadingProgress;
