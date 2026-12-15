import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import {
  ArrowRight,
  Bookmark,
  KeyRound,
  Landmark,
  LogOut,
  Trash2,
  UserRound
} from 'lucide-react';

import { useAuth } from '../Auth/AuthContext';
import useFavorites from '../Shared/useFavorites';
import ShineButton from '../Shared/ShineButton';
import './account-page.css';

const RECENT_LIMIT = 4;

function getAccountErrorMessage(error) {
  const messages = {
    'auth/invalid-credential': 'Your current password is incorrect.',
    'auth/wrong-password': 'Your current password is incorrect.',
    'auth/weak-password': 'Choose a password with at least six characters.',
    'auth/too-many-requests': 'Too many attempts. Please wait and try again.',
    'auth/network-request-failed': 'Could not reach Firebase. Check your connection.',
    'auth/requires-recent-login': 'Please log out and log back in, then try again.'
  };

  return messages[error?.code] || 'Something went wrong. Please try again.';
}

function formatDate(value) {
  if (!value) return 'Unknown';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Unknown';
  return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}


function getSavedTime(entry) {
  return entry.savedAt?.toMillis?.() ?? Number.POSITIVE_INFINITY;
}

function FormMessage({ message }) {
  if (!message) return null;
  return (
    <p
      className={`settings-message ${message.type === 'error' ? 'is-error' : 'is-success'}`}
      role={message.type === 'error' ? 'alert' : 'status'}
    >
      {message.text}
    </p>
  );
}

function ProfileForm({ user }) {
  const { updateDisplayName } = useAuth();
  const [displayName, setDisplayName] = useState(user.displayName ?? '');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  const trimmedName = displayName.trim();
  const unchanged = trimmedName === (user.displayName ?? '');

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage(null);
    setSaving(true);
    try {
      await updateDisplayName(trimmedName);
      setDisplayName(trimmedName);
      setMessage({ type: 'success', text: 'Your profile has been updated.' });
    } catch (error) {
      setMessage({ type: 'error', text: getAccountErrorMessage(error) });
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="account-panel" aria-labelledby="profile-heading">
      <div className="account-panel-header">
        <UserRound size={18} aria-hidden="true" />
        <div>
          <h2 id="profile-heading">Profile</h2>
          <p>Choose how your name appears around the explorer.</p>
        </div>
      </div>

      <form className="settings-form" onSubmit={handleSubmit}>
        <label htmlFor="account-display-name">Display name</label>
        <input
          id="account-display-name"
          type="text"
          autoComplete="nickname"
          maxLength={50}
          placeholder="Add a display name"
          value={displayName}
          onChange={(event) => setDisplayName(event.target.value)}
        />

        <label htmlFor="account-email">Email</label>
        <input id="account-email" type="email" value={user.email ?? ''} readOnly />
        <p className="settings-hint">Your email is used to log in and can't be changed here.</p>

        <FormMessage message={message} />

        <div className="settings-actions">
          <ShineButton className="button-primary" type="submit" disabled={saving || unchanged}>
            {saving ? 'Saving...' : 'Save changes'}
          </ShineButton>
        </div>
      </form>
    </section>
  );
}

function PasswordForm() {
  const { changePassword } = useAuth();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage(null);

    if (newPassword !== confirmPassword) {
      setMessage({ type: 'error', text: 'New passwords do not match.' });
      return;
    }
    if (newPassword === currentPassword) {
      setMessage({ type: 'error', text: 'Choose a password that is different from your current one.' });
      return;
    }

    setSaving(true);
    try {
      await changePassword(currentPassword, newPassword);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setMessage({ type: 'success', text: 'Your password has been changed.' });
    } catch (error) {
      setMessage({ type: 'error', text: getAccountErrorMessage(error) });
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="account-panel" aria-labelledby="password-heading">
      <div className="account-panel-header">
        <KeyRound size={18} aria-hidden="true" />
        <div>
          <h2 id="password-heading">Password</h2>
          <p>Enter your current password to set a new one.</p>
        </div>
      </div>

      <form className="settings-form" onSubmit={handleSubmit}>
        <label htmlFor="account-current-password">Current password</label>
        <input
          id="account-current-password"
          type="password"
          autoComplete="current-password"
          value={currentPassword}
          onChange={(event) => setCurrentPassword(event.target.value)}
          required
        />

        <label htmlFor="account-new-password">New password</label>
        <input
          id="account-new-password"
          type="password"
          autoComplete="new-password"
          minLength={6}
          value={newPassword}
          onChange={(event) => setNewPassword(event.target.value)}
          required
        />

        <label htmlFor="account-confirm-password">Confirm new password</label>
        <input
          id="account-confirm-password"
          type="password"
          autoComplete="new-password"
          minLength={6}
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          required
        />

        <FormMessage message={message} />

        <div className="settings-actions">
          <ShineButton className="button-primary" type="submit" disabled={saving}>
            {saving ? 'Updating...' : 'Update password'}
          </ShineButton>
        </div>
      </form>
    </section>
  );
}

function DeleteAccountPanel({ onDeleted }) {
  const { deleteAccount } = useAuth();
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [message, setMessage] = useState(null);

  function handleCancel() {
    setOpen(false);
    setPassword('');
    setMessage(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage(null);
    setDeleting(true);
    try {
      await deleteAccount(password);
      onDeleted();
    } catch (error) {
      setMessage({ type: 'error', text: getAccountErrorMessage(error) });
      setDeleting(false);
    }
  }

  return (
    <section className="account-panel account-danger" aria-labelledby="delete-heading">
      <div className="account-panel-header">
        <Trash2 size={18} aria-hidden="true" />
        <div>
          <h2 id="delete-heading">Delete account</h2>
          <p>Permanently remove your account and every building you've saved.</p>
        </div>
      </div>

      {open ? (
        <form className="settings-form" onSubmit={handleSubmit}>
          <p className="settings-warning">
            This can't be undone. Enter your password to confirm.
          </p>
          <label htmlFor="account-delete-password">Password</label>
          <input
            id="account-delete-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          <FormMessage message={message} />

          <div className="settings-actions">
            <ShineButton className="button-danger" type="submit" disabled={deleting}>
              {deleting ? 'Deleting...' : 'Permanently delete'}
            </ShineButton>
            <ShineButton
              className="button-secondary"
              type="button"
              onClick={handleCancel}
              disabled={deleting}
            >
              Cancel
            </ShineButton>
          </div>
        </form>
      ) : (
        <div className="settings-actions">
          <ShineButton className="button-danger-outline" type="button" onClick={() => setOpen(true)}>
            Delete my account
          </ShineButton>
        </div>
      )}
    </section>
  );
}

function RecentSaves({ favorites, loading }) {
  const recent = [...favorites]
    .sort((first, second) => getSavedTime(second) - getSavedTime(first))
    .slice(0, RECENT_LIMIT);

  return (
    <section className="account-panel account-recent" aria-labelledby="recent-heading">
      <h2 id="recent-heading">Recently saved</h2>

      {loading ? (
        <p className="account-muted" role="status">Loading saved buildings...</p>
      ) : recent.length === 0 ? (
        <p className="account-muted">
          You haven't saved any buildings yet. Tap the bookmark on any building to keep it here.
        </p>
      ) : (
        <ul className="recent-list">
          {recent.map((entry) => (
            <li key={entry.wikidataId}>
              <Link to={`/buildings/${entry.wikidataId}`}>
                {entry.image ? (
                  <img src={entry.image} alt="" />
                ) : (
                  <span className="recent-thumb-placeholder" aria-hidden="true">
                    <Landmark size={18} />
                  </span>
                )}
                <span className="recent-copy">
                  <strong>{entry.name}</strong>
                  <span>{entry.location || 'Location not listed'}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <Link className="account-recent-link" to={favorites.length ? '/favorites' : '/buildings'}>
        {favorites.length ? 'View all saved buildings' : 'Browse buildings'}
        <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </section>
  );
}

export default function AccountPage() {
  const navigate = useNavigate();
  const { user, loading, logout } = useAuth();
  const { favorites, loading: favoritesLoading } = useFavorites();
  const [logoutError, setLogoutError] = useState('');

  async function handleLogout() {
    setLogoutError('');
    try {
      await logout();
    } catch {
      setLogoutError('Could not log out. Please try again.');
    }
  }

  if (loading) {
    return (
      <main className="page account-overview">
        <p className="account-muted account-loading" role="status">Loading your account...</p>
      </main>
    );
  }

  if (!user) {
    return (
      <>
        <title>Account | Historical Buildings Explorer</title>
        <main className="page account-overview">
          <div className="account-signed-out">
            <UserRound size={26} aria-hidden="true" />
            <h1>Log in to see your account</h1>
            <p>Manage your profile, password, and saved buildings in one place.</p>
            <div className="settings-actions">
              <ShineButton className="button-primary" to="/login">Log in</ShineButton>
              <ShineButton className="button-secondary" to="/register">Create an account</ShineButton>
            </div>
          </div>
        </main>
      </>
    );
  }

  const name = user.displayName || user.email?.split('@')[0] || 'Explorer';
  const initial = name.charAt(0).toUpperCase();
  const locationCount = new Set(favorites.map((entry) => entry.location).filter(Boolean)).size;

  return (
    <>
      <title>Account | Historical Buildings Explorer</title>

      <main className="page account-overview">
        <header className="account-hero">
          <div className="account-identity">
            <span className="account-avatar" aria-hidden="true">{initial}</span>
            <div>
              <p className="account-eyebrow">Your account</p>
              <h1 className="page-title">{name}</h1>
              <p className="page-subtitle">{user.email}</p>
            </div>
          </div>

          <dl className="account-stats">
            <div>
              <dt>Saved buildings</dt>
              <dd>{favoritesLoading ? '–' : favorites.length}</dd>
            </div>
            <div>
              <dt>Locations</dt>
              <dd>{favoritesLoading ? '–' : locationCount}</dd>
            </div>
            <div>
              <dt>Member since</dt>
              <dd className="account-stat-date">{formatDate(user.metadata?.creationTime)}</dd>
            </div>
          </dl>
        </header>

        <div className="account-layout">
          <div className="account-main">
            <ProfileForm key={user.uid} user={user} />
            <PasswordForm key={`password-${user.uid}`} />
            <DeleteAccountPanel onDeleted={() => navigate('/', { replace: true })} />
          </div>

          <aside className="account-sidebar">
            <RecentSaves favorites={favorites} loading={favoritesLoading} />

            <section className="account-panel account-session" aria-labelledby="session-heading">
              <h2 id="session-heading">Session</h2>
              <p className="account-muted">
                Last signed in {formatDate(user.metadata?.lastSignInTime)}.
              </p>
              <ShineButton className="button-secondary account-signout" type="button" onClick={handleLogout}>
                <LogOut size={15} aria-hidden="true" />
                Log out
              </ShineButton>
              {logoutError && <p className="settings-message is-error" role="alert">{logoutError}</p>}
            </section>

            <p className="account-tip">
              <Bookmark size={14} aria-hidden="true" />
              Saved buildings are stored with your account, so they follow you to any device.
            </p>
          </aside>
        </div>
      </main>
    </>
  );
}