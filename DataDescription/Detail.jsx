import Map from './Map'

export default function BuildingDetail({ building, buildingArticle}) {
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
        <Map position={building.coordinate.value} title = {building.buildingLabel.value}>
          
        </Map>
        {buildingArticle ? (
          // <p className="building-description">{building.description?.value}</p>
          <p className="building-description">{buildingArticle}</p>

        ) : (
          <p className="building-description missing">
            No description available yet.
          </p>
        )}
      </div>

    </article>
  );
}