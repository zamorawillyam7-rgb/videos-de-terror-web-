import { useState } from 'react';

function StarRating({ rating }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={`text-xs ${i < full ? 'text-blood-400' : i === full && half ? 'text-blood-600' : 'text-ash-700'}`}>
          ★
        </span>
      ))}
      <span className="text-xs text-ash-400 ml-1">{rating}</span>
    </div>
  );
}

export default function VideoCard({ video, onPlay, featured = false }) {
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);

  const fallbackThumb = `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`;

  return (
    <div
      id={`video-card-${video.id}`}
      className={`card-horror group cursor-pointer ${featured ? 'md:col-span-2' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onPlay(video)}
    >
      {/* Thumbnail */}
      <div className={`relative overflow-hidden ${featured ? 'h-56 md:h-72' : 'h-44'}`}>
        <img
          src={imgError ? fallbackThumb : video.thumbnail}
          alt={video.title}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Overlay */}
        <div className="absolute inset-0 video-thumb-overlay" />

        {/* Play button */}
        <div className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${hovered ? 'opacity-100' : 'opacity-0'}`}>
          <div className="w-14 h-14 bg-blood-700/90 rounded-full flex items-center justify-center
            border-2 border-blood-400 shadow-lg shadow-blood-950
            transform scale-90 group-hover:scale-100 transition-all duration-300">
            <span className="text-2xl ml-1">▶</span>
          </div>
        </div>

        {/* Duration badge */}
        <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded">
          {video.duration}
        </div>

        {/* Featured badge */}
        {video.featured && (
          <div className="absolute top-2 left-2">
            <span className="badge badge-red animate-pulse">🔥 Destacado</span>
          </div>
        )}

        {/* Category badge */}
        <div className="absolute top-2 right-2">
          <span className="badge badge-gray">{video.category}</span>
        </div>

        {/* Scanlines effect */}
        <div className="absolute inset-0 scanlines opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </div>

      {/* Info */}
      <div className="p-3">
        <h3 className={`font-semibold text-white group-hover:text-blood-400 transition-colors duration-200 mb-1 line-clamp-1 ${featured ? 'text-lg' : 'text-sm'}`}>
          {video.title}
        </h3>
        <p className="text-ash-400 text-xs line-clamp-2 mb-2">{video.description}</p>

        <div className="flex items-center justify-between">
          <StarRating rating={video.rating} />
          <div className="flex items-center gap-2 text-xs text-ash-500">
            <span>👁 {video.views}</span>
            <span>📅 {video.year}</span>
          </div>
        </div>

        {/* Tags */}
        <div className="mt-2 flex flex-wrap gap-1">
          {video.tags.slice(0, 3).map(tag => (
            <span key={tag} className="text-xs text-ash-600 bg-ash-900 px-1.5 py-0.5 rounded">
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
