'use client';

import { useEffect } from 'react';

const TARGET_URL = 'https://voisage.in/';

/**
 * Redirects visitors from the hidden local /products/voisage-ai/ path directly to voisage.in.
 */
export default function VoiSageRedirect() {
  useEffect(() => {
    window.location.replace(TARGET_URL);
  }, []);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center bg-[var(--canvas)] text-[var(--text-primary)]">
      <meta httpEquiv="refresh" content={`0;url=${TARGET_URL}`} />
      <h1 className="text-xl sm:text-2xl font-bold font-display mb-2">
        Redirecting to VoiSage AI...
      </h1>
      <p className="text-sm text-[var(--text-muted)] mb-5">
        Opening the official VoiSage AI website at{' '}
        <a href={TARGET_URL} className="text-[var(--accent)] font-semibold hover:underline">
          voisage.in
        </a>
        .
      </p>
      <a
        href={TARGET_URL}
        className="px-5 py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider text-white bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-colors"
      >
        Continue to voisage.in
      </a>
    </div>
  );
}
