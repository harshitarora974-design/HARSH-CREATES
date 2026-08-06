import React from 'react';
import { X, ShieldCheck, FileText, Scale } from 'lucide-react';

interface TermsModalProps {
  activeModal: 'privacy' | 'terms' | 'use' | null;
  onClose: () => void;
}

export const TermsModals: React.FC<TermsModalProps> = ({ activeModal, onClose }) => {
  if (!activeModal) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#111111] border border-white/20 w-full max-w-2xl p-6 sm:p-8 relative shadow-2xl space-y-6 max-h-[85vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal 1: Privacy Policy */}
        {activeModal === 'privacy' && (
          <div className="space-y-4 text-xs text-gray-300 font-mono leading-relaxed">
            <div className="flex items-center gap-2 text-[#00f0ff] font-bold text-lg uppercase border-b border-white/10 pb-3">
              <ShieldCheck className="w-6 h-6" />
              <span>[PRIVACY POLICY]</span>
            </div>

            <p className="text-gray-500 uppercase">Effective Date: August 2026 • Owner: Harshit Kumar</p>

            <h4 className="font-bold text-white text-xs uppercase text-[#00f0ff]">1. Information We Collect</h4>
            <p className="text-gray-400">
              When you submit a website development inquiry or register an account on HarshCreates, we collect information including your full name, email address, phone number, business name, project description, and budget preferences.
            </p>

            <h4 className="font-bold text-white text-xs uppercase text-[#00f0ff]">2. How We Use Your Data</h4>
            <p className="text-gray-400">
              Your contact details and inquiry details are used exclusively to evaluate your website development project, communicate with you regarding your request via WhatsApp or phone, and manage your account dashboard.
            </p>

            <h4 className="font-bold text-white text-xs uppercase text-[#00f0ff]">3. Security & Third-Party Services</h4>
            <p className="text-gray-400">
              We utilize Firebase Authentication and Cloud Firestore to store your data securely. We do not sell or rent your personal information to third parties. Data transmitted via WhatsApp follows WhatsApp’s standard end-to-end encryption protocols.
            </p>

            <h4 className="font-bold text-white text-xs uppercase text-[#00f0ff]">4. Contact Us</h4>
            <p className="text-gray-400">
              For privacy inquiries, please contact Harshit Kumar at <a href="mailto:harshitarora974@gmail.com" className="text-[#00f0ff] underline">harshitarora974@gmail.com</a> or +91 7719777493.
            </p>
          </div>
        )}

        {/* Modal 2: Terms of Service */}
        {activeModal === 'terms' && (
          <div className="space-y-4 text-xs text-gray-300 font-mono leading-relaxed">
            <div className="flex items-center gap-2 text-[#00f0ff] font-bold text-lg uppercase border-b border-white/10 pb-3">
              <FileText className="w-6 h-6" />
              <span>[TERMS OF SERVICE]</span>
            </div>

            <p className="text-gray-500 uppercase">Owner & Developer: Harshit Kumar • Sardulgarh, Mansa, Punjab</p>

            <h4 className="font-bold text-white text-xs uppercase text-[#00f0ff]">1. Scope of Development Services</h4>
            <p className="text-gray-400">
              HarshCreates provides custom website development, website maintenance, responsive design, and digital solutions as requested by the client and agreed upon in writing or message.
            </p>

            <h4 className="font-bold text-white text-xs uppercase text-[#00f0ff]">2. Project Timeline & Revisions</h4>
            <p className="text-gray-400">
              Project timelines and delivery estimates will be discussed prior to starting development. Clients receive designated review periods to request adjustments and revisions according to agreed milestones.
            </p>

            <h4 className="font-bold text-white text-xs uppercase text-[#00f0ff]">3. Payments & Deliverables</h4>
            <p className="text-gray-400">
              Payment schedules will be outlined before work commences. Ownership of final website design and source code transfers to the client upon full payment of the agreed project balance.
            </p>

            <h4 className="font-bold text-white text-xs uppercase text-[#00f0ff]">4. Client Responsibilities</h4>
            <p className="text-gray-400">
              Clients are responsible for providing necessary images, branding materials, text content, and domain/hosting access required to complete and deploy the website.
            </p>
          </div>
        )}

        {/* Modal 3: Terms of Use */}
        {activeModal === 'use' && (
          <div className="space-y-4 text-xs text-gray-300 font-mono leading-relaxed">
            <div className="flex items-center gap-2 text-[#00f0ff] font-bold text-lg uppercase border-b border-white/10 pb-3">
              <Scale className="w-6 h-6" />
              <span>[TERMS OF USE]</span>
            </div>

            <p className="text-gray-500 uppercase">Governing Site Access & Account Usage</p>

            <h4 className="font-bold text-white text-xs uppercase text-[#00f0ff]">1. Acceptance of Terms</h4>
            <p className="text-gray-400">
              By accessing or using the HarshCreates website (harshcreates.com), creating an account, or submitting an inquiry, you agree to comply with these Terms of Use.
            </p>

            <h4 className="font-bold text-white text-xs uppercase text-[#00f0ff]">2. User Account Responsibility</h4>
            <p className="text-gray-400">
              You are responsible for maintaining the confidentiality of your login credentials and for all activities conducted through your account. You agree to provide accurate contact information.
            </p>

            <h4 className="font-bold text-white text-xs uppercase text-[#00f0ff]">3. Prohibited Conduct</h4>
            <p className="text-gray-400">
              Users are strictly prohibited from submitting misleading, unlawful, or offensive inquiry content, attempting unauthorized access to admin systems, or interfering with website security.
            </p>

            <h4 className="font-bold text-white text-xs uppercase text-[#00f0ff]">4. Intellectual Property</h4>
            <p className="text-gray-400">
              All website content, visual branding, code structures, and text on HarshCreates are protected intellectual property owned by Harshit Kumar (HarshCreates).
            </p>
          </div>
        )}

        <div className="pt-4 border-t border-white/10 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-[#00f0ff] hover:bg-[#33f3ff] text-black font-mono font-bold text-xs uppercase tracking-wider transition-colors"
          >
            Close Window
          </button>
        </div>

      </div>
    </div>
  );
};
