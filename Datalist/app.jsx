import SharedHeader from '../Shared/SharedHeader';

import { useState, useEffect} from 'react';

import SearchBar from './SearchBar';
import UpdateList from './UpdateList';
import Sidebar from './Sidebar';
import data from './data.json';

const periods = [
  'Before 1200',
  '1200–1600',
  '1600–1900',
  'After 1900'
];

function getPeriod(year) {
  if (!Number.isFinite(year)) return null;
  if (year < 1200) return 'Before 1200';
  if (year < 1600) return '1200–1600';
  if (year <= 1900) return '1600–1900';
  return 'After 1900';
}


export default function App() {
  
  const [query, setQuery] = useState('');
  const [selectedCountries, setSelectedCountries] = useState([]);
  const [selectedPeriods, setSelectedPeriods] = useState([]);
  const [sortBy, setSortBy] = useState('name-asc');

  const countries = [...new Set(
    data.map((entry) => entry.location.split(',').at(-1).trim())
  )].sort();
  const countryCounts = {};
  const periodCounts = {};

  countries.forEach((country) => {
    countryCounts[country] = data.filter(
      (entry) => entry.location.split(',').at(-1).trim() === country
    ).length;
  });

  periods.forEach((period) => {
    periodCounts[period] = data.filter(
      (entry) => getPeriod(Number(entry.year)) === period
    ).length;
  });

  function toggleCountry(country) {
    setSelectedCountries((previous) =>
      previous.includes(country)
        ? previous.filter((item) => item !== country)
        : [...previous, country]
    );
  }

  function togglePeriod(period) {
    setSelectedPeriods((previous) =>
      previous.includes(period)
        ? previous.filter((item) => item !== period)
        : [...previous, period]
    );
  }

  function resetFilters() {
    setSelectedCountries([]);
    setSelectedPeriods([]);
  }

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

function toggleFavorite(building) {
  setFavorites((previous) => {
    const alreadyFavorite = previous.some(
      (item) => item.name === building.name
    );

    if (alreadyFavorite) {
      return previous.filter(
        (item) => item.name !== building.name
      );
    }

    return [...previous, building];
  });
}

  return (
    <>
      <SharedHeader current="browse" />

      <main className="page">
        <div className="page-header">
          <div>
              <h1 className="page-title">Browse Buildings</h1>
          </div>

          <SearchBar
              query={query}
              onQueryChange={setQuery}
          />
        </div>

        <div className="layout">
          <Sidebar
            countries={countries}
            selectedCountries={selectedCountries}
            onCountryChange={toggleCountry}
            selectedPeriods={selectedPeriods}
            onPeriodChange={togglePeriod}
            countryCounts={countryCounts}
            periodCounts={periodCounts}
            onReset={resetFilters}
          />
          <section className="results-area" aria-label="Results">
            <UpdateList
              query={query}
              selectedCountries={selectedCountries}
              selectedPeriods={selectedPeriods}
              sortBy={sortBy}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
          </section>
        </div>
      </main>
    </>
  );
}