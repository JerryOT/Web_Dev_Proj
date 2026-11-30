import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  setDoc
} from '@firebase/firestore';

import { useAuth } from '../Auth/AuthContext';
import { db } from '../Services/firebase';

export default function useFavorites() {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const uid = user?.uid ?? null;

  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  // Live-load this user's favorites from users/{uid}/favorites
  useEffect(() => {
    if (authLoading) return undefined;

    if (!db || !uid) {
      setFavorites([]);
      setLoading(false);
      return undefined;
    }

    setLoading(true);
    return onSnapshot(
      collection(db, 'users', uid, 'favorites'),
      (snapshot) => {
        setFavorites(
          snapshot.docs.map((d) => ({ ...d.data(), wikidataId: d.id }))
        );
        setLoading(false);
      },
      (error) => {
        console.error('Could not load favorites:', error);
        setLoading(false);
      }
    );
  }, [uid, authLoading]);

  async function toggleFavorite(building) {
    if (!uid || !db) {
      navigate('/login');
      return;
    }

    const ref = doc(db, 'users', uid, 'favorites', building.wikidataId);

    try {
      if (favorites.some((item) => item.wikidataId === building.wikidataId)) {
        await deleteDoc(ref);
      } else {
        await setDoc(ref, {
          name: building.name,
          location: building.location ?? '',
          country: building.country ?? '',
          year: building.year ?? null,
          image: building.image ?? '',
          savedAt: serverTimestamp()
        });
      }
    } catch (error) {
      console.error('Could not update favorites:', error);
    }
  }

  async function removeFavorite(wikidataId) {
    if (!uid || !db) return;

    try {
      await deleteDoc(doc(db, 'users', uid, 'favorites', wikidataId));
    } catch (error) {
      console.error('Could not remove favorite:', error);
    }
  }

  return {
    favorites,
    toggleFavorite,
    removeFavorite,
    loading,
    isLoggedIn: Boolean(uid)
  };
}