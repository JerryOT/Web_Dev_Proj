import { useEffect, useState } from 'react';
import { Bookmark } from 'lucide-react';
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
  onSortChange,
  favorites,
  onToggleFavorite
}) {
  const [page, setPage] = useState(1);
  const pageSize = 6;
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

  useEffect(() => {
    setPage(1);
  }, [q, selectedCountries, selectedPeriods, sortBy]);

  const pageCount = Math.ceil(filtered.length / pageSize);
  const currentPage = Math.min(page, Math.max(pageCount, 1));
  const pageItems = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <>
      <div className="results-heading">
        <div>
          <h2>Historic architecture</h2>
          <p>
            {filtered.length} {filtered.length === 1 ? 'building' : 'buildings'} found
          </p>
        </div>
        <label className="sort-control">
          <span>Sort:</span>
          <select value={sortBy} onChange={(event) => onSortChange(event.target.value)}>
            <option value="name-asc">Name A–Z</option>
            <option value="name-desc">Name Z–A</option>
            <option value="date-asc">Oldest first</option>
            <option value="date-desc">Newest first</option>
          </select>
        </label>
      </div>

      <div className="card-grid">
        {pageItems.length > 0 ? (
          pageItems.map((entry) => {
            const isFavorite = favorites.some(
              (item) => item.wikidataId === entry.wikidataId || item.name === entry.name
            );

            return (
              <div className="card" key={entry.wikidataId}>
                <button
                  className={`favorite-button${isFavorite ? ' active' : ''}`}
                  type="button"
                  aria-label={`${isFavorite ? 'Remove' : 'Add'} ${entry.name} ${isFavorite ? 'from' : 'to'} saved buildings`}
                  aria-pressed={isFavorite}
                  onClick={() => onToggleFavorite(entry)}
                >
                  <Bookmark size={18} fill={isFavorite ? 'currentColor' : 'none'} />
                </button>
                <Link className="card-link" to={`/buildings/${entry.wikidataId}`}>
                  {entry.image ? (
                    <img src={entry.image} alt={entry.name} />
                  ) : (
                    <div className="card-image-placeholder" role="img" aria-label={`No image for ${entry.name}`}>
                      No image available
                    </div>
                  )}
                  <div className="card-copy">
                    <h3>{entry.name}</h3>
                    <p>{entry.location}</p>
                  </div>
                </Link>
              </div>
            );
          })
        ) : (
          <p className="empty-state">
            No buildings match the selected search and filters.
          </p>
        )}
      </div>

      {pageCount > 1 && (
        <nav className="pagination" aria-label="Building pages">
          <button
            type="button"
            className="pagination-arrow"
            onClick={() => setPage(currentPage - 1)}
            disabled={currentPage === 1}
            aria-label="Previous page"
          >
            ‹
          </button>
          {Array.from({ length: pageCount }, (_, index) => index + 1).map((pageNumber) => (
            <button
              type="button"
              key={pageNumber}
              className="pagination-page"
              aria-current={pageNumber === currentPage ? 'page' : undefined}
              onClick={() => setPage(pageNumber)}
            >
              {pageNumber}
            </button>
          ))}
          <button
            type="button"
            className="pagination-arrow"
            onClick={() => setPage(currentPage + 1)}
            disabled={currentPage === pageCount}
            aria-label="Next page"
          >
            ›
          </button>
        </nav>
      )}
    </>
  );
}