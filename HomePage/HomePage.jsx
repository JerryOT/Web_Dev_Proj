import { Link } from 'react-router';
import { Bookmark, Landmark, MapPin } from 'lucide-react';

import HomePageAnimation from './HomePageAnimation';
import ShineButton from '../Shared/ShineButton';
import './home_page.css';

const features = [
  {
    title: 'Browse historic places',
    description: 'Explore buildings from different eras, regions, and architectural traditions.',
    to: '/buildings',
    Icon: Landmark
  },
  {
    title: 'Save your discoveries',
    description: 'Keep an easy-to-return-to collection of the places that catch your eye.',
    to: '/favorites',
    Icon: Bookmark
  },
  {
    title: 'Learn their stories',
    description: 'Open a building record for its history, location, and source information.',
    to: '/buildings',
    Icon: MapPin
  }
];

export default function HomePage() {
  return (
    <>
      <title>Historical Buildings Explorer</title>

      <main className="page home-page">
        <section className="home-hero">
          <div className="home-hero-copy">
            <p className="home-eyebrow">Explore historic architecture</p>
            <h1>Discover places that shaped history.</h1>
            <p className="home-lead">
              Find remarkable buildings from around the world, learn what makes
              them special, and save the ones you want to revisit.
            </p>

            <div className="home-actions">
              <ShineButton to="/buildings" className="button-primary">
                Explore buildings
              </ShineButton>
              <ShineButton to="/favorites" className="button-secondary">
                View saved
              </ShineButton>
            </div>
          </div>

          <div className="home-hero-image">
            <HomePageAnimation />
          </div>
        </section>

        <section className="home-explore" aria-labelledby="home-explore-heading">
          <div className="home-section-heading">
            <p className="home-eyebrow">A world of history</p>
            <h2 id="home-explore-heading">Explore at your own pace.</h2>
          </div>

          <div className="home-feature-grid">
            {features.map(({ title, description, to, Icon }) => (
              <Link className="home-feature-card" to={to} key={title}>
                <span className="home-feature-icon">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="home-feature-link">Explore <span aria-hidden="true">→</span></span>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}