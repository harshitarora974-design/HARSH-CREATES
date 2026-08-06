import React, { useState, useEffect } from 'react';
import { Send, MessageSquare, Lock, CheckCircle, Sparkles, UserCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { WebsiteInquiry } from '../types';

interface InquiryFormProps {
  preselectedService?: string;
  onOpenAuth: () => void;
  onInquirySubmitted: () => void;
}

const WEBSITE_TYPES = [
  'Business',
  'Restaurant',
  'Portfolio',
  'E-commerce',
  'Personal',
  'Educational',
  'Blog',
  'Other'
];

const FEATURE_OPTIONS = [
  'Mobile Responsive',
  'WhatsApp Contact Button',
  'Online Ordering / Menu',
  'Contact / Inquiry Form',
  'Google Maps Integration',
  'Customer Login Portal',
  'SEO & Fast Speed',
  'Custom Domain Support',
  'Photo / Work Gallery',
  'Social Media Integration'
];

export const InquiryForm: React.FC<InquiryFormProps> = ({ 
  preselectedService, 
  onOpenAuth,
  onInquirySubmitted
}) => {
  const { currentUser, userProfile } = useAuth();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [websiteType, setWebsiteType] = useState('Business');
  const [description, setDescription] = useState('');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    'Mobile Responsive',
    'WhatsApp Contact Button',
    'SEO & Fast Speed'
  ]);
  const [budget, setBudget] = useState('₹5,000 - ₹15,000');
  const [preferredContact, setPreferredContact] = useState<'WhatsApp' | 'Phone Call' | 'Email'>('WhatsApp');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedInquiry, setSubmittedInquiry] = useState<WebsiteInquiry | null>(null);

  // Auto populate user profile data if available
  useEffect(() => {
    if (userProfile || currentUser) {
      if (userProfile?.displayName || currentUser?.displayName) {
        setFullName(userProfile?.displayName || currentUser?.displayName || '');
      }
      if (userProfile?.email || currentUser?.email) {
        setEmail(userProfile?.email || currentUser?.email || '');
      }
      if (userProfile?.phoneNumber) {
        setPhone(userProfile.phoneNumber);
      }
    }
  }, [userProfile, currentUser]);

  // Handle preselected service change
  useEffect(() => {
    if (preselectedService) {
      if (preselectedService.toLowerCase().includes('restaurant')) setWebsiteType('Restaurant');
      else if (preselectedService.toLowerCase().includes('portfolio')) setWebsiteType('Portfolio');
      else if (preselectedService.toLowerCase().includes('business')) setWebsiteType('Business');
      else setWebsiteType('Other');
    }
  }, [preselectedService]);

  const toggleFeature = (feat: string) => {
    if (selectedFeatures.includes(feat)) {
      setSelectedFeatures(selectedFeatures.filter(f => f !== feat));
    } else {
      setSelectedFeatures([...selectedFeatures, feat]);
    }
  };

  const generateWhatsAppUrl = (inquiryData: Partial<WebsiteInquiry>) => {
    const text = `Hello Harshit, I want to discuss creating a website for my business.

Name: ${inquiryData.userName || fullName}
Business: ${inquiryData.businessName || 'N/A'}
Website type: ${inquiryData.websiteType || websiteType}
Requirements: ${inquiryData.description || description}
Required Features: ${(inquiryData.requiredFeatures || selectedFeatures).join(', ')}
Budget: ${inquiryData.budget || budget}
Preferred Contact: ${inquiryData.preferredContactMethod || preferredContact}`;

    return `https://wa.me/917719777493?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Field Validation
    if (!fullName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!phone.trim()) {
      setErrorMsg('Please enter your Phone / WhatsApp number.');
      return;
    }
    if (!description.trim()) {
      setErrorMsg('Please describe the website you want.');
      return;
    }

    // Auth Check requirement
    if (!currentUser) {
      setErrorMsg('Account login required to submit a website inquiry.');
      onOpenAuth();
      return;
    }

    setSubmitting(true);

    try {
      const token = await currentUser.getIdToken();
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          userName: fullName.trim(),
          userEmail: email.trim(),
          userPhone: phone.trim(),
          businessName: businessName.trim() || 'N/A',
          websiteType: websiteType,
          description: description.trim(),
          requiredFeatures: selectedFeatures,
          budget: budget,
          preferredContactMethod: preferredContact
        })
      });

      if (!response.ok) {
        const errJson = await response.json();
        throw new Error(errJson.error || 'Failed to submit inquiry');
      }

      const savedInquiryData = await response.json();
      const savedInquiry: WebsiteInquiry = {
        ...savedInquiryData,
        id: String(savedInquiryData.id)
      };

      setSubmittedInquiry(savedInquiry);
      setSubmitting(false);
      onInquirySubmitted();
    } catch (err: any) {
      console.error('Error submitting inquiry:', err);
      setErrorMsg(err.message || 'Failed to submit inquiry. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <section id="inquiry-form" className="py-20 bg-[#0a0a0a] text-white relative border-t border-white/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 border-b border-white/10 gap-4 mb-10">
          <div>
            <p className="text-[#00f0ff] text-xs font-bold uppercase tracking-[0.3em] mb-2">
              [START A PROJECT]
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold uppercase tracking-tighter text-white">
              Create Your Website
            </h2>
          </div>
          <div className="text-xs font-mono text-gray-400 uppercase tracking-widest">
            03 — INQUIRY FORM
          </div>
        </div>

        {/* Success Modal / Card State */}
        {submittedInquiry ? (
          <div className="bg-[#111111] border border-[#00f0ff] p-8 text-center space-y-6">
            <div className="w-16 h-16 bg-[#00f0ff]/10 border border-[#00f0ff] text-[#00f0ff] flex items-center justify-center mx-auto">
              <CheckCircle className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold uppercase tracking-tight text-white">Inquiry Submitted Successfully!</h3>
              <p className="text-xs sm:text-sm text-gray-400 max-w-lg mx-auto">
                Thank you, <strong className="text-white">{submittedInquiry.userName}</strong>. Your website request has been saved. Harshit Kumar will review it shortly.
              </p>
            </div>

            <div className="bg-[#0a0a0a] border border-white/10 p-5 text-left space-y-2 text-xs font-mono max-w-md mx-auto">
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-gray-500 uppercase">Website Type:</span>
                <span className="font-bold text-[#00f0ff]">{submittedInquiry.websiteType}</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-gray-500 uppercase">Business:</span>
                <span className="font-medium text-white">{submittedInquiry.businessName}</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-gray-500 uppercase">Budget:</span>
                <span className="font-semibold text-emerald-400">{submittedInquiry.budget}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 uppercase">Status:</span>
                <span className="text-[#00f0ff] font-bold uppercase">[SUBMITTED]</span>
              </div>
            </div>

            {/* Direct WhatsApp Forward Button */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={generateWhatsAppUrl(submittedInquiry)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto border border-emerald-500 bg-emerald-500 text-black font-bold py-3.5 px-6 uppercase tracking-widest text-xs hover:bg-emerald-400 transition-colors flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Continue on WhatsApp</span>
              </a>

              <button
                onClick={() => setSubmittedInquiry(null)}
                className="w-full sm:w-auto border border-white/20 py-3.5 px-6 text-xs font-bold uppercase tracking-widest text-white hover:bg-white hover:text-black transition-colors"
              >
                Submit Another Request
              </button>
            </div>
          </div>
        ) : (
          /* Main Form Card */
          <div className="bg-[#111111] border border-white/10 p-6 sm:p-8 space-y-6 relative">
            
            {!currentUser && (
              <div className="p-4 bg-amber-500/10 border border-amber-500/30 flex items-start gap-3">
                <Lock className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <div className="text-xs">
                  <span className="font-bold uppercase tracking-wider text-amber-300 block">Login Required to Submit</span>
                  <p className="text-gray-300 mt-0.5">
                    Please log in or register to submit your request so you can track progress directly from your dashboard.
                  </p>
                  <button
                    type="button"
                    onClick={onOpenAuth}
                    className="mt-2 text-[#00f0ff] font-bold uppercase underline hover:text-[#33f3ff]"
                  >
                    Click here to Login or Register first
                  </button>
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="p-3.5 bg-red-500/10 border border-red-500/30 text-xs text-red-300 font-bold uppercase tracking-wider">
                [ERROR] {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Row 1: Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2 font-mono">
                    Full Name <span className="text-[#00f0ff]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-[#0a0a0a] border border-white/20 px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#00f0ff] font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2 font-mono">
                    Email Address <span className="text-[#00f0ff]">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. rahul@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#0a0a0a] border border-white/20 px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#00f0ff] font-mono"
                  />
                </div>
              </div>

              {/* Row 2: Phone & Business Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2 font-mono">
                    Phone / WhatsApp <span className="text-[#00f0ff]">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9876543210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#0a0a0a] border border-white/20 px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#00f0ff] font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2 font-mono">
                    Business / Project Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Sharma Bakery / Personal Brand"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="w-full bg-[#0a0a0a] border border-white/20 px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#00f0ff] font-mono"
                  />
                </div>
              </div>

              {/* Row 3: Website Type & Budget */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2 font-mono">
                    Website Type <span className="text-[#00f0ff]">*</span>
                  </label>
                  <select
                    value={websiteType}
                    onChange={(e) => setWebsiteType(e.target.value)}
                    className="w-full bg-[#0a0a0a] border border-white/20 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00f0ff] font-mono"
                  >
                    {WEBSITE_TYPES.map(type => (
                      <option key={type} value={type} className="bg-[#0a0a0a]">{type} Website</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2 font-mono">
                    Approximate Budget
                  </label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full bg-[#0a0a0a] border border-white/20 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00f0ff] font-mono"
                  >
                    <option value="Under ₹5,000" className="bg-[#0a0a0a]">Under ₹5,000 (Basic Single Page)</option>
                    <option value="₹5,000 - ₹15,000" className="bg-[#0a0a0a]">₹5,000 - ₹15,000 (Standard Business / Restaurant)</option>
                    <option value="₹15,000 - ₹30,000" className="bg-[#0a0a0a]">₹15,000 - ₹30,000 (Custom Web Application)</option>
                    <option value="₹30,000+" className="bg-[#0a0a0a]">₹30,000+ (Full Scale / E-commerce)</option>
                    <option value="Flexible / Let's Discuss" className="bg-[#0a0a0a]">Flexible / Let's Discuss</option>
                  </select>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2 font-mono">
                  Website Description <span className="text-[#00f0ff]">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe your business, key sections required, design preferences..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-[#0a0a0a] border border-white/20 p-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#00f0ff] font-mono"
                />
              </div>

              {/* Required Features Multi-Select */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2 font-mono">
                  Select Required Features
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {FEATURE_OPTIONS.map((feat) => {
                    const isChecked = selectedFeatures.includes(feat);
                    return (
                      <button
                        key={feat}
                        type="button"
                        onClick={() => toggleFeature(feat)}
                        className={`px-3 py-2 text-xs font-mono text-left border transition-all flex items-center justify-between ${
                          isChecked 
                            ? 'bg-[#00f0ff]/10 text-[#00f0ff] border-[#00f0ff]' 
                            : 'bg-white/5 text-gray-400 border-white/10 hover:border-white/20'
                        }`}
                      >
                        <span>{feat}</span>
                        {isChecked && <span className="text-[#00f0ff]">✓</span>}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Preferred Contact Method */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2 font-mono">
                  Preferred Contact Method
                </label>
                <div className="flex flex-wrap gap-6 text-xs font-mono">
                  {(['WhatsApp', 'Phone Call', 'Email'] as const).map(method => (
                    <label key={method} className="flex items-center gap-2 cursor-pointer text-gray-300">
                      <input
                        type="radio"
                        name="preferredContact"
                        value={method}
                        checked={preferredContact === method}
                        onChange={() => setPreferredContact(method)}
                        className="accent-[#00f0ff]"
                      />
                      <span>{method}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Submit Action Buttons */}
              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto flex-1 bg-[#00f0ff] hover:bg-[#33f3ff] text-black font-bold py-4 px-6 uppercase tracking-tight flex items-center justify-center gap-2 text-sm disabled:opacity-50 transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Submitting...' : 'Submit Website Inquiry'}</span>
                </button>

                <a
                  href={generateWhatsAppUrl({})}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500 hover:text-black py-4 px-6 text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
                  title="Direct WhatsApp Message"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-400" />
                  <span>Direct WhatsApp</span>
                </a>
              </div>

            </form>
          </div>
        )}

      </div>
    </section>
  );
};
