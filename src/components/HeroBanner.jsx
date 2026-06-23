import { VIDEOS } from '../data/videos';

export default function HeroBanner({ onPlay }) {
  const featuredVideo = VIDEOS.find(v => v.id === 4) || VIDEOS[0];

  return (
    <section className="relative w-full overflow-hidden" style={{ minHeight: '420px' }}>
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105 transition-transform duration-700"
        style={{
          backgroundImage: `url(https://img.youtube.com/vi/${featuredVideo.youtubeId}/maxresdefault.jpg)`,
          filter: 'brightness(0.25) saturate(0.5)',
        }}
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-transparent" />

      {/* Red vignette */}
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse at center, transparent 40%, rgba(120,0,20,0.4) 100%)',
      }} />

      {/* Animated scanlines */}
      <div className="absolute inset-0 scanlines opacity-30" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 flex flex-col justify-end h-full" style={{ minHeight: '420px' }}>
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="flex items-center gap-2 mb-4">
            <span className="badge badge-red text-sm animate-pulse">🔴 EN VIVO</span>
            <span className="badge badge-gray">Destacado del mes</span>
          </div>

          {/* Title */}
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-3 leading-tight drop-shadow-lg">
            {featuredVideo.title}
          </h2>

          {/* Description */}
          <p className="text-ash-300 text-lg mb-6 leading-relaxed max-w-xl">
            {featuredVideo.description}
          </p>

          {/* Meta */}
          <div className="flex items-center gap-4 text-sm text-ash-400 mb-6">
            <span>⏱ {featuredVideo.duration}</span>
            <span>👁 {featuredVideo.views} vistas</span>
            <span>⭐ {featuredVideo.rating}/5</span>
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              id="hero-play-btn"
              onClick={() => onPlay(featuredVideo)}
              className="btn-horror flex items-center gap-2 text-base px-8 py-3 rounded-lg"
            >
              <span>▶</span>
              Ver Ahora
            </button>
            <button className="btn-ghost flex items-center gap-2 text-base px-6 py-3 rounded-lg">
              <span>ℹ️</span>
              Más Info
            </button>
          </div>
        </div>
      </div>

      {/* Blood drip effect at bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 40" className="w-full fill-black" preserveAspectRatio="none">
          <path d="M0,0 Q360,40 720,20 Q1080,0 1440,30 L1440,40 L0,40 Z" />
        </svg>
      </div>
    </section>
  );
}
