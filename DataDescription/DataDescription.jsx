import { Link, useParams } from 'react-router';
import { useState, useEffect } from 'react';
import { getBuildingDataById, isBuilding } from '../Services/WikiDataService';
import Detail from './Detail';
import './datadescription.css';


export default function DataDescription() {
  const { id } = useParams();
  const [building, setBuilding] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [validBuilding, setValidBuilding] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function fetchBuilding() {
      setLoading(true);
      setError(null);
      setBuilding(null);
      setValidBuilding(false);

      try {
        const isValid = await isBuilding(id);
        if (cancelled) return;
        setValidBuilding(isValid);

        if (!isValid) {
          return;
        }

        const buildingData = await getBuildingDataById(id);
        if (!cancelled) setBuilding(buildingData);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchBuilding();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return <main className="page description-page"><p>Loading building...</p></main>;
  }

  if (error) {
    return <main className="page description-page"><p role="alert">{error}</p></main>;
  }

  if (!validBuilding) {
    return (
      <main className="page description-page">
        <p>This QID does not correspond to a building</p>
        <Link to="/buildings" className="back-link">Browse buildings</Link>
      </main>
    );
  }

  const buildingDetails = building?.[0];

  return (
    <>
      <title>
        {buildingDetails
          ? `${buildingDetails.buildingLabel?.value} | Historical Buildings Explorer`
          : 'Building not found | Historical Buildings Explorer'}
      </title>

      {buildingDetails ? (
        <Detail key={id} building={buildingDetails} wikidataId={id} />
      ) : (
        <main className="page description-page">
          <Link to="/buildings" className="back-link">← Browse other buildings</Link>
          <section className="not-found">
            <h1 className="page-title">Building not found</h1>
            <p>Couldn't find this in data set</p>
          </section>
        </main>
      )}
    </>
  );
}
