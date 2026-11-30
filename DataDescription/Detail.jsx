import { useState } from 'react';
import { Link } from 'react-router';
import {
  Bookmark,
  CalendarDays,
  ExternalLink,
  Landmark,
  MapPin,
  Palette,
  UserRound
} from 'lucide-react';
import data from '../Datalist/data.json';

function readFavorites() {
  try {
    const favorites = JSON.parse(localStorage.getItem('favorites')) ?? [];
    return Array.isArray(favorites) ? favorites : [];
  } catch {
    return [];
  }
}

function formatYear(date) {
  const year = date?.match(/^([+-]?\d+)-/)?.[1];
  if (!year) return 'Unknown';

  const numericYear = Number(year);
  return numericYear < 0 ? `${Math.abs(numericYear)} BCE` : String(numericYear);
}

export default function BuildingDetail({ building, wikidataId }) {
  const name = building.buildingLabel?.value || 'Untitled building';
  const location = [
    building.locationLabel?.value,
    building.countryLabel?.value
  ].filter((value, index, values) => value && values.indexOf(value) === index).join(', ');
  const year = formatYear(building.date?.value);
  const image = building.image?.value;
  const description = building.description?.value;
  const coordinateMatch = building.coordinate?.value?.match(
    /^Point\(([-\d.]+)\s+([-\d.]+)\)$/
  );
  const longitude = coordinateMatch?.[1];
  const latitude = coordinateMatch?.[2];
  const osmUrl = longitude && latitude
    ? `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=15/${latitude}/${longitude}`
    : null;

  const [isSaved, setIsSaved] = useState(() =>
    readFavorites().some((entry) => entry.wikidataId === wikidataId || entry.name === name)
  );

  function toggleSaved() {
    const favorites = readFavorites();
    const alreadySaved = favorites.some(
      (entry) => entry.wikidataId === wikidataId || entry.name === name
    );
    const updatedFavorites = alreadySaved
      ? favorites.filter((entry) => entry.wikidataId !== wikidataId && entry.name !== name)
      : [
          ...favorites,
          {
            name,
            wikidataId,
            location,
            year,
            image: image || ''
          }
        ];

    localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
    setIsSaved(!alreadySaved);
  }

  const facts = [
    { label: 'Completed', value: year, Icon: CalendarDays },
    { label: 'Architect', value: building.architectLabel?.value || 'Not listed', Icon: UserRound },
    { label: 'Architectural style', value: building.styleLabel?.value || 'Not listed', Icon: Palette },
    { label: 'Country', value: building.countryLabel?.value || 'Not listed', Icon: Landmark }
  ];

  const moreBuildings = data
    .filter((entry) => entry.wikidataId !== wikidataId)
    .slice(0, 3);

  return (
    <main className="building-detail-page">
      <nav className="detail-breadcrumb" aria-label="Breadcrumb">
        <Link to="/buildings">Explore</Link>
        {location && (
          <>
            <span aria-hidden="true">/</span>
            <span>{location}</span>
          </>
        )}
        <span aria-hidden="true">/</span>
        <span aria-current="page">{name}</span>
      </nav>

      <div className="building-gallery">
        {image ? (
          <img src={image} alt={name} />
        ) : (
          <div className="gallery-placeholder">
            <Landmark size={32} aria-hidden="true" />
            <span>No photograph available</span>
          </div>
        )}
      </div>

      <section className="building-heading">
        <div>
          {location && (
            <p className="building-location">
              <MapPin size={16} aria-hidden="true" />
              {location}
            </p>
          )}
          <h1 className="page-title">{name}</h1>
        </div>
        <button
          className={`save-building-button${isSaved ? ' is-saved' : ''}`}
          type="button"
          aria-pressed={isSaved}
          onClick={toggleSaved}
        >
          <Bookmark size={16} fill={isSaved ? 'currentColor' : 'none'} aria-hidden="true" />
          {isSaved ? 'Saved' : 'Save building'}
        </button>
      </section>

      <dl className="building-fact-grid" aria-label="Building facts">
        {facts.map(({ label, value, Icon }) => (
          <div className="building-fact-card" key={label}>
            <span className="building-fact-icon">
              <Icon size={17} aria-hidden="true" />
            </span>
            <div>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          </div>
        ))}
      </dl>

      <div className="building-content-grid">
        <div className="building-main-content">
          <section className="detail-section">
            <h2>Overview</h2>
            <p>
              {description || 'No description is available for this building yet.'}
            </p>
          </section>

          {year !== 'Unknown' && (
            <section className="detail-section building-history">
              <h2>Historical record</h2>
              <ol className="building-timeline">
                <li>
                  <span className="timeline-marker" aria-hidden="true" />
                  <strong>{year}</strong>
                  <span>Construction date recorded</span>
                </li>
              </ol>
            </section>
          )}
        </div>

        <aside className="building-sidebar">
          <section className="detail-side-card">
            <h2>Location</h2>
            <div className="location-preview">
              <MapPin size={23} aria-hidden="true" />
              <span>{location || 'Location not listed'}</span>
            </div>
            {osmUrl ? (
              <a className="detail-external-link" href={osmUrl} target="_blank" rel="noreferrer">
                View map <ExternalLink size={14} aria-hidden="true" />
              </a>
            ) : (
              <p className="location-unavailable">Map coordinates are not available.</p>
            )}
          </section>

          <section className="detail-side-card source-card">
            <h2>Building record</h2>
            <p>Explore the source record for more information about this building.</p>
            <a
              className="detail-external-link"
              href={`https://www.wikidata.org/wiki/${wikidataId}`}
              target="_blank"
              rel="noreferrer"
            >
              View Wikidata record <ExternalLink size={14} aria-hidden="true" />
            </a>
          </section>
        </aside>
      </div>

      {moreBuildings.length > 0 && (
        <section className="more-buildings">
          <div className="more-buildings-heading">
            <div>
              <h2>Explore more buildings</h2>
              <p>Discover more places from the collection.</p>
            </div>
            <Link to="/buildings">See all buildings <span aria-hidden="true">→</span></Link>
          </div>
          <div className="more-buildings-grid">
            {moreBuildings.map((entry) => (
              <Link
                className="more-building-card"
                key={entry.wikidataId}
                to={`/buildings/${entry.wikidataId}`}
              >
                <img src={entry.image} alt="" />
                <div>
                  <h3>{entry.name}</h3>
                  <p>{entry.location}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
