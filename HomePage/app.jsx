import SharedHeader from '../Shared/SharedHeader';

import HomePageAnimation from './HomePageAnimation';

const team = [
  { name: 'Jerry Yang', role: 'Backend lead' },
  { name: 'Matthew Macdonald', role: 'Frontend lead' },
  { name: 'Muhammad Hassan', role: 'Quality lead' },
  { name: 'Rafay Farooqui', role: 'Project lead' },
];

export default function App() {
  return (
    <>
      <SharedHeader current="home" />

      <main className="page home-page">
        <section className="home-header">
          <div className="home-header-text">
            <p className="home-first-title">CSCI 3230U Web Dev</p>
            <h1 className="home-second-title">Historical Buildings Explorer</h1>
            <p className="home-lead">
              Discover historical buildings...
            </p>

            <div className="home-actions">
              <a href="data_list.html" className="button button-primary">
                Browse buildings
              </a>
              <a href="favorites.html" className="button button-secondary">
                Saved buildings
              </a>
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