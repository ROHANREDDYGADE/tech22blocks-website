'use client';

import { useEffect } from 'react';
import { getAssetUrl } from '@/utils/assets';

/**
 * Animates a crisp round Tech22Blocks star badge inside the active browser tab.
 * Leaves SSR/static <link rel="icon"> metadata intact for search crawlers and respects
 * prefers-reduced-motion as well as background tab visibility.
 */
export default function TabFaviconSpinner() {
  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    const starSrc = getAssetUrl('/images/tech22blocks-star-hd.png');
    const starImg = new window.Image();
    starImg.src = starSrc;

    const size = 64;
    const center = size / 2;
    const circleRadius = size * 0.47;
    const starTargetHeight = size * 0.68;

    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let timer: ReturnType<typeof setInterval> | null = null;
    let angle = 0;
    let disposed = false;

    const originalLinks: Array<{ el: HTMLLinkElement; href: string; sizes: string | null; type: string | null }> = [];
    let dynamicLink: HTMLLinkElement | null = null;

    const setupLinkTargets = () => {
      const existing = Array.from(document.head.querySelectorAll<HTMLLinkElement>('link[rel="icon"]'));
      existing.forEach((el) => {
        originalLinks.push({
          el,
          href: el.getAttribute('href') || '',
          sizes: el.getAttribute('sizes'),
          type: el.getAttribute('type'),
        });
      });

      if (existing.length === 0) {
        dynamicLink = document.createElement('link');
        dynamicLink.rel = 'icon';
        dynamicLink.type = 'image/png';
        document.head.appendChild(dynamicLink);
      }
    };

    const drawFrame = () => {
      if (disposed || !starImg.complete || starImg.naturalWidth === 0) return;

      const aspect = starImg.naturalWidth / starImg.naturalHeight || 1;
      const drawH = starTargetHeight;
      const drawW = drawH * aspect;

      ctx.clearRect(0, 0, size, size);

      // White round coin badge with thin slate border matching static round favicon
      ctx.beginPath();
      ctx.arc(center, center, circleRadius, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = '#CBD5E1';
      ctx.stroke();

      // Rotate star smoothly around exact center
      ctx.save();
      ctx.translate(center, center);
      ctx.rotate(angle);
      ctx.drawImage(starImg, -drawW / 2, -drawH / 2, drawW, drawH);
      ctx.restore();

      const dataUrl = canvas.toDataURL('image/png');
      if (dynamicLink) {
        dynamicLink.href = dataUrl;
      } else {
        originalLinks.forEach(({ el }) => {
          el.href = dataUrl;
          el.type = 'image/png';
          el.removeAttribute('sizes');
        });
      }

      angle = (angle + (4 * Math.PI) / 180) % (Math.PI * 2);
    };

    const stopLoop = () => {
      if (timer !== null) {
        clearInterval(timer);
        timer = null;
      }
    };

    const startLoop = () => {
      if (disposed || document.hidden || motionQuery.matches || timer !== null) return;
      drawFrame();
      timer = setInterval(drawFrame, 85);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const handleMotionChange = () => {
      if (motionQuery.matches) {
        stopLoop();
        restoreOriginals();
      } else {
        startLoop();
      }
    };

    const restoreOriginals = () => {
      if (dynamicLink && dynamicLink.parentNode) {
        dynamicLink.parentNode.removeChild(dynamicLink);
        dynamicLink = null;
      }
      originalLinks.forEach(({ el, href, sizes, type }) => {
        if (href) el.href = href;
        if (sizes) el.setAttribute('sizes', sizes);
        if (type) el.setAttribute('type', type);
      });
    };

    starImg.onload = () => {
      if (disposed) return;
      setupLinkTargets();
      startLoop();
    };

    if (starImg.complete && starImg.naturalWidth > 0) {
      setupLinkTargets();
      startLoop();
    }

    document.addEventListener('visibilitychange', handleVisibilityChange);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      disposed = true;
      stopLoop();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionQuery.removeEventListener('change', handleMotionChange);
      restoreOriginals();
    };
  }, []);

  return null;
}
