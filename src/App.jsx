import { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import VideoCard from './components/VideoCard';
import VideoModal from './components/VideoModal';
import { VIDEOS } from './data/videos';
import './index.css';

const SORT_OPTIONS = [
  { id: 'rating', label: '⭐ Mejor valorados' },
  { id: 'views', label: '👁 Más vistos' },
  { id: 'year', label: '📅 Más recientes' },
];

function parseViews(str) {
  if (str.includes('M')) return parseFloat(str) * 1_000_000;
  if (str.includes('K')) return parseFloat(str) * 1_000;
  return parseFloat(str);
}

function StatsBar() {
  return (
    <div className="bg-ash-950 border-y border-ash-900 py-3">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-around gap-4 text-center">
          {[
            { icon: '🎬', value: '1,200+', label: 'Videos' },
            { icon: '💀', value: '500K+', label: 'Fans del terror' },
            { icon: '🔴', value: '24/7', label: 'En línea' },
            { icon: '🌍', value: '150+', label: 'Países' },
          ].map(s => (
            <div key={s.label} className="flex flex-col items-center">
              <span className="text-xl">{s.icon}</span>
              <span className="text-blood-400 font-bold text-lg leading-tight">{s.value}</span>
              <span className="text-ash-500 text-xs">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSort, setActiveSort] = useState('rating');
  const [selectedVideo, setSelectedVideo] = useState(null);

  const filteredVideos = useMemo(() => {
    let result = VIDEOS;

    // Category filter
    if (activeCategory !== 'all') {
      result = result.filter(v => v.category === activeCategory);
    }

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(v =>
        v.title.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q) ||
        v.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    // Sort
    result = [...result].sort((a, b) => {
      if (activeSort === 'rating') return b.rating - a.rating;
      if (activeSort === 'views') return parseViews(b.views) - parseViews(a.views);
      if (activeSort === 'year') return b.year - a.year;
      return 0;
    });

    return result;
  }, [activeCategory, searchQuery, activeSort]);

  const featuredVideos = filteredVideos.filter(v => v.featured);
  const regularVideos = filteredVideos.filter(v => !v.featured);

  return (
    <div className="min-h-screen bg-black font-body relative">
      {/* Film grain overlay */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* Navbar */}
      <Navbar
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        onSearch={setSearchQuery}
      />

      {/* Hero Banner */}
      {activeCategory === 'all' && !searchQuery && (
        <HeroBanner onPlay={setSelectedVideo} />
      )}

      {/* Stats bar */}
      {activeCategory === 'all' && !searchQuery && (
        <StatsBar />
      )}

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 py-8">

        {/* Sort + results header */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <h2 className="section-title">
            <span>🎬</span>
            {searchQuery
              ? `Resultados para "${searchQuery}" (${filteredVideos.length})`
              : activeCategory === 'all'
              ? 'Todos los Videos'
              : `Categoría: ${activeCategory}`
            }
          </h2>

          {/* Sort selector */}
          <div className="flex items-center gap-2">
            <span className="text-ash-500 text-sm">Ordenar:</span>
            <div className="flex bg-ash-900 rounded-lg p-0.5 gap-0.5">
              {SORT_OPTIONS.map(opt => (
                <button
                  key={opt.id}
                  id={`sort-${opt.id}`}
                  onClick={() => setActiveSort(opt.id)}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-all duration-200 ${
                    activeSort === opt.id
                      ? 'bg-blood-800 text-white'
                      : 'text-ash-400 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Empty state */}
        {filteredVideos.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">👻</div>
            <h3 className="text-xl font-bold text-ash-300 mb-2">No encontramos nada...</h3>
            <p className="text-ash-500">Intenta con otra búsqueda o categoría</p>
          </div>
        )}

        {/* Featured section */}
        {featuredVideos.length > 0 && !searchQuery && (
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-4">
              <h3 className="section-title">🔥 Destacados</h3>
              <div className="flex-1 h-px bg-gradient-to-r from-blood-900 to-transparent" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {featuredVideos.map(video => (
                <VideoCard
                  key={video.id}
                  video={video}
                  onPlay={setSelectedVideo}
                  featured={false}
                />
              ))}
            </div>
          </div>
        )}

        {/* Regular videos */}
        {regularVideos.length > 0 && (
          <div>
            {!searchQuery && featuredVideos.length > 0 && (
              <div className="flex items-center gap-2 mb-4">
                <h3 className="section-title">💀 Más Videos</h3>
                <div className="flex-1 h-px bg-gradient-to-r from-ash-800 to-transparent" />
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {(searchQuery ? filteredVideos : regularVideos).map(video => (
                <VideoCard
                  key={video.id}
                  video={video}
                  onPlay={setSelectedVideo}
                />
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-ash-900 bg-ash-950/50">
        <div className="max-w-7xl mx-auto px-4 py-8 text-center">
          <div className="flex justify-center items-center gap-2 mb-2">
            <span className="text-2xl">💀</span>
            <span className="font-horror text-blood-500 text-xl horror-glow tracking-widest">ScreamZone</span>
          </div>
          <p className="text-ash-500 text-sm">© 2024 ScreamZone • Tu plataforma de terror</p>
          <p className="text-ash-700 text-xs mt-1">Mira bajo tu propia responsabilidad 👁</p>
        </div>
      </footer>

      {/* Video Modal */}
      {selectedVideo && (
        <VideoModal
          video={selectedVideo}
          onClose={() => setSelectedVideo(null)}
        />
      )}
    </div>
  );
}
