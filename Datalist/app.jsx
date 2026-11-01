import { useState } from 'react';

import SearchBar from './SearchBar';
import UpdateList from './UpdateList';
import data from './data.json';

export default function App() {
  const [query, setQuery] = useState('');
  const [country, setCountry] = useState('');
  const [sortBy, setSortBy] = useState('name-asc');
  const countries = [...new Set(
    data.map((entry) => entry.location.split(',').at(-1).trim())
  )].sort();
  const hasConstructionDates = data.some(
    (entry) =>
      entry.firstyear !== undefined &&
      entry.firstyear !== null &&
      entry.firstyear !== '' &&
      Number.isFinite(Number(entry.firstyear))
  );

  return (
    <>
      <div className="filter-controls">
        <SearchBar query={query} onQueryChange={setQuery} />
        <label className="country-filter">
          Filter by country
          <select
            value={country}
            onChange={(event) => setCountry(event.target.value)}
          >
            <option value="">All countries</option>
            {countries.map((countryName) => (
              <option key={countryName} value={countryName}>
                {countryName}
              </option>
            ))}
          </select>
        </label>
        <label className="sort-filter">
          Sort by
          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
          >
            <option value="name-asc">Name (A–Z)</option>
            <option value="name-desc">Name (Z–A)</option>
            {hasConstructionDates && (
              <>
                <option value="date-asc">Date (oldest first)</option>
                <option value="date-desc">Date (newest first)</option>
              </>
            )}
          </select>
        </label>
      </div>
      <UpdateList query={query} country={country} sortBy={sortBy} />
    </>
  );
}