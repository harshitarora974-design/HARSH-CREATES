import React from 'react';
import { X, Server, ShieldCheck, Globe, Key, CheckCircle2, Copy } from 'lucide-react';

interface SetupGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SetupGuideModal: React.FC<SetupGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#111111] border border-white/20 w-full max-w-3xl p-6 sm:p-8 relative shadow-2xl space-y-6 max-h-[85vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="space-y-1 border-b border-white/10 pb-4">
          <p className="text-[#00f0ff] text-xs font-mono font-bold uppercase tracking-[0.2em]">
            [DEPLOYMENT & FIREBASE GUIDE]
          </p>
          <h2 className="text-2xl font-bold uppercase tracking-tight text-white">How to Deploy HarshCreates to Netlify</h2>
          <p className="text-xs font-mono text-gray-400 uppercase">
            Step-by-step technical instructions for Harshit Kumar to launch HarshCreates live with Firebase and custom domain.
          </p>
        </div>

        {/* Steps List */}
        <div className="space-y-6 text-xs font-mono text-gray-300">
          
          {/* Step 1: Firebase Project Setup */}
          <div className="bg-[#0a0a0a] p-4 border border-white/10 space-y-2">
            <h3 className="font-bold text-[#00f0ff] text-xs uppercase flex items-center gap-2">
              <span className="w-5 h-5 bg-[#00f0ff]/20 text-[#00f0ff] flex items-center justify-center text-[10px] font-bold">1</span>
              <span>Create Firebase Project & Activate Firestore</span>
            </h3>
            <ol className="list-decimal list-inside space-y-1 text-gray-300 pl-2">
              <li>Go to <a href="https://console.firebase.google.com/" target="_blank" rel="noopener noreferrer" className="text-[#00f0ff] underline">Firebase Console</a> and click <strong>Add Project</strong> named <strong className="text-white">HarshCreates</strong>.</li>
              <li>Under <strong>Build → Firestore Database</strong>, click <strong>Create Database</strong> in Production Mode in your preferred region (e.g. <code>asia-south1</code>).</li>
            </ol>
          </div>

          {/* Step 2 & 3: Enable Auth */}
          <div className="bg-[#0a0a0a] p-4 border border-white/10 space-y-2">
            <h3 className="font-bold text-[#00f0ff] text-xs uppercase flex items-center gap-2">
              <span className="w-5 h-5 bg-[#00f0ff]/20 text-[#00f0ff] flex items-center justify-center text-[10px] font-bold">2</span>
              <span>Enable Email/Password & Google Authentication</span>
            </h3>
            <ol className="list-decimal list-inside space-y-1 text-gray-300 pl-2">
              <li>Go to <strong>Build → Authentication → Get Started</strong>.</li>
              <li>Under <strong>Sign-in method</strong>, enable <strong className="text-white">Email/Password</strong>.</li>
              <li>Enable <strong className="text-white">Google</strong> provider and select your support email (<code>harshitarora974@gmail.com</code>).</li>
            </ol>
          </div>

          {/* Step 4 & 5: Security Rules */}
          <div className="bg-[#0a0a0a] p-4 border border-white/10 space-y-2">
            <h3 className="font-bold text-[#00f0ff] text-xs uppercase flex items-center gap-2">
              <span className="w-5 h-5 bg-[#00f0ff]/20 text-[#00f0ff] flex items-center justify-center text-[10px] font-bold">3</span>
              <span>Apply Firestore Security Rules</span>
            </h3>
            <p className="text-gray-400">Copy the contents of <code>firestore.rules</code> from the codebase into your Firebase Console under <strong>Firestore → Rules</strong> and click Publish.</p>
          </div>

          {/* Step 6: Admin Role Setup */}
          <div className="bg-[#0a0a0a] p-4 border border-white/10 space-y-2">
            <h3 className="font-bold text-[#00f0ff] text-xs uppercase flex items-center gap-2">
              <span className="w-5 h-5 bg-[#00f0ff]/20 text-[#00f0ff] flex items-center justify-center text-[10px] font-bold">4</span>
              <span>Admin Account Role Protection</span>
            </h3>
            <p className="text-gray-300">
              When you sign up or log in with <strong className="text-[#00f0ff]">harshitarora974@gmail.com</strong>, the app automatically grants your account the <strong className="text-amber-400 font-bold">admin</strong> role in Firestore and unlocks the Admin Control Panel.
            </p>
          </div>

          {/* Step 7, 8 & 9: Netlify Deployment */}
          <div className="bg-[#0a0a0a] p-4 border border-white/10 space-y-3">
            <h3 className="font-bold text-[#00f0ff] text-xs uppercase flex items-center gap-2">
              <span className="w-5 h-5 bg-[#00f0ff]/20 text-[#00f0ff] flex items-center justify-center text-[10px] font-bold">5</span>
              <span>Connect & Deploy to Netlify</span>
            </h3>
            <ol className="list-decimal list-inside space-y-1.5 text-gray-300 pl-2">
              <li>Upload or push this project repository to GitHub (or export as ZIP).</li>
              <li>Log in to <a href="https://app.netlify.com/" target="_blank" rel="noopener noreferrer" className="text-[#00f0ff] underline">Netlify</a> → Click <strong>Add new site</strong> → <strong>Import an existing project</strong>.</li>
              <li>Build command: <code>npm run build</code> • Publish directory: <code>dist</code>.</li>
              <li>Under <strong>Site Configuration → Environment Variables</strong>, add your Firebase keys:
                <pre className="bg-[#111111] p-3 border border-white/10 text-[10px] font-mono text-[#00f0ff] mt-2 overflow-x-auto">
{`VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_APP_ID=your-app-id
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-app.firebaseapp.com
VITE_FIREBASE_STORAGE_BUCKET=your-app.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id`}
                </pre>
              </li>
              <li>Click <strong>Deploy Site</strong>. Netlify will build and host your site live!</li>
            </ol>
          </div>

          {/* Step 10: Custom Domain */}
          <div className="bg-[#0a0a0a] p-4 border border-white/10 space-y-2">
            <h3 className="font-bold text-[#00f0ff] text-xs uppercase flex items-center gap-2">
              <span className="w-5 h-5 bg-[#00f0ff]/20 text-[#00f0ff] flex items-center justify-center text-[10px] font-bold">6</span>
              <span>Connect Custom Domain (e.g., harshcreates.com)</span>
            </h3>
            <p className="text-gray-300">
              In Netlify, go to <strong>Domain Management → Add Domain</strong>, enter your custom domain name, and configure your domain registrar's CNAME/A records pointing to Netlify.
            </p>
          </div>

        </div>

        <div className="pt-4 border-t border-white/10 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-[#00f0ff] hover:bg-[#33f3ff] text-black font-mono font-bold text-xs uppercase tracking-wider transition-colors"
          >
            Got It, Close Guide
          </button>
        </div>

      </div>
    </div>
  );
};
