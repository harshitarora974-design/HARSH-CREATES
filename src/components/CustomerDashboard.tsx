import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { WebsiteInquiry } from '../types';
import { LayoutDashboard, MessageSquare, Plus, Clock, Sparkles, CheckCircle2, User, Phone, FileText } from 'lucide-react';

interface CustomerDashboardProps {
  onNewInquiryClick: () => void;
}

export const CustomerDashboard: React.FC<CustomerDashboardProps> = ({ onNewInquiryClick }) => {
  const { currentUser, userProfile } = useAuth();
  const [inquiries, setInquiries] = useState<WebsiteInquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCustomerInquiries = async () => {
      if (!currentUser) return;
      setLoading(true);
      try {
        const token = await currentUser.getIdToken();
        const res = await fetch('/api/inquiries/my', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (res.ok) {
          const data = await res.json();
          const mapped = data.map((item: any) => ({
            ...item,
            id: String(item.id)
          }));
          setInquiries(mapped);
        }
      } catch (err) {
        console.error('Error fetching customer inquiries:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCustomerInquiries();
  }, [currentUser]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'New':
        return <span className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 text-xs font-bold">New</span>;
      case 'Contacted':
        return <span className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs font-bold">Contacted</span>;
      case 'In Discussion':
        return <span className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold">In Discussion</span>;
      case 'Accepted':
        return <span className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-bold">Accepted</span>;
      case 'In Development':
        return <span className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-bold">In Development</span>;
      case 'Completed':
        return <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold">Completed</span>;
      case 'Rejected':
        return <span className="px-2.5 py-1 rounded-full bg-red-500/20 text-red-300 border border-red-500/30 text-xs font-bold">Rejected</span>;
      default:
        return <span className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-bold">{status}</span>;
    }
  };

  const generateWhatsAppForRequest = (req: WebsiteInquiry) => {
    const text = `Hello Harshit, I am following up on my website request #${req.id?.substring(0, 6) || '001'}.

Website Type: ${req.websiteType}
Business: ${req.businessName}
Status: ${req.status}`;
    return `https://wa.me/917719777493?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="py-12 bg-slate-950 text-white min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Profile Banner */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-slate-950 font-bold text-xl shadow-lg shadow-cyan-500/20">
              {userProfile?.displayName?.charAt(0) || currentUser?.email?.charAt(0) || 'U'}
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-white">
                Welcome, {userProfile?.displayName || currentUser?.displayName || 'Customer'}
              </h1>
              <p className="text-xs text-slate-400 mt-0.5">
                Account Email: <strong className="text-slate-200">{currentUser?.email}</strong>
              </p>
              {userProfile?.phoneNumber && (
                <p className="text-xs text-slate-400 mt-0.5">
                  Phone: <span className="text-slate-300">{userProfile.phoneNumber}</span>
                </p>
              )}
            </div>
          </div>

          <button
            onClick={onNewInquiryClick}
            className="flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-xs bg-gradient-to-r from-cyan-400 to-blue-600 hover:from-cyan-300 hover:to-blue-500 text-slate-950 shadow-md shadow-cyan-500/20 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Submit New Website Inquiry</span>
          </button>
        </div>

        {/* Requests Header */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <LayoutDashboard className="w-5 h-5 text-cyan-400" />
              <h2 className="text-xl font-bold text-white">Your Submitted Website Requests</h2>
            </div>
            <span className="text-xs text-slate-400 font-mono">
              Total Requests: {inquiries.length}
            </span>
          </div>

          {loading ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400">
              Loading your request history...
            </div>
          ) : inquiries.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center space-y-4">
              <FileText className="w-12 h-12 text-slate-600 mx-auto" />
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-slate-200">No Website Requests Found</h3>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  You haven't submitted any website development requests yet. Click below to describe your dream website.
                </p>
              </div>
              <button
                onClick={onNewInquiryClick}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-cyan-500 text-slate-950"
              >
                <Plus className="w-4 h-4" />
                <span>Create Your First Request</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {inquiries.map((req, idx) => (
                <div 
                  key={req.id || idx}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 hover:border-slate-700 transition-colors shadow-lg flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    {/* Header Row */}
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-800">
                      <div className="text-xs font-mono text-cyan-400 font-bold">
                        Request #{req.id ? req.id.substring(0, 6).toUpperCase() : `00${idx+1}`}
                      </div>
                      <div>{getStatusBadge(req.status)}</div>
                    </div>

                    {/* Request Meta */}
                    <div>
                      <h3 className="text-base font-bold text-white">
                        {req.websiteType} Website
                      </h3>
                      {req.businessName && req.businessName !== 'N/A' && (
                        <p className="text-xs font-medium text-slate-300 mt-0.5">
                          Business: {req.businessName}
                        </p>
                      )}
                      <p className="text-xs text-slate-400 mt-2 line-clamp-3 bg-slate-950 p-3 rounded-xl border border-slate-800/80">
                        {req.description}
                      </p>
                    </div>

                    {/* Features Badges */}
                    {req.requiredFeatures && req.requiredFeatures.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {req.requiredFeatures.map((f, i) => (
                          <span key={i} className="text-[10px] px-2 py-0.5 rounded-md bg-slate-950 text-slate-300 border border-slate-800">
                            {f}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Admin Notes if available */}
                    {req.adminNotes && (
                      <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs space-y-1">
                        <span className="font-bold text-amber-300 block">Update from Harshit:</span>
                        <p className="text-slate-300">{req.adminNotes}</p>
                      </div>
                    )}
                  </div>

                  {/* Footer Meta */}
                  <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5 text-slate-400 text-[11px]">
                      <Clock className="w-3.5 h-3.5 text-slate-500" />
                      <span>{new Date(req.createdAt).toLocaleDateString()}</span>
                    </div>

                    <a
                      href={generateWhatsAppForRequest(req)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600/20 text-emerald-300 border border-emerald-500/30 font-medium text-[11px] hover:bg-emerald-600/30"
                    >
                      <MessageSquare className="w-3 h-3 text-emerald-400" />
                      <span>Discuss on WhatsApp</span>
                    </a>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
