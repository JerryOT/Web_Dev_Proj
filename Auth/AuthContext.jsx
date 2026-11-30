import { createContext, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  deleteUser,
  EmailAuthProvider,
  onAuthStateChanged,
  reauthenticateWithCredential,
  signInWithEmailAndPassword,
  signOut,
  updatePassword,
  updateProfile
} from '@firebase/auth';
import { collection, deleteDoc, getDocs } from '@firebase/firestore';
import { auth, db, isFirebaseConfigured } from '../Services/firebase';

const AuthContext = createContext(null);

function requireCurrentUser() {
  if (!auth) throw new Error('Firebase is not configured.');
  if (!auth.currentUser) throw new Error('You need to be logged in.');
  return auth.currentUser;
}


function reauthenticate(currentUser, currentPassword) {
  const credential = EmailAuthProvider.credential(currentUser.email, currentPassword);
  return reauthenticateWithCredential(currentUser, credential);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);
  
  const [, setProfileRevision] = useState(0);

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return undefined;
    }

    return onAuthStateChanged(
      auth,
      (nextUser) => {
        setUser(nextUser);
        setAuthError(null);
        setLoading(false);
      },
      (error) => {
        setAuthError(error);
        setLoading(false);
      }
    );
  }, []);

  function register(email, password) {
    if (!auth) throw new Error('Firebase is not configured.');
    return createUserWithEmailAndPassword(auth, email, password);
  }

  function login(email, password) {
    if (!auth) throw new Error('Firebase is not configured.');
    return signInWithEmailAndPassword(auth, email, password);
  }

  function logout() {
    if (!auth) throw new Error('Firebase is not configured.');
    return signOut(auth);
  }

  async function updateDisplayName(displayName) {
    const currentUser = requireCurrentUser();
    await updateProfile(currentUser, { displayName: displayName || null });
    setProfileRevision((revision) => revision + 1);
  }

  async function changePassword(currentPassword, newPassword) {
    const currentUser = requireCurrentUser();
    await reauthenticate(currentUser, currentPassword);
    await updatePassword(currentUser, newPassword);
  }

  async function deleteAccount(currentPassword) {
    const currentUser = requireCurrentUser();
    await reauthenticate(currentUser, currentPassword);

    if (db) {
      const favorites = await getDocs(collection(db, 'users', currentUser.uid, 'favorites'));
      await Promise.all(favorites.docs.map((favorite) => deleteDoc(favorite.ref)));
    }

    await deleteUser(currentUser);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        authError,
        isConfigured: isFirebaseConfigured,
        register,
        login,
        logout,
        updateDisplayName,
        changePassword,
        deleteAccount
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider.');
  }
  return context;
}
