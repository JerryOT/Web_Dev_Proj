import { useState } from 'react';
import { Link, NavLink } from 'react-router';
import { Landmark, UserRound } from 'lucide-react';
import { useAuth } from '../Auth/AuthContext';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/buildings', label: 'Browse Buildings' },
  { to: '/favorites', label: 'Favorited Buildings' },
  { to: '/create-account', label: 'Create Account' },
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
      <Link to="/" className="site-title" aria-label="Historical Buildings Explorer home">
        <span className="site-mark" aria-hidden="true">
          <Landmark size={17} strokeWidth={1.7} />
        </span>
        <span>Historical Buildings Explorer</span>
      </Link>

      <nav className="site-nav" aria-label="Primary">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to}>
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="site-account">
        {loading ? (
          <span className="auth-nav-user" role="status">Checking account...</span>
        ) : user ? (
          <>
            <span className="auth-nav-user" title={user.email}>
              <UserRound size={16} aria-hidden="true" />
              {user.email}
            </span>
            <button className="auth-nav-button" type="button" onClick={handleLogout}>
              Log out
            </button>
          </>
        ) : (
          <>
            <NavLink className="site-login-link" to="/login">Log in</NavLink>
            <NavLink className="site-join-link" to="/register">Create account</NavLink>
          </>
        )}
      </div>
      {logoutError && <span className="auth-nav-error" role="alert">{logoutError}</span>}
    </header>
  );
}
