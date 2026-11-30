import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useAuth } from './AuthContext';
import './auth.css';

function getAuthErrorMessage(error) {
  const messages = {
    'auth/email-already-in-use': 'An account already uses this email. Try logging in.',
    'auth/invalid-email': 'Enter a valid email address.',
    'auth/invalid-credential': 'The email or password is incorrect.',
    'auth/weak-password': 'Choose a password with at least six characters.',
    'auth/too-many-requests': 'Too many attempts. Please wait and try again.',
    'auth/network-request-failed': 'Could not reach Firebase. Check your connection.',
    'auth/operation-not-allowed': 'Email and password sign-in is not enabled in Firebase.',
    'auth/admin-restricted-operation': 'Email and password account creation is not enabled in Firebase.',
    'auth/configuration-not-found': 'Firebase Authentication is not configured for this project.',
    'auth/invalid-api-key': 'The Firebase API key is invalid. Check your .env.local settings.',
    'auth/unauthorized-domain': 'This domain is not authorized in Firebase Authentication settings.'
  };

  return messages[error?.code] ||
    `Firebase returned an unexpected error (${error?.code || 'unknown'}). Check the Firebase settings and try again.`;
}

function AuthWelcome() {
  return (
    <aside className="auth-welcome">
      <p className="auth-eyebrow">Historical Buildings Explorer</p>
      <div>
        <h2>Every landmark has a story.</h2>
        <p>
          Discover remarkable places, save the buildings that interest you, and
          come back to them anytime.
        </p>
      </div>
      <p className="auth-welcome-note">Explore history at your own pace.</p>
    </aside>
  );
}

export default function AuthPage({ mode }) {
  const isRegister = mode === 'register';
  const navigate = useNavigate();
  const { user, loading, authError, isConfigured, register, login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!loading && user) {
      navigate('/buildings', { replace: true });
    }
  }, [loading, user, navigate]);

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage('');

    if (isRegister && password !== confirmPassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      if (isRegister) {
        await register(email.trim(), password);
      } else {
        await login(email.trim(), password);
      }
      navigate('/buildings', { replace: true });
    } catch (error) {
      setErrorMessage(getAuthErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  }

  if (!isConfigured) {
    return (
      <main className="page auth-page">
        <div className="auth-shell">
          <AuthWelcome />
          <section className="auth-card">
            <h1 className="page-title">
              {isRegister ? 'Create your account' : 'Log in'}
            </h1>
            <p className="auth-setup-notice" role="status">
              Firebase is not configured yet. Add your Firebase web app settings to
              <code> .env.local </code>
              using <code>.env.example</code>, then restart the development server.
            </p>
          </section>
        </div>
      </main>
    );
  }

  if (loading || user) {
    return (
      <main className="page auth-page auth-loading">
        <p role="status">Checking your account...</p>
      </main>
    );
  }

  return (
    <main className="page auth-page">
      <div className="auth-shell">
        <AuthWelcome />
        <section className="auth-card">
          <h1 className="page-title">
            {isRegister ? 'Create your account' : 'Welcome back'}
          </h1>
          <p className="auth-intro">
            {isRegister
              ? 'Create an account to get started.'
              : 'Log in to your account.'}
          </p>

          {(errorMessage || authError) && (
            <p className="auth-error" role="alert">
              {errorMessage || getAuthErrorMessage(authError)}
            </p>
          )}

          <form className="auth-form" onSubmit={handleSubmit}>
            <label htmlFor="auth-email">Email</label>
            <input
              id="auth-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

            <label htmlFor="auth-password">Password</label>
            <input
              id="auth-password"
              type="password"
              autoComplete={isRegister ? 'new-password' : 'current-password'}
              minLength={6}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />

            {isRegister && (
              <>
                <label htmlFor="auth-confirm-password">Confirm password</label>
                <input
                  id="auth-confirm-password"
                  type="password"
                  autoComplete="new-password"
                  minLength={6}
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  required
                />
              </>
            )}

            <button className="button button-primary auth-submit" type="submit" disabled={submitting}>
              {submitting
                ? 'Please wait...'
                : isRegister
                  ? 'Create account'
                  : 'Log in'}
            </button>
          </form>

          <p className="auth-switch">
            {isRegister ? 'Already have an account?' : 'New to the explorer?'}{' '}
            <Link to={isRegister ? '/login' : '/register'}>
              {isRegister ? 'Log in' : 'Create an account'}
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
