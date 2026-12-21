import { useEffect, useRef, useState } from 'react';

/**
 * Stages of a pinned section. Put `runway` on an empty element placed right after the sticky one;
 * both sit inside the section. While CSS keeps the first element sticky, scrolling picks the stage.
 * When it is not sticky (narrow or short screens) the stage is left to the component.
 */
export function useScrollStage(count: number, initial: number, enabled: boolean) {
  const [stage, setStage] = useState(initial);
  const runway = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!enabled) return;
    const update = () => {
      const frame = runway.current?.previousElementSibling as HTMLElement | null | undefined;
      const track = runway.current?.parentElement;
      if (!frame || !track || getComputedStyle(frame).position !== 'sticky') return;
      // Rects throughout: offsetHeight and rects disagree under CSS zoom.
      const outer = track.getBoundingClientRect();
      const inner = frame.getBoundingClientRect();
      const travel = outer.height - inner.height;
      if (travel <= 0) return;
      const done = (inner.top - outer.top) / travel;
      setStage(Math.min(count - 1, Math.max(0, Math.floor(done * count))));
    };
    update();
    // Capture, so scrolling inside a container counts too.
    document.addEventListener('scroll', update, { capture: true, passive: true });
    window.addEventListener('resize', update);
    return () => {
      document.removeEventListener('scroll', update, { capture: true });
      window.removeEventListener('resize', update);
    };
  }, [count, enabled]);
  return { stage, setStage, runway };
}
