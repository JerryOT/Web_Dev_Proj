import data from './data.json';

export default function UpdateList({ query }) {
  const q = query.toLowerCase().trim();
  const filtered = data.filter(
    (entry) =>
      entry.name.toLowerCase().includes(q) ||
      entry.location.toLowerCase().includes(q)
  );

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
        <p>No buildings match for "{query}".</p>
      )}
    </div>
  );
}