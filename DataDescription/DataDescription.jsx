import { Link, useParams } from 'react-router';

import Detail from './Detail';
import data from '../Datalist/data.json';
import './datadescription.css';


export default function DataDescription() {
  const { name } = useParams();
  const building = data.find((entry) => entry.name === name);

  return (
    <>
      <title>
        {building
          ? `${building.name} | Historical Buildings Explorer`
          : 'Building not found | Historical Buildings Explorer'}
      </title>

      <main className="page description-page">
        <Link to="/buildings" className="back-link">
          ← Browse other buildings
        </Link>

        {building ? (
          <Detail building={building} />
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
