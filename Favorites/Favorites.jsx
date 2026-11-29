import { useState, useEffect } from 'react';
import { ThumbsUp } from 'lucide-react';
import { Link } from 'react-router';
import data from '../Datalist/data.json';


export default function Favorites() {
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
      <title>Favorite | Historical Buildings Explorer</title>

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
            No favorited buildings yet. <Link to="/buildings">Browse buildings</Link>{' '}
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
                  <Link
                    className="card-link"
                    to={`/buildings/${data.find((building) => building.name === entry.name)?.wikidataId ?? entry.wikidataId}`}
                  >
                    <>
                      <img src={entry.image} alt={entry.name} />
                      <h2>{entry.name}</h2>
                      <p>{entry.location}</p>
                    </>
                  </Link>
                </div>
            ))}
          </div>
        )}
      </main>
    </>
  );
}