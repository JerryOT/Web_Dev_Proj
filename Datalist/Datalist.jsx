import { useState, useEffect } from 'react';

import SearchBar from './SearchBar';
import UpdateList from './UpdateList';
import Sidebar from './Sidebar';
import { getBuildings } from '../Services/WikiDataService';
import './datalist.css';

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


export default function Datalist() {
  const [buildings, setBuildings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('');
  const [selectedCountries, setSelectedCountries] = useState([]);
  const [selectedPeriods, setSelectedPeriods] = useState([]);
  const [sortBy, setSortBy] = useState('name-asc');

  useEffect(() => {
    let cancelled = false;

    getBuildings()
      .then((results) => {
        if (!cancelled) setBuildings(results);
      })
      .catch((fetchError) => {
        if (!cancelled) {
          setError(
            fetchError instanceof Error
              ? fetchError.message
              : 'Failed to retrieve buildings from Wikidata'
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const countries = [...new Set(
    buildings
      .map((building) => building.country)
      .filter((country) => country && country !== 'Unknown')
  )].sort();
  const countryCounts = Object.fromEntries(
    countries.map((country) => [
      country,
      buildings.filter((building) => building.country === country).length
    ])
  );
  const periodCounts = Object.fromEntries(
    periods.map((period) => [
      period,
      buildings.filter((building) => getPeriod(building.year) === period).length
    ])
  );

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
        (item) => item.wikidataId === building.wikidataId || item.name === building.name
      );

      if (alreadyFavorite) {
        return previous.filter(
          (item) => item.wikidataId !== building.wikidataId && item.name !== building.name
        );
      }

      return [...previous, building];
    });
  }

  return (
    <>
      <title>Browse | Historical Buildings Explorer</title>

      <main className="page browse-page">
        <h1 className="sr-only">Browse historical buildings</h1>
        <section className="browse-search-area" aria-label="Search and active filters">
          <SearchBar query={query} onQueryChange={setQuery} />
          {(selectedCountries.length > 0 || selectedPeriods.length > 0) && (
            <div className="active-filters">
              <span className="active-filters-label">Active filters:</span>
              {selectedCountries.map((country) => (
                <button
                  className="filter-chip"
                  key={country}
                  type="button"
                  onClick={() => toggleCountry(country)}
                  aria-label={`Remove ${country} country filter`}
                >
                  {country}<span aria-hidden="true"> ×</span>
                </button>
              ))}
              {selectedPeriods.map((period) => (
                <button
                  className="filter-chip"
                  key={period}
                  type="button"
                  onClick={() => togglePeriod(period)}
                  aria-label={`Remove ${period} period filter`}
                >
                  {period}<span aria-hidden="true"> ×</span>
                </button>
              ))}
              <button className="clear-filters-button" type="button" onClick={resetFilters}>
                Clear all
              </button>
            </div>
          )}
        </section>

        {loading ? (
          <p className="list-status" role="status">Loading buildings from Wikidata...</p>
        ) : error ? (
          <p className="list-status" role="alert">{error}</p>
        ) : (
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
                buildings={buildings}
                query={query}
                selectedCountries={selectedCountries}
                selectedPeriods={selectedPeriods}
                sortBy={sortBy}
                onSortChange={setSortBy}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
              />
            </section>
          </div>
        )}
      </main>
    </>
  );
}