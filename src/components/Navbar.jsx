import { useState } from 'react';
import { CATEGORIES } from '../data/videos';

export default function Navbar({ activeCategory, onCategoryChange, onSearch }) {
  const [searchValue, setSearchValue] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSearch = (e) => {
    setSearchValue(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Main navbar */}
      <div className="bg-black/90 backdrop-blur-md border-b border-ash-900">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="text-3xl animate-pulse">💀</span>
            <div>
              <h1 className="text-xl font-horror text-blood-500 horror-glow tracking-widest leading-none">
                ScreamZone
              </h1>
              <p className="text-xs text-ash-500 leading-none">Videos de Terror</p>
            </div>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-md relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-ash-500">🔍</span>
            <input
              id="search-input"
              type="text"
              placeholder="Buscar videos de terror..."
              value={searchValue}
              onChange={handleSearch}
              className="input-horror pl-10 py-2 text-sm"
            />
          </div>

          {/* Desktop actions */}
          <div className="hidden md:flex items-center gap-3">
            <button className="btn-ghost text-sm py-1.5">
              ❤️ Favoritos
            </button>
            <button className="btn-horror text-sm py-1.5">
              + Subir Video
            </button>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden text-ash-400 hover:text-blood-400"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Categories bar */}
      <div className="bg-ash-950/95 backdrop-blur-sm border-b border-ash-900 overflow-x-auto">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-1 py-2 min-w-max">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                id={`cat-${cat.id}`}
                onClick={() => onCategoryChange(cat.id)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                  activeCategory === cat.id
                    ? 'bg-blood-800 text-white shadow-lg shadow-blood-950'
                    : 'text-ash-400 hover:text-ash-200 hover:bg-ash-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
