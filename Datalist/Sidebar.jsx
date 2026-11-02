
import { useState } from 'react';

export default function Sidebar({
  countries,
  selectedCountries,
  onCountryChange,
  selectedPeriods,
  onPeriodChange,
  countryCounts,
  periodCounts,
  onReset
}) {
  const [openSections, setOpenSections] = useState({
    country: true,
    period: true
  });

  const periods = [
    'Before 1200',
    '1200–1600',
    '1600–1900',
    'After 1900'
  ];

  function toggleSection(section) {
    setOpenSections((previous) => ({
      ...previous,
      [section]: !previous[section]
    }));
  }

  return (
    <aside className="filter-sidebar">

      <div className="sidebar-heading">
        <h2>☷ Filters</h2>
        <button onClick={onReset}>Reset</button>
      </div>

      {/* COUNTRY FILTER */}
      <div className="filter-section">

        <div
          className="section-heading"
          onClick={() => toggleSection('country')}
        >
          <h3>Country</h3>
          <span>{openSections.country ? '⌃' : '⌄'}</span>
        </div>

        {openSections.country && (
          <div className="filter-options">
            {countries.map((country) => (
              <label className="filter-option" key={country}>
                <span>
                  <input
                    type="checkbox"
                    checked={selectedCountries.includes(country)}
                    onChange={() => onCountryChange(country)}
                  />
                  {country}
                </span>

                <small>{countryCounts[country] || 0}</small>
              </label>
            ))}
          </div>
        )}

      </div>

      {/* PERIOD FILTER */}
      <div className="filter-section">

        <div
          className="section-heading"
          onClick={() => toggleSection('period')}
        >
          <h3>Period</h3>
          <span>{openSections.period ? '⌃' : '⌄'}</span>
        </div>

        {openSections.period && (
          <div className="filter-options">
            {periods.map((period) => (
              <label className="filter-option" key={period}>
                <span>
                  <input
                    type="checkbox"
                    checked={selectedPeriods.includes(period)}
                    onChange={() => onPeriodChange(period)}
                  />
                  {period}
                </span>

                <small>{periodCounts[period] || 0}</small>
              </label>
            ))}
          </div>
        )}

      </div>

    </aside>
  );
}
