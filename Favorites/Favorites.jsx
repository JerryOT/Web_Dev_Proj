import { useState, useEffect } from 'react';
import { Bookmark, Search } from 'lucide-react';
import { Link } from 'react-router';
import data from '../Datalist/data.json';
import './favorites.css';

function getSavedYear(entry) {
  const value = String(entry.year ?? '').trim();
  const match = value.match(/^([+-]?\d+)(?:\s*(BCE))?$/i);
  if (!match) return null;

  const year = Number(match[1]);
  return Number.isFinite(year)
    ? (/BCE/i.test(match[2] || '') ? -Math.abs(year) : year)
    : null;
}

function hasYear(entry) {
  return getSavedYear(entry) !== null;
}

export default function Favorites() {
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('favorites')) || [];
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('name-asc');

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  function removeFavorite(name) {
    setFavorites((previous) => previous.filter((b) => b.name !== name));
  }

  const searchTerm = query.trim().toLowerCase();
  const visibleFavorites = favorites
    .filter((entry) =>
      `${entry.name} ${entry.location}`.toLowerCase().includes(searchTerm)
    )
    .sort((first, second) => {
      if (sortBy === 'date-asc' || sortBy === 'date-desc') {
        const firstYear = getSavedYear(first);
        const secondYear = getSavedYear(second);
        const firstHasYear = hasYear(first);
        const secondHasYear = hasYear(second);

        if (firstHasYear !== secondHasYear) return firstHasYear ? -1 : 1;
        if (!firstHasYear) return first.name.localeCompare(second.name);
        return sortBy === 'date-asc' ? firstYear - secondYear : secondYear - firstYear;
      }

      const nameOrder = first.name.localeCompare(second.name);
      return sortBy === 'name-desc' ? -nameOrder : nameOrder;
    });

  const locationCount = new Set(favorites.map((entry) => entry.location).filter(Boolean)).size;
  const datedCount = favorites.filter(hasYear).length;

  return (
    <>
      <title>Saved buildings | Historical Buildings Explorer</title>

      <main className="page saved-page">
        <header className="saved-page-header">
            <div className="saved-page-intro">
                <p className="saved-eyebrow">Personal collection</p>
                <h1 className="page-title">Saved buildings</h1>
                <p className="page-subtitle">
                  Keep meaningful places together and find them again whenever you want.
                </p>
          </div>
            <dl className="collection-stats">
                <div>
                  <dt>Saved buildings</dt>
                  <dd>{favorites.length}</dd>
                </div>
                <div>
                  <dt>Locations</dt>
                  <dd>{locationCount}</dd>
                </div>
                <div>
                  <dt>With dates</dt>
                  <dd>{datedCount}</dd>
                </div>
            </dl>
        </header>

        <div className="saved-layout">
            <aside className="saved-sidebar">
                <h2>Your collection</h2>
                <div className="collection-active" aria-current="page">
                  <Bookmark size={15} aria-hidden="true" />
                  <span>All saved</span>
                  <strong>{favorites.length}</strong>
                </div>
                <div className="collection-tip">
                  <h3>Keep exploring</h3>
                  <p>Save buildings as you browse to collect places worth remembering.</p>
                  <Link to="/buildings">Browse buildings <span aria-hidden="true">→</span></Link>
                </div>
            </aside>

            <section className="saved-results" aria-label="Saved buildings">
                <form
                  className="saved-toolbar"
                  role="search"
                  onSubmit={(event) => event.preventDefault()}
                >
                  <Search size={17} aria-hidden="true" />
                  <input
                    type="search"
                    aria-label="Search saved buildings"
                    placeholder="Search your saved buildings"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                  />
                  <button type="submit">Search</button>
                </form>

                <div className="saved-results-heading">
                  <div>
                    <h2>All saved</h2>
                    <p>{visibleFavorites.length} in your collection</p>
                  </div>
                  <label className="sort-control">
                    <span>Sort:</span>
                    <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
                      <option value="name-asc">Name A–Z</option>
                      <option value="name-desc">Name Z–A</option>
                      <option value="date-asc">Oldest first</option>
                      <option value="date-desc">Newest first</option>
                    </select>
                  </label>
                </div>

                {visibleFavorites.length === 0 ? (
                  <div className="saved-empty-state">
                    <Bookmark size={24} aria-hidden="true" />
                    <h3>{favorites.length === 0 ? 'Your collection is empty' : 'No saved buildings found'}</h3>
                    <p>
                      {favorites.length === 0
                        ? 'Browse the collection and save buildings you want to revisit.'
                        : 'Try a different search term.'}
                    </p>
                    {favorites.length === 0 && (
                      <Link className="button button-primary" to="/buildings">
                        Explore buildings
                      </Link>
                    )}
                  </div>
                ) : (
                  <div className="card-grid saved-card-grid">
                    {visibleFavorites.map((entry) => {
                      const wikidataId = data.find((building) => building.name === entry.name)?.wikidataId
                        ?? entry.wikidataId;

                      return (
                        <div key={entry.wikidataId ?? entry.name} className="card">
                          <button
                            className="favorite-button active"
                            type="button"
                            onClick={() => removeFavorite(entry.name)}
                            aria-label={`Remove ${entry.name} from saved buildings`}
                          >
                            <Bookmark size={17} fill="currentColor" aria-hidden="true" />
                          </button>
                          <Link className="card-link" to={`/buildings/${wikidataId}`}>
                            {entry.image ? (
                              <img src={entry.image} alt={entry.name} />
                            ) : (
                              <div className="card-image-placeholder" role="img" aria-label={`No image for ${entry.name}`}>
                                No image available
                              </div>
                            )}
                            <div className="card-copy">
                              <div className="saved-card-title">
                                <h3>{entry.name}</h3>
                                <span>{entry.year || ''}</span>
                              </div>
                              <p>{entry.location || 'Location not listed'}</p>
                            </div>
                          </Link>
                        </div>
                      );
                    })}
                  </div>
                )}
            </section>
        </div>
      </main>
    </>
  );
}