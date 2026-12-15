import { useState } from 'react';
import { Link, NavLink } from 'react-router';
import { motion, useReducedMotion } from 'motion/react';
import { Landmark, UserRound } from 'lucide-react';
import { useAuth } from '../Auth/AuthContext';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/buildings', label: 'Browse Buildings' },
  { to: '/favorites', label: 'Favorited Buildings' },
];

export default function SiteHeader() {
  const { user, loading, logout } = useAuth();
  const [logoutError, setLogoutError] = useState('');
  const reduceMotion = useReducedMotion();
  const navLinks = [
    ...links,
    user
      ? { to: '/account', label: 'My Account' }
      : { to: '/create-account', label: 'Create Account' },
  ];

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
        {navLinks.map((link) => (
          <NavLink key={link.to} to={link.to} end={link.end}>
            {({ isActive }) => (
              <>
                <motion.span
                  initial={false}
                  animate={{ y: isActive && !reduceMotion ? [6, 0] : 0 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                >
                  {link.label}
                </motion.span>
                {isActive && (
                  <motion.span
                    layout="x"
                    layoutId="nav-underline"
                    className="site-nav-underline"
                    transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 500, damping: 40 }}
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="site-account">
        {loading ? (
          <span className="auth-nav-user" role="status">Checking account...</span>
        ) : user ? (
          <>
            <Link className="auth-nav-user" to="/account" title={`${user.email} — view your account`}>
              <UserRound size={16} aria-hidden="true" />
              {user.displayName || user.email}
            </Link>
            <button className="auth-nav-button" type="button" onClick={handleLogout}>
              Log out
            </button>
          </>
        ) : (
          <>
            <NavLink className="site-login-link" to="/login">Log in</NavLink>
          </>
        )}
      </div>
      {logoutError && <span className="auth-nav-error" role="alert">{logoutError}</span>}
    </header>
  );
}
