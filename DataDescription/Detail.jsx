export default function BuildingDetail({ building }) {
  return (
    <article className="building-detail">
      <img src={building.image?.value} alt={building.buildingLabel?.value} />

      <div className="building-info">
        <h1 className="page-title">{building.buildingLabel?.value}</h1>

        <dl className="building-facts">

          <dt>Location</dt>
          <dd>{building.locationLabel?.value}</dd>

          <dt>Built</dt>
          <dd>{building.date?.value || 'Unknown'}</dd>

          <dt>Style</dt>
          <dd>{building.styleLabel?.value}</dd>
          
        </dl>

        {building.description ? (
          <p className="building-description">{building.description?.value}</p>
        ) : (
          <p className="building-description missing">
            No description available yet.
          </p>
        )}
      </div>
    </article>
  );
}