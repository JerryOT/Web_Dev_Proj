import { Link, useParams } from 'react-router';
import { useState, useEffect, isValidElement } from 'react';
import { getBuildingDataById, isBuilding, getBuildingArticle } from '../Services/WikiDataService'
import Detail from './Detail';
import data from '../Datalist/data.json';
import './datadescription.css';


export default function DataDescription() {
  const { id } = useParams();
  const [building, setBuilding] = useState(null);
  const [wikipediaData, setWikipediaData] = useState(null)
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [validBuilding, setValidBuilding] = useState(false);


  useEffect(() => {
    async function fetchBuilding() {
      try {
        // clear states whenever data loads
        setError(null);
        setLoading(true);
        setError(null);
        setBuilding(null);
        setWikipediaData(null);
        setValidBuilding(false);

        const isValid = await isBuilding(id);
        setValidBuilding(isValid);

        if(!isValid){
          return;
        }


        const data = await getBuildingDataById(id);

        if(!data){
          return;
        }
        setBuilding(data);
        console.error(data)

        const wikiArticleTitle = data[0]?.articleTitle?.value ?? null;

        if(wikiArticleTitle){
          const description = await getBuildingArticle(wikiArticleTitle);
          setWikipediaData(description);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
      fetchBuilding();
  }, [id]);

  if (loading) return <p>Loading building...</p>;

  if (error) return <p>{error}</p>;

  if (!validBuilding) {
    return <p>This QID does not correspond to a building</p>;
  }

  const buildingDetails = building?.[0];

  return (
    <>
      <title>
        {buildingDetails
          ? `${buildingDetails.buildingLabel?.value} | Historical Buildings Explorer`
          : 'Building not found | Historical Buildings Explorer'}
      </title>

      <main className="page description-page">
        <Link to="/buildings" className="back-link">
          ← Browse other buildings
        </Link>

        {buildingDetails ? (
          <Detail building={buildingDetails} buildingArticle={wikipediaData} />
        ) : (
          <section className="not-found">
            <h1 className="page-title">Building not found</h1>
            <p>
              Couldn't find this in data set
            </p>
          </section>
        )}
      </main>
    </>
  );
}
