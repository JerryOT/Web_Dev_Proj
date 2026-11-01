import data from './data.json';

function getConstructionYear(entry) {
  if (entry.firstyear === undefined || entry.firstyear === null || entry.firstyear === '') {
    return null;
  }

  const year = Number(entry.firstyear);
  return Number.isFinite(year) ? year : null;
}

export default function UpdateList({ query, country, sortBy }) {
  const q = query.toLowerCase().trim();
  const filtered = data
    .filter(
      (entry) =>
        (entry.name.toLowerCase().includes(q) ||
          entry.location.toLowerCase().includes(q)) &&
        (!country || entry.location.split(',').at(-1).trim() === country)
    )
    .sort((first, second) => {
      if (sortBy === 'date-asc' || sortBy === 'date-desc') {
        const firstYear = getConstructionYear(first);
        const secondYear = getConstructionYear(second);

        if (firstYear === null || secondYear === null) {
          if (firstYear === secondYear) return first.name.localeCompare(second.name);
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
            <img src={entry.image} alt={entry.name} />
            <h2>{entry.name}</h2>
            <p>{entry.location}</p>
          </div>
        ))
      ) : (
        <p className="empty-state">No buildings match the selected filters.</p>
      )}
    </div>
  );
}