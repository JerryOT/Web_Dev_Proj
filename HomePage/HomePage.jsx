import { Link } from 'react-router';

import HomePageAnimation from './HomePageAnimation';
import './home_page.css';

const team = [
  { name: 'Jerry Yang', role: 'Backend lead' },
  { name: 'Matthew Macdonald', role: 'Frontend lead' },
  { name: 'Muhammad Hassan', role: 'Quality lead' },
  { name: 'Rafay Farooqui', role: 'Project lead' },
];

export default function HomePage() {
  return (
    <>
      <title>Historical Buildings Explorer</title>

      <main className="page home-page">
        <section className="home-header">
          <div className="home-header-text">
            <p className="home-first-title">CSCI 3230U Web Dev</p>
            <h1 className="home-second-title">Historical Buildings Explorer</h1>
            <p className="home-lead">
              Discover historical buildings...
            </p>

            <div className="home-actions">
              <Link to="/buildings" className="button button-primary">
                Browse buildings
              </Link>
              <Link to="/favorites" className="button button-secondary">
                Saved buildings
              </Link>
            </div>
          </div>

          <HomePageAnimation />
        </section>

        <section className="home-team" aria-labelledby="team-heading">
          <h2 id="team-heading" className="section-title">Team</h2>

          <ul className="team-grid">
            {team.map((member) => (
              <li className="team-card" key={member.name}>
                <span className="team-name">{member.name}</span>
                <span className="team-role">{member.role}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}