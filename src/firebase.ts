import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import configJson from '../firebase-applet-config.json';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || configJson?.apiKey || 'AIzaSyDTSNO57pjeKfZJU_ajsCvPYMNw6_4IuvM',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || configJson?.authDomain || 'harshcreates-a372d.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || configJson?.projectId || 'harshcreates-a372d',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || configJson?.appId || '1:965362312416:web:3dbbee4022db310a8a9c85',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || configJson?.storageBucket || 'harshcreates-a372d.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || configJson?.messagingSenderId || '965362312416',
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export default app;
