import SharedHeader from '../Shared/SharedHeader';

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
    <>
      <SharedHeader current="favorite" />

      <main className="page">
        <div className="page-header">
          <div>
            <h1 className="page-title">Favorite Buildings</h1>
            <p className="page-subtitle">
              {favorites.length === 1
                ? '1 building favorited'
                : `${favorites.length} buildings favorited`}
            </p>
          </div>
        </div>

        {favorites.length === 0 ? (
          <p>
            No favorited buildings yet. <a href="/data_list.html">Browse buildings</a>{' '}
            and click the favorite button to save some.
          </p>
        ) : (
          <div className="card-grid">
            {favorites.map((b) => (
              <div key={b.name} className="card">
                <img src={b.image} alt={b.name} />
                <h2>{b.name}</h2>
                <p>{b.location} · {b.year}</p>
                <div className="favorite-remove">
                  <button onClick={() => removeFavorite(b.name)}>
                    <ThumbsUp size={16} fill="currentColor" /> Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </>
  );
}