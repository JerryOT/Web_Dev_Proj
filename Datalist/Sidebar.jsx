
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
        <h2>Filters</h2>
        <button type="button" onClick={onReset}>Reset</button>
      </div>

      <div className="filter-section">
        <button
          type="button"
          className="section-heading"
          onClick={() => toggleSection('country')}
          aria-expanded={openSections.country}
          aria-controls="country-filter-options"
        >
          <h3>Country</h3>
          <span aria-hidden="true">{openSections.country ? '⌃' : '⌄'}</span>
        </button>

        {openSections.country && (
          <div className="filter-options" id="country-filter-options">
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

      <div className="filter-section">
        <button
          type="button"
          className="section-heading"
          onClick={() => toggleSection('period')}
          aria-expanded={openSections.period}
          aria-controls="period-filter-options"
        >
          <h3>Period</h3>
          <span aria-hidden="true">{openSections.period ? '⌃' : '⌄'}</span>
        </button>

        {openSections.period && (
          <div className="filter-options" id="period-filter-options">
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
