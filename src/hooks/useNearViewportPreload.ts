'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Triggers eager fetching and decoding of off-screen carousel/multi-image assets
 * once the user scrolls within `rootMargin` of `targetRef`, eliminating blank flashes
 * on mobile swipes or card switches without delaying initial above-the-fold Hero load.
 */
export function useNearViewportPreload<T extends HTMLElement>(
  targetRef: React.RefObject<T | null>,
  urls: readonly string[],
  rootMargin = '750px 0px'
): boolean {
  const [shouldPreload, setShouldPreload] = useState(false);
  const preloadedUrlsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    if (shouldPreload || typeof window === 'undefined') return;
    const node = targetRef.current;
    if (!node) return;

    const triggerPreload = () => setShouldPreload(true);

    if (typeof IntersectionObserver === 'undefined') {
      triggerPreload();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          triggerPreload();
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [targetRef, rootMargin, shouldPreload]);

  useEffect(() => {
    if (!shouldPreload || typeof window === 'undefined') return;

    for (const url of urls) {
      if (!url || preloadedUrlsRef.current.has(url)) continue;
      preloadedUrlsRef.current.add(url);

      const img = new window.Image();
      img.decoding = 'async';
      img.src = url;
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {});
      }
    }
  }, [shouldPreload, urls]);

  return shouldPreload;
}
