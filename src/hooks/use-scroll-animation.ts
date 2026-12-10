import { useEffect, useRef, useState } from "react";

export function useScrollAnimation(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const canObserve = typeof IntersectionObserver === "function";
  const [isVisible, setIsVisible] = useState(!canObserve);

  useEffect(() => {
    if (!canObserve) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [canObserve, threshold]);

  return { ref, isVisible };
}
