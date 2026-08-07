import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  User, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPopup, 
  signOut, 
  sendPasswordResetEmail, 
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth';
import { auth, googleProvider } from '../firebase';
import { UserProfile } from '../types';
import { isAdminEmail } from '../config';

interface AuthContextType {
  currentUser: User | null;
  userProfile: UserProfile | null;
  isAdmin: boolean;
  loading: boolean;
  loginWithEmail: (email: string, pass: string) => Promise<void>;
  signupWithEmail: (email: string, pass: string, name: string, phone?: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  logout: () => Promise<void>;
  updatePhone: (phone: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  // Sync user profile with PostgreSQL backend
  const syncUserProfile = async (user: User, phoneOverride?: string, nameOverride?: string) => {
    try {
      const token = await user.getIdToken();
      const displayName = nameOverride || user.displayName || 'Customer';
      const providerId = user.providerData?.[0]?.providerId || 'password';
      const res = await fetch('/api/users/sync', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          uid: user.uid,
          email: user.email,
          name: displayName,
          photoURL: user.photoURL || '',
          phoneNumber: phoneOverride || user.phoneNumber || '',
          authProvider: providerId
        })
      });

      if (res.ok) {
        const data = await res.json();
        setUserProfile(data);
      } else {
        const errText = await res.text();
        console.warn('Sync API warning response:', errText);
        throw new Error('Failed to sync user with server');
      }
    } catch (err) {
      console.error('Error syncing user profile with backend:', err);
      // Fallback local profile if API fails
      setUserProfile({
        uid: user.uid,
        email: user.email || '',
        displayName: nameOverride || user.displayName || 'Customer',
        role: isAdminEmail(user.email) ? 'admin' : 'customer',
        createdAt: new Date().toISOString()
      });
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        await syncUserProfile(user);
      } else {
        setUserProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const loginWithEmail = async (email: string, pass: string) => {
    const cleanEmail = email.trim();
    const res = await signInWithEmailAndPassword(auth, cleanEmail, pass);
    if (res.user) {
      try {
        await syncUserProfile(res.user);
      } catch (e) {
        console.warn('Backend user profile sync warning:', e);
      }
    }
  };

  const signupWithEmail = async (email: string, pass: string, name: string, phone?: string) => {
    const cleanEmail = email.trim();
    const res = await createUserWithEmailAndPassword(auth, cleanEmail, pass);
    if (res.user) {
      try {
        await updateProfile(res.user, { displayName: name });
        await syncUserProfile(res.user, phone, name);
      } catch (e) {
        console.warn('Backend user profile sync warning:', e);
      }
    }
  };

  const loginWithGoogle = async () => {
    const res = await signInWithPopup(auth, googleProvider);
    if (res.user) {
      await syncUserProfile(res.user);
    }
  };

  const resetPassword = async (email: string) => {
    await sendPasswordResetEmail(auth, email);
  };

  const logout = async () => {
    await signOut(auth);
    setUserProfile(null);
  };

  const updatePhone = async (phone: string) => {
    if (!currentUser) return;
    try {
      const token = await currentUser.getIdToken();
      const res = await fetch('/api/users/phone', {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ phoneNumber: phone })
      });
      if (res.ok) {
        const updated = await res.json();
        setUserProfile(updated);
      }
    } catch (err) {
      console.error('Error updating phone number:', err);
    }
  };

  const isAdmin = userProfile?.role === 'admin' || isAdminEmail(currentUser?.email);

  return (
    <AuthContext.Provider value={{
      currentUser,
      userProfile,
      isAdmin,
      loading,
      loginWithEmail,
      signupWithEmail,
      loginWithGoogle,
      resetPassword,
      logout,
      updatePhone
    }}>
      {children}
    </AuthContext.Provider>
  );
};
