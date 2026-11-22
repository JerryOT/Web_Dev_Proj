import { ThumbsUp } from 'lucide-react';
import { Link } from 'react-router';
import data from './data.json';


function getConstructionYear(entry) {
  if (entry.year === undefined || entry.year === null || entry.year === '') {
    return null;
  }

  const year = Number(entry.year);
  return Number.isFinite(year) ? year : null;
}

function getPeriod(year) {
  if (year === null) return null;
  if (year < 1200) return 'Before 1200';
  if (year < 1600) return '1200–1600';
  if (year <= 1900) return '1600–1900';
  return 'After 1900';
}


export default function UpdateList({
  query,
  selectedCountries,
  selectedPeriods,
  sortBy,
  favorites,
  onToggleFavorite
}) {
  const q = query.toLowerCase().trim();

  const filtered = data
    .filter((entry) => {
      const country = entry.location.split(',').at(-1).trim();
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
        filtered.map((entry) => (
          <div className="card" key={entry.name}>
            <button
              className={`favorite-button ${favorites.some((item) => item.name === entry.name)
                ? 'active'
                : ''
                }`}
              onClick={() => onToggleFavorite(entry)}
            >
              <ThumbsUp
                size={20}
                fill={
                  favorites.some((item) => item.name === entry.name)
                    ? 'currentColor'
                    : 'none'
                } />
            </button>
            <Link className="card-link" to={`/buildings/${encodeURIComponent(entry.name)}`}>
              <img src={entry.image} alt={entry.name} />
              <h2>{entry.name}</h2>
              <p>{entry.location}</p>
            </Link>
          </div>
        ))
      ) : (
        <p className="empty-state">
          No buildings match the selected filters.
        </p>
      )}
    </div>
  );
}