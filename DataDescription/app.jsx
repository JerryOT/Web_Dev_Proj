import SharedHeader from '../Shared/SharedHeader';

import { useEffect } from 'react';

import Detail from './Detail';
import data from '../Datalist/data.json';


function getNameFromUrl() {
  return new URLSearchParams(window.location.search).get('name');
}

export default function App() {
  const name = getNameFromUrl();
  const building = data.find((entry) => entry.name === name);

  useEffect(() => {
    document.title = building
      ? `${building.name} | Historical Buildings Explorer`
      : 'Building not found | Historical Buildings Explorer';
  }, [building]);

  return (
    <>
      <SharedHeader />

      <main className="page description-page">
        <a href="data_list.html" className="back-link">
          ← Browse other buildings
        </a>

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
