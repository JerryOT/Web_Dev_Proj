import { useState, useEffect } from 'react';
import { ThumbsUp } from 'lucide-react';

export default function App() {
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('favorites')) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  function removeFavorite(name) {
    setFavorites((previous) => previous.filter((b) => b.name !== name));
  }

  return (
    <main className="favorites-page">
      <header className="favorites-header">
        <h1>Saved Buildings</h1>
        <nav className="favorites-nav">
        <a href="/index.html">Home</a>
        <a href="/data_list.html">Browse Buildings</a>
        </nav>
      </header>

      {favorites.length === 0 ? (
        <p>
          No saved buildings yet. <a href="/data_list.html">Browse buildings</a>{' '}
          and click the favorite button to save some.
        </p>
      ) : (
        <div className="card-grid">
          {favorites.map((b) => (
            <div key={b.name} className="card">
              <img src={b.image} alt={b.name} />
              <h2>{b.name}</h2>
              <p>{b.location} · {b.year}</p>
              <button onClick={() => removeFavorite(b.name)}>
                <ThumbsUp size={18} fill="currentColor" /> Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}