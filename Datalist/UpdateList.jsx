import { ThumbsUp } from 'lucide-react';
import { Link } from 'react-router';

function getConstructionYear(entry) {
  return Number.isFinite(entry.year) ? entry.year : null;
}

function getPeriod(year) {
  if (year === null) return null;
  if (year < 1200) return 'Before 1200';
  if (year < 1600) return '1200–1600';
  if (year <= 1900) return '1600–1900';
  return 'After 1900';
}


export default function UpdateList({
  buildings,
  query,
  selectedCountries,
  selectedPeriods,
  sortBy,
  favorites,
  onToggleFavorite
}) {
  const q = query.toLowerCase().trim();

  const filtered = buildings
    .filter((entry) => {
      const country = entry.country;
      const year = getConstructionYear(entry);
      const period = getPeriod(year);

      const matchesQuery =
        entry.name.toLowerCase().includes(q) ||
        entry.location.toLowerCase().includes(q);

      const matchesCountry =
        selectedCountries.length === 0 ||
        selectedCountries.includes(country);

      const matchesPeriod =
        selectedPeriods.length === 0 ||
        selectedPeriods.includes(period);

      return matchesQuery && matchesCountry && matchesPeriod;
    })
    .sort((first, second) => {
      if (sortBy === 'date-asc' || sortBy === 'date-desc') {
        const firstYear = getConstructionYear(first);
        const secondYear = getConstructionYear(second);

        if (firstYear === null || secondYear === null) {
          if (firstYear === secondYear) {
            return first.name.localeCompare(second.name);
          }
          return firstYear === null ? 1 : -1;
        }

        const yearOrder = firstYear - secondYear;
        return sortBy === 'date-asc' ? yearOrder : -yearOrder;
      }

      const nameOrder = first.name.localeCompare(second.name);
      return sortBy === 'name-desc' ? -nameOrder : nameOrder;
    });

  return (
    <div className="card-grid">
      {filtered.length > 0 ? (
        filtered.map((entry) => {
          const isFavorite = favorites.some(
            (item) => item.wikidataId === entry.wikidataId || item.name === entry.name
          );

          return (
            <div className="card" key={entry.wikidataId}>
              <button
                className={`favorite-button${isFavorite ? ' active' : ''}`}
                aria-label={`${isFavorite ? 'Remove' : 'Add'} ${entry.name} ${isFavorite ? 'from' : 'to'} favorites`}
                aria-pressed={isFavorite}
                onClick={() => onToggleFavorite(entry)}
              >
                <ThumbsUp size={20} fill={isFavorite ? 'currentColor' : 'none'} />
              </button>
              <Link className="card-link" to={`/buildings/${entry.wikidataId}`}>
                {entry.image ? (
                  <img src={entry.image} alt={entry.name} />
                ) : (
                  <div className="card-image-placeholder" role="img" aria-label={`No image for ${entry.name}`}>
                    No image available
                  </div>
                )}
                <h2>{entry.name}</h2>
                <p>{entry.location}</p>
              </Link>
            </div>
          );
        })
      ) : (
        <p className="empty-state">
          No buildings match the selected filters.
        </p>
      )}
    </div>
  );
}