import { useEffect, useRef } from 'react';

export default function VideoModal({ video, onClose }) {
  const modalRef = useRef();

  useEffect(() => {
    const handleKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!video) return null;

  const handleBackdropClick = (e) => {
    if (e.target === modalRef.current) onClose();
  };

  return (
    <div
      ref={modalRef}
      id="video-modal"
      onClick={handleBackdropClick}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-md"
    >
      <div className="relative w-full max-w-4xl bg-ash-950 rounded-xl overflow-hidden border border-ash-800 shadow-2xl shadow-blood-950">
        {/* Close button */}
        <button
          id="modal-close-btn"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center
            bg-ash-800 hover:bg-blood-800 rounded-full text-white transition-colors duration-200"
        >
          ✕
        </button>

        {/* Blood drip decoration */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blood-900 via-blood-600 to-blood-900" />

        {/* YouTube Embed */}
        <div className="relative w-full" style={{ paddingTop: '56.25%' }}>
          <iframe
            id={`yt-player-${video.id}`}
            src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
            title={video.title}
            className="absolute inset-0 w-full h-full"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Video info */}
        <div className="p-4 md:p-6">
          <div className="flex items-start justify-between gap-4 mb-3">
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-1">{video.title}</h2>
              <div className="flex items-center gap-3 text-sm text-ash-400">
                <span>👁 {video.views} vistas</span>
                <span>⏱ {video.duration}</span>
                <span>📅 {video.year}</span>
              </div>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <button className="btn-horror text-sm py-1.5 flex items-center gap-1">
                ❤️ Guardar
              </button>
              <button className="btn-ghost text-sm py-1.5 flex items-center gap-1">
                🔗 Compartir
              </button>
            </div>
          </div>

          <p className="text-ash-300 text-sm leading-relaxed mb-4">{video.description}</p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            <span className="badge badge-red">{video.category}</span>
            {video.tags.map(tag => (
              <span key={tag} className="badge badge-gray">#{tag}</span>
            ))}
          </div>

          {/* Rating bar */}
          <div className="mt-4 flex items-center gap-3">
            <div className="flex text-blood-400">
              {Array.from({ length: 5 }, (_, i) => (
                <span key={i} className={i < Math.floor(video.rating) ? 'text-blood-400' : 'text-ash-700'}>★</span>
              ))}
            </div>
            <div className="flex-1 h-1.5 bg-ash-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blood-900 to-blood-500 rounded-full"
                style={{ width: `${(video.rating / 5) * 100}%` }}
              />
            </div>
            <span className="text-blood-400 font-semibold">{video.rating}/5</span>
          </div>
        </div>
      </div>
    </div>
  );
}
