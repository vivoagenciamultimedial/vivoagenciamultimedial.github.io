import React from 'react';
import { youtubeVideos, pendingYoutubeVideos } from '../../data/youtubeVideos.js';

export default function PortfolioVideo({ src, title }) {
  const id = youtubeVideos[src];
  if (!id && pendingYoutubeVideos.includes(src)) return <div className="flex min-h-[13.75rem] aspect-video flex-col items-center justify-center gap-3 rounded-xl bg-zinc-950 p-6 text-center" role="status"><p className="text-lg text-white">{title}</p><p className="text-sm text-zinc-300">Video próximamente disponible</p></div>;
  if (!id) return <video src={src} controls playsInline preload="metadata" className="max-h-[70vh] w-full rounded-xl bg-black" />;
  return <div className="overflow-hidden rounded-xl bg-zinc-950">
    <iframe title={title} src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1`}
      loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin"
      className="aspect-video min-h-[13.75rem] max-h-[70vh] w-full border-0" />
    <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer"
      className="block px-4 py-3 text-xs text-zinc-300 underline underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6a00]">Ver {title} en YouTube ↗</a>
  </div>;
}
