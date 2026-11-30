import { useEffect, useState } from 'react';

import data from '../Datalist/data.json';

const COOLDOWN = 5;

export default function Slideshow() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = setInterval(() => {
      setCurrent((index) => (index + 1) % data.length);
    }, COOLDOWN * 1000);

    return () => clearInterval(timer);
  }, []);

  const previous = (current - 1 + data.length) % data.length;

  return (
    <div className="home-slideshow" aria-hidden="true">
      {data.map((building, index) => {
        let state = '';
        if (index === current) state = 'is-active';
        else if (index === previous) state = 'is-leaving';

        return (
          <img
            key={building.wikidataId}
            className={`home-slide ${state}`}
            src={building.image}
            alt=""
          />
        );
      })}

      <p className="home-slide-caption">{data[current].name}</p>
    </div>
  );
}