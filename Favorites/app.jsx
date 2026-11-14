import SharedHeader from '../Shared/SharedHeader';

import { useState, useEffect } from 'react';
import { ThumbsUp } from 'lucide-react';
import data from '../Datalist/data.json';


function getDescriptionUrl(building) {
  const name = building.name ?? data.find((entry) => entry.name === building.name)?.name;
  return name ? `data_description.html?id=${encodeURIComponent(name)}` : null;
}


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
            {favorites.map((entry) => (
              <div key={entry.name} className="card">
                  <button
                    className="favorite-button active"
                    onClick={() => removeFavorite(entry.name)}
                    aria-label={`Remove ${entry.name} from saved`}
                  >
                    <ThumbsUp size={20} fill="currentColor" />
                  </button>
                  <a className="card-link" href={`data_description.html?name=${encodeURIComponent(entry.name)}`}>
                    <>
                      <img src={entry.image} alt={entry.name} />
                      <h2>{entry.name}</h2>
                      <p>{entry.location}</p>
                    </>
                  </a>
                </div>
            ))}
          </div>
        )}
      </main>
    </>
  );
}