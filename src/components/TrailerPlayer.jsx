import React, { useState, useRef } from 'react';
import { Play, ExternalLink, AlertCircle, Loader2 } from 'lucide-react';
import { getYouTubeSearchUrl } from '../services/api';

const TrailerPlayer = ({ trailerUrl, trailerStatus, title, year }) => {
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const iframeRef = useRef(null);

  const fallbackSearchUrl = getYouTubeSearchUrl(title, year);

  // ── Loading state (also covers 'idle' to avoid blank) ──────────────────────
  if (trailerStatus === 'idle' || trailerStatus === 'loading') {
    return (
      <div className="flex items-center justify-center gap-3 py-10 rounded-xl bg-slate-100 dark:bg-slate-900/50">
        <Loader2 className="w-6 h-6 animate-spin text-blue-400" />
        <span className="font-medium text-slate-500 dark:text-slate-400">
          Finding trailer…
        </span>
      </div>
    );
  }

  // ── Failed or no URL found ──────────────────────────────────────────────────
  if (trailerStatus === 'failed' || !trailerUrl) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-10 rounded-xl bg-slate-100 dark:bg-slate-900/50 border border-dashed border-slate-300 dark:border-slate-700">
        <AlertCircle className="w-10 h-10 text-amber-500" />
        <div className="text-center">
          <p className="font-semibold text-slate-700 dark:text-slate-200 mb-1">
            Couldn&apos;t load embedded trailer
          </p>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Watch it directly on YouTube instead
          </p>
        </div>
        <a
          href={fallbackSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-red-600 hover:bg-red-700 text-white text-sm font-semibold shadow-lg shadow-red-500/20 transition-all"
        >
          <Play className="w-4 h-4 fill-current" />
          Watch on YouTube
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    );
  }

  // ── Succeeded with a valid embed URL ───────────────────────────────────────
  return (
    <div className="w-full">
      {/* 16:9 responsive container */}
      <div
        className="relative w-full rounded-xl overflow-hidden bg-black shadow-2xl"
        style={{ paddingTop: '56.25%' }}
      >
        {/* Skeleton shown until iframe fires onLoad */}
        {!iframeLoaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900 gap-3">
            <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center animate-pulse">
              <Play className="w-8 h-8 text-slate-600" />
            </div>
            <p className="text-slate-600 text-xs animate-pulse">Loading player…</p>
          </div>
        )}

        <iframe
          ref={iframeRef}
          src={trailerUrl}
          title={`${title} – Official Trailer`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          onLoad={() => setIframeLoaded(true)}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            border: 'none',
            opacity: iframeLoaded ? 1 : 0,
            transition: 'opacity 0.4s ease',
          }}
        />
      </div>

      {/* YouTube link below player */}
      <div className="flex items-center justify-end mt-2 gap-3">
        <a
          href={fallbackSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-red-500 transition-colors"
        >
          <ExternalLink className="w-3 h-3" />
          Open on YouTube
        </a>
      </div>
    </div>
  );
};

export default TrailerPlayer;
