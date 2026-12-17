'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { getAssetUrl } from '@/utils/assets';

interface Star3DEngineProps {
  size?: number | string;
  interactive?: boolean;
  autoRotateSpeed?: number;
  showCoordinates?: boolean;
  coordinatesClassName?: string;
  className?: string;
}

export default function Star3DEngine({
  size = 460,
  interactive = true,
  autoRotateSpeed = 36,
  showCoordinates = true,
  coordinatesClassName = '',
  className = '',
}: Star3DEngineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const pointerCoordsRef = useRef<{ rx: number; ry: number; x: number; y: number } | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  // Pause animations when scrolled off-screen
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(containerRef.current);
    return () => {
      observer.disconnect();
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const applyHoverTransforms = (hovered: boolean) => {
    if (!stageRef.current || !spotlightRef.current) return;
    const coords = pointerCoordsRef.current;
    if (hovered && coords) {
      stageRef.current.style.transform = `rotateX(${coords.rx}deg) rotateY(${coords.ry}deg) scale(1.05)`;
      spotlightRef.current.style.background = `radial-gradient(circle at ${coords.x}% ${coords.y}%, rgba(56,189,248,0.34) 0%, rgba(10,133,177,0.14) 44%, transparent 72%)`;
    } else {
      stageRef.current.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
      spotlightRef.current.style.background =
        'radial-gradient(circle at 50% 50%, rgba(10,133,177,0.26) 0%, rgba(2,132,199,0.08) 46%, transparent 72%)';
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || !containerRef.current || e.pointerType !== 'mouse') return;
    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    pointerCoordsRef.current = {
      rx: (0.5 - ny) * 18,
      ry: (nx - 0.5) * 18,
      x: Math.round(nx * 100),
      y: Math.round(ny * 100),
    };
    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        applyHoverTransforms(true);
      });
    }
  };

  const handlePointerLeave = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    pointerCoordsRef.current = null;
    setIsHovered(false);
    applyHoverTransforms(false);
  };

  const dimension = typeof size === 'number' ? `${size}px` : size;

  return (
    <div
      ref={containerRef}
      onPointerEnter={(e) => {
        if (interactive && e.pointerType === 'mouse') setIsHovered(true);
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative flex items-center justify-center select-none ${
        interactive ? 'pointer-events-auto cursor-pointer' : 'pointer-events-none'
      } ${className}`}
      style={{
        width: dimension,
        maxWidth: '100%',
        aspectRatio: '1 / 1',
        perspective: '1100px',
      }}
    >
      {/* 1. Dynamic Radial Spotlight & Volumetric Aura (Pure radial-gradient — zero Gaussian blur) */}
      <div
        ref={spotlightRef}
        className="absolute -inset-4 rounded-full pointer-events-none transition-transform duration-500"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(10,133,177,0.26) 0%, rgba(2,132,199,0.08) 46%, transparent 72%)',
          transform: isHovered ? 'scale(1.14) translateZ(0)' : 'scale(1.06) translateZ(0)',
        }}
      />

      {/* 2. Continuous Expanding Concentric Sonar Waves Reaching Hero Edges */}
      {isVisible && (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-2 border-sky-400/65 dark:border-sky-400/55 pointer-events-none transform-gpu"
            style={{
              animation: 'star-sonar-wave 3.9s cubic-bezier(0.22, 0.61, 0.36, 1) 0s infinite',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-[1.5px] border-[var(--accent)]/60 pointer-events-none transform-gpu"
            style={{
              animation: 'star-sonar-wave 3.9s cubic-bezier(0.22, 0.61, 0.36, 1) 1.3s infinite',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-sky-400/50 pointer-events-none transform-gpu"
            style={{
              animation: 'star-sonar-wave 3.9s cubic-bezier(0.22, 0.61, 0.36, 1) 2.6s infinite',
            }}
          />
        </>
      )}

      {/* 3. Precision Orbital Coordinate Rings */}
      <div
        className={`absolute inset-2 border rounded-full pointer-events-none transform-gpu transition-colors duration-300 ${
          isHovered ? 'border-sky-400/50' : 'border-[var(--accent)]/25'
        } ${isVisible ? 'animate-[spin_40s_linear_infinite]' : ''}`}
        style={{
          borderStyle: 'dashed',
          transform: 'translateZ(0)',
        }}
      />
      <div
        className={`absolute inset-10 border rounded-full pointer-events-none transform-gpu transition-colors duration-300 ${
          isHovered ? 'border-[var(--accent)]/45' : 'border-[var(--accent)]/20'
        } ${isVisible ? 'animate-[spin_28s_linear_infinite_reverse]' : ''}`}
        style={{
          transform: 'translateZ(0)',
        }}
      />

      {/* 4. Interactive 3D Perspective Stage */}
      <div
        ref={stageRef}
        className="relative w-full h-full flex items-center justify-center transform-gpu transition-transform duration-300 ease-out"
        style={{
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Geometric Wireframe Hexagon Ring */}
        <svg
          viewBox="0 0 100 100"
          className={`absolute w-full h-full pointer-events-none transition-opacity duration-300 text-[var(--accent)] ${
            isHovered ? 'opacity-50' : 'opacity-30'
          }`}
        >
          <polygon
            points="50,5 90,28 90,72 50,95 10,72 10,28"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.55"
            strokeDasharray="2 3"
          />
          <polygon
            points="50,15 80,32 80,68 50,85 20,68 20,32"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.45"
          />
          <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" strokeWidth="0.3" strokeDasharray="1 4" />
          <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="0.3" strokeDasharray="1 4" />
        </svg>

        {/* Subtle Inner Core Luminance Disc */}
        <div
          className="absolute w-3/5 h-3/5 rounded-full pointer-events-none transition-opacity duration-300"
          style={{
            background:
              'radial-gradient(circle, rgba(56,189,248,0.22) 0%, rgba(10,133,177,0.06) 55%, transparent 75%)',
            opacity: isHovered ? 1 : 0.7,
          }}
        />

        {/* Continuously Clockwise Rotating High-Definition Clean Cutout Star */}
        <div
          className="relative w-[76%] h-[76%] flex items-center justify-center transform-gpu"
          style={{
            animation: isVisible ? `star-rotate-cw ${autoRotateSpeed}s linear infinite` : 'none',
          }}
        >
          {/* Dark Mode: Crisp Luminous White Star */}
          <div className="dark-theme-only relative w-full h-full">
            <Image
              src={getAssetUrl('/images/tech22blocks-star-white-hd.png')}
              alt="Tech22Blocks Woven Hexagram Star"
              fill
              sizes="(max-width: 768px) 240px, 360px"
              priority
              className="object-contain"
            />
          </div>

          {/* Light Mode: Crisp Brand Blue Star #0284B6 (Exact Uploaded Cutout) */}
          <div className="light-theme-only relative w-full h-full">
            <Image
              src={getAssetUrl('/images/tech22blocks-star-hd.png')}
              alt="Tech22Blocks Woven Hexagram Star"
              fill
              sizes="(max-width: 768px) 240px, 360px"
              priority
              className="object-contain"
            />
          </div>
        </div>

        {/* Layer 2: Floating Orbital Telemetry Badges */}
        {showCoordinates && (
          <div className={`absolute inset-0 pointer-events-none ${coordinatesClassName}`}>
            <div className="absolute top-6 right-4 sm:top-8 sm:right-6 bg-[var(--surface)]/95 border border-[var(--accent)]/40 rounded-full px-2.5 py-1 text-[10px] font-mono text-[var(--accent)] shadow-lg flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>CORE.ENG &bull; SHIP-READY</span>
            </div>

            <div className="absolute bottom-8 left-2 sm:bottom-10 sm:left-4 bg-[var(--surface)]/95 border border-[var(--accent)]/40 rounded-full px-2.5 py-1 text-[10px] font-mono text-[var(--text-muted)] shadow-lg flex items-center gap-1.5">
              <span className="text-[var(--accent)] font-semibold">HEX.06</span>
              <span>&bull; 22 BLOCKS</span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Label */}
      <div className="hidden lg:block absolute -bottom-3 text-[10px] font-mono text-[var(--text-muted)] tracking-[0.2em] uppercase opacity-75 whitespace-nowrap">
        {isHovered ? 'Interactive 3D Core • Live' : 'Tech22Blocks • Engineering Engine'}
      </div>
    </div>
  );
}
