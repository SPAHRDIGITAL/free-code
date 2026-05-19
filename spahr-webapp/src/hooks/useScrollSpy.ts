import { useEffect } from "react";

export function useScrollSpy(
  sectionIds: string[],
  onActive: (id: string) => void,
  options?: IntersectionObserverInit
) {
  useEffect(() => {
    const els = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!els.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0];
        if (visible?.target?.id) onActive(visible.target.id);
      },
      { root: null, threshold: [0.2, 0.35, 0.5], ...options }
    );

    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [sectionIds, onActive, options]);
}

