
import { useState } from 'react';
import { motion } from 'motion/react';

function FilterOption({ label, count, checked, onChange }) {
  return (
    <label className="filter-option">
      <span>
        <input type="checkbox" checked={checked} onChange={onChange} />
        <motion.svg
          className="filter-check"
          viewBox="0 0 16 16"
          aria-hidden="true"
          initial={false}
          animate={{ scale: checked ? [1, 1.2, 1] : 1 }}
          transition={{ duration: 0.25 }}
        >
          <motion.path
            d="M4 8.5l2.5 2.5L12 5.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={false}
            animate={{ pathLength: checked ? 1 : 0, opacity: checked ? 1 : 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          />
        </motion.svg>
        {label}
      </span>
      <small>{count}</small>
    </label>
  );
}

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
              <FilterOption
                key={country}
                label={country}
                count={countryCounts[country] || 0}
                checked={selectedCountries.includes(country)}
                onChange={() => onCountryChange(country)}
              />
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
              <FilterOption
                key={period}
                label={period}
                count={periodCounts[period] || 0}
                checked={selectedPeriods.includes(period)}
                onChange={() => onPeriodChange(period)}
              />
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
