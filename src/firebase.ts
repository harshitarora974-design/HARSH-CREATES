import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import configJson from '../firebase-applet-config.json';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || configJson?.apiKey || 'AIzaSyDt1We4zjXVxDxZCPlGO-hGPSgJaVG5ZUY',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || configJson?.authDomain || 'tribal-timer-p1ttq.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || configJson?.projectId || 'tribal-timer-p1ttq',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || configJson?.appId || '1:674043334842:web:bc0bb12a4f8efe95757283',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || configJson?.storageBucket || 'tribal-timer-p1ttq.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || configJson?.messagingSenderId || '674043334842',
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export default app;
