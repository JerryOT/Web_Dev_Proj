export default function BuildingDetail({ building }) {
  return (
    <article className="building-detail">
      <img src={building.image} alt={building.name} />

      <div className="building-info">
        <h1 className="page-title">{building.name}</h1>

        <dl className="building-facts">
          <dt>Location</dt>
          <dd>{building.location}</dd>

          <dt>Built</dt>
          <dd>{building.year || 'Unknown'}</dd>

          {building.style && (
            <>
              <dt>Style</dt>
              <dd>{building.style}</dd>
            </>
          )}
        </dl>

        {building.description ? (
          <p className="building-description">{building.description}</p>
        ) : (
          <p className="building-description missing">
            No description available yet.
          </p>
        )}
      </div>
    </article>
  );
}