import { useState } from 'react';
import { Link, NavLink } from 'react-router';
import { useAuth } from '../Auth/AuthContext';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/buildings', label: 'Browse Buildings' },
  { to: '/favorites', label: 'Favorited Buildings' },
];

export default function SiteHeader() {
  const { user, loading, logout } = useAuth();
  const [logoutError, setLogoutError] = useState('');

  async function handleLogout() {
    setLogoutError('');
    try {
      await logout();
    } catch {
      setLogoutError('Could not log out. Please try again.');
    }
  }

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
        {loading ? (
          <span className="auth-nav-user" role="status">Checking account...</span>
        ) : user ? (
          <>
            <span className="auth-nav-user" title={user.email}>
              {user.email}
            </span>
            <button className="auth-nav-button" type="button" onClick={handleLogout}>
              Log out
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login">Log in</NavLink>
            <NavLink to="/register">Create account</NavLink>
          </>
        )}
      </nav>
      {logoutError && <span className="auth-nav-error" role="alert">{logoutError}</span>}
    </header>
  );
}
