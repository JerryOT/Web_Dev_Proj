import { Link, useParams } from 'react-router';
import { useState, useEffect } from 'react';
import { getBuildingDataById, isBuilding, getBuildingArticle } from '../Services/WikiDataService';
import {getSketchfabModels} from '../Services/sketchfabservice.js';
import Detail from './Detail';
import './datadescription.css';


export default function DataDescription() {
  const { id } = useParams();
  const [building, setBuilding] = useState(null);
  const [wikipediaData, setWikipediaData] = useState(null)
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [validBuilding, setValidBuilding] = useState(false);
  const [sketchfabModelId, setSketchfabModelId] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchBuilding() {
      setLoading(true);
      setError(null);
      setBuilding(null);
      setValidBuilding(false);
      setWikipediaData(null);


      try {
        const isValid = await isBuilding(id);
        if (cancelled) return;
        setValidBuilding(isValid);

        if (!isValid) {
          return;
        }

        const buildingData = await getBuildingDataById(id);
        if (!cancelled) setBuilding(buildingData);

        const wikiArticleTitle = buildingData[0]?.articleTitle?.value ?? null;
        const modelSearchName = buildingData[0]?.buildingLabel?.value ?? null;


        if(wikiArticleTitle){
          const description = await getBuildingArticle(wikiArticleTitle);
          setWikipediaData(description);
        }

        if(modelSearchName){
          const models = await getSketchfabModels(modelSearchName);
          if(models.length > 0){
            const sketchfabModelId = models[0].uid;
            setSketchfabModelId(sketchfabModelId);
          }
        }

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
    return (
      <main className="page description-page">
        <section className="detail-state" role="status">
          <p>Loading building details...</p>
        </section>
      </main>
    );
  }

  if (error) {
    return (
      <main className="page description-page">
        <section className="detail-state" role="alert">
          <h1>Couldn’t load this building</h1>
          <p>{error}</p>
          <Link className="button button-secondary" to="/buildings">Back to exploring</Link>
        </section>
      </main>
    );
  }

  if (!validBuilding) {
    return (
      <main className="page description-page">
        <section className="detail-state">
          <h1>Building not found</h1>
          <p>This identifier doesn’t match a building in the collection.</p>
          <Link to="/buildings" className="button button-primary">Browse buildings</Link>
        </section>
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
        <Detail key={id} building={buildingDetails} wikidataId={id} buildingArticle = {wikipediaData} sketchfabModelId = {sketchfabModelId} />
      ) : (
        <main className="page description-page">
          <section className="detail-state">
            <h1 className="page-title">Building not found</h1>
            <p>We couldn’t find this building in the collection.</p>
            <Link to="/buildings" className="button button-primary">Browse buildings</Link>
          </section>
        </main>
      )}
    </>
  );
}
