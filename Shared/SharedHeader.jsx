import { Link, NavLink } from 'react-router';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/buildings', label: 'Browse Buildings' },
  { to: '/favorites', label: 'Favorited Buildings' },
  { to: '/create-account', label: 'Create Account' },
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link to="/" className="site-title">
        Historical Buildings
      </Link>

      <nav className="site-nav" aria-label="Main">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} end={link.end}>
            {link.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
