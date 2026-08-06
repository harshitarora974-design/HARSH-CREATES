import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { WebsiteInquiry, UserProfile, InquiryStatus, ServiceItem } from '../types';
import { servicesData } from './Services';
import { 
  ShieldAlert, 
  Users, 
  FileText, 
  CheckCircle2, 
  Clock, 
  Trash2, 
  Edit3, 
  MessageSquare, 
  Phone, 
  Filter, 
  TrendingUp, 
  Sparkles, 
  Search,
  Plus
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { isAdmin, currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState<'inquiries' | 'users' | 'services'>('inquiries');

  const [inquiries, setInquiries] = useState<WebsiteInquiry[]>([]);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');

  // Editing state for inquiry
  const [selectedInquiry, setSelectedInquiry] = useState<WebsiteInquiry | null>(null);
  const [editStatus, setEditStatus] = useState<InquiryStatus>('New');
  const [adminNotesInput, setAdminNotesInput] = useState('');
  const [updating, setUpdating] = useState(false);

  const fetchAdminData = async () => {
    if (!currentUser) return;
    setLoading(true);
    try {
      const token = await currentUser.getIdToken();

      // Fetch inquiries
      const inqRes = await fetch('/api/inquiries', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (inqRes.ok) {
        const inqData = await inqRes.json();
        setInquiries(inqData.map((item: any) => ({ ...item, id: String(item.id) })));
      }

      // Fetch users
      const userRes = await fetch('/api/users', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (userRes.ok) {
        const userData = await userRes.json();
        setUsers(userData);
      }
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAdmin && currentUser) {
      fetchAdminData();
    }
  }, [isAdmin, currentUser]);

  if (!isAdmin) {
    return (
      <div className="py-20 bg-slate-950 text-white min-h-[70vh] flex items-center justify-center">
        <div className="max-w-md bg-slate-900 border border-red-500/30 p-8 rounded-2xl text-center space-y-4">
          <ShieldAlert className="w-12 h-12 text-red-400 mx-auto" />
          <h2 className="text-xl font-bold text-white">Admin Authorization Required</h2>
          <p className="text-xs text-slate-400">
            You must be logged in with the official owner email (<strong className="text-slate-200">harshitarora974@gmail.com</strong>) to access the admin dashboard.
          </p>
        </div>
      </div>
    );
  }

  const handleUpdateInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInquiry || !selectedInquiry.id || !currentUser) return;
    setUpdating(true);
    try {
      const token = await currentUser.getIdToken();
      const res = await fetch(`/api/inquiries/${selectedInquiry.id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          status: editStatus,
          adminNotes: adminNotesInput
        })
      });

      if (res.ok) {
        const updated = await res.json();
        const updatedMapped = { ...updated, id: String(updated.id) };
        setInquiries(prev => prev.map(item => item.id === selectedInquiry.id ? updatedMapped : item));
        setSelectedInquiry(null);
      }
    } catch (err) {
      console.error('Error updating inquiry status:', err);
    } finally {
      setUpdating(false);
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this inquiry?') || !currentUser) return;
    try {
      const token = await currentUser.getIdToken();
      const res = await fetch(`/api/inquiries/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (res.ok) {
        setInquiries(prev => prev.filter(item => item.id !== id));
        if (selectedInquiry?.id === id) setSelectedInquiry(null);
      }
    } catch (err) {
      console.error('Error deleting inquiry:', err);
    }
  };

  // Filtered list
  const filteredInquiries = inquiries.filter(inq => {
    const matchesStatus = statusFilter === 'All' || inq.status === statusFilter;
    const matchesSearch = 
      inq.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inq.userEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (inq.businessName && inq.businessName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      inq.websiteType.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  // Basic stats metrics
  const totalInquiriesCount = inquiries.length;
  const newCount = inquiries.filter(i => i.status === 'New').length;
  const inProgressCount = inquiries.filter(i => ['In Discussion', 'Accepted', 'In Development'].includes(i.status)).length;
  const completedCount = inquiries.filter(i => i.status === 'Completed').length;

  const STATUS_LIST: InquiryStatus[] = ['New', 'Contacted', 'In Discussion', 'Accepted', 'In Development', 'Completed', 'Rejected'];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'New': return <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 text-[11px] font-bold">New</span>;
      case 'Contacted': return <span className="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 text-[11px] font-bold">Contacted</span>;
      case 'In Discussion': return <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[11px] font-bold">In Discussion</span>;
      case 'Accepted': return <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[11px] font-bold">Accepted</span>;
      case 'In Development': return <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[11px] font-bold">In Development</span>;
      case 'Completed': return <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-bold">Completed</span>;
      case 'Rejected': return <span className="px-2 py-0.5 rounded-full bg-red-500/20 text-red-300 border border-red-500/30 text-[11px] font-bold">Rejected</span>;
      default: return <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 text-[11px] font-bold">{status}</span>;
    }
  };

  return (
    <div className="py-10 bg-slate-950 text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-bold mb-2">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Admin Control Panel — HarshCreates</span>
            </div>
            <h1 className="text-2xl font-black text-white">Owner & Admin Dashboard</h1>
            <p className="text-xs text-slate-400 mt-1">
              Logged in as: <strong className="text-cyan-400">{currentUser?.email}</strong>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={fetchAdminData}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700"
            >
              Refresh Data
            </button>
          </div>
        </div>

        {/* Stats Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-2">
            <div className="flex justify-between items-center text-xs text-slate-400">
              <span>Total Inquiries</span>
              <FileText className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="text-2xl font-black text-white">{totalInquiriesCount}</div>
            <p className="text-[10px] text-slate-500">All submitted requests</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-2">
            <div className="flex justify-between items-center text-xs text-slate-400">
              <span>New Pending</span>
              <Clock className="w-4 h-4 text-blue-400" />
            </div>
            <div className="text-2xl font-black text-blue-400">{newCount}</div>
            <p className="text-[10px] text-slate-500">Requires initial contact</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-2">
            <div className="flex justify-between items-center text-xs text-slate-400">
              <span>In Development</span>
              <TrendingUp className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="text-2xl font-black text-cyan-400">{inProgressCount}</div>
            <p className="text-[10px] text-slate-500">Active projects</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-2">
            <div className="flex justify-between items-center text-xs text-slate-400">
              <span>Completed</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-black text-emerald-400">{completedCount}</div>
            <p className="text-[10px] text-slate-500">Successfully launched</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-800 gap-6 text-sm font-semibold">
          <button
            onClick={() => setActiveTab('inquiries')}
            className={`pb-3 flex items-center gap-2 border-b-2 transition-colors ${
              activeTab === 'inquiries'
                ? 'border-cyan-400 text-cyan-400 font-bold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Website Inquiries ({inquiries.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('users')}
            className={`pb-3 flex items-center gap-2 border-b-2 transition-colors ${
              activeTab === 'users'
                ? 'border-cyan-400 text-cyan-400 font-bold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Registered Accounts ({users.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('services')}
            className={`pb-3 flex items-center gap-2 border-b-2 transition-colors ${
              activeTab === 'services'
                ? 'border-cyan-400 text-cyan-400 font-bold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Website Services</span>
          </button>
        </div>

        {/* TAB 1: INQUIRIES MANAGEMENT */}
        {activeTab === 'inquiries' && (
          <div className="space-y-6">
            
            {/* Search & Status Filter Controls */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900 p-4 rounded-2xl border border-slate-800">
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search client or business..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 text-xs">
                <span className="text-slate-400 font-medium flex items-center gap-1">
                  <Filter className="w-3.5 h-3.5" />
                  <span>Filter:</span>
                </span>
                {['All', ...STATUS_LIST].map((st) => (
                  <button
                    key={st}
                    onClick={() => setStatusFilter(st)}
                    className={`px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition-colors ${
                      statusFilter === st
                        ? 'bg-cyan-500 text-slate-950'
                        : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Inquiries Table / Cards Grid */}
            {loading ? (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400">
                Loading client inquiries...
              </div>
            ) : filteredInquiries.length === 0 ? (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400 text-xs">
                No inquiries match your current filter.
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Inquiry Cards List */}
                <div className="lg:col-span-7 space-y-4">
                  {filteredInquiries.map((inq) => (
                    <div 
                      key={inq.id}
                      onClick={() => {
                        setSelectedInquiry(inq);
                        setEditStatus(inq.status);
                        setAdminNotesInput(inq.adminNotes || '');
                      }}
                      className={`bg-slate-900 border rounded-2xl p-5 space-y-3 cursor-pointer transition-all ${
                        selectedInquiry?.id === inq.id
                          ? 'border-cyan-500 bg-slate-900/90 shadow-lg shadow-cyan-500/10'
                          : 'border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white text-sm">{inq.userName}</span>
                          <span className="text-[11px] text-slate-400 font-mono">({inq.userEmail})</span>
                        </div>
                        <div>{getStatusBadge(inq.status)}</div>
                      </div>

                      <div className="text-xs space-y-1">
                        <div className="flex justify-between text-slate-300">
                          <span>Type: <strong className="text-cyan-400">{inq.websiteType}</strong></span>
                          <span>Budget: <strong className="text-emerald-400">{inq.budget}</strong></span>
                        </div>
                        {inq.businessName && inq.businessName !== 'N/A' && (
                          <div className="text-slate-400">Business: {inq.businessName}</div>
                        )}
                      </div>

                      <p className="text-xs text-slate-400 line-clamp-2 bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                        {inq.description}
                      </p>

                      <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-800">
                        <span>Submitted: {new Date(inq.createdAt).toLocaleString()}</span>
                        <span className="text-cyan-400 font-medium">Click to manage & status update →</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Selected Inquiry Detail & Status Updater */}
                <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 sticky top-24">
                  {selectedInquiry ? (
                    <form onSubmit={handleUpdateInquiry} className="space-y-5">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                        <div>
                          <h3 className="text-base font-bold text-white">Inquiry Details</h3>
                          <span className="text-[11px] text-slate-400 font-mono">ID: {selectedInquiry.id}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteInquiry(selectedInquiry.id!)}
                          className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                          title="Delete Inquiry"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Client Info Box */}
                      <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-xs">
                        <div><strong className="text-slate-400">Client Name:</strong> <span className="text-white font-medium">{selectedInquiry.userName}</span></div>
                        <div><strong className="text-slate-400">Email:</strong> <span className="text-cyan-400">{selectedInquiry.userEmail}</span></div>
                        <div><strong className="text-slate-400">Phone:</strong> <span className="text-slate-200">{selectedInquiry.userPhone}</span></div>
                        <div><strong className="text-slate-400">Business:</strong> <span className="text-slate-200">{selectedInquiry.businessName}</span></div>
                        <div><strong className="text-slate-400">Budget:</strong> <span className="text-emerald-400 font-bold">{selectedInquiry.budget}</span></div>
                        <div><strong className="text-slate-400">Preferred Contact:</strong> <span className="text-slate-300">{selectedInquiry.preferredContactMethod}</span></div>
                      </div>

                      {/* Full Requirements */}
                      <div>
                        <label className="block text-xs font-bold text-slate-300 mb-1">Full Description:</label>
                        <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-300 max-h-40 overflow-y-auto">
                          {selectedInquiry.description}
                        </div>
                      </div>

                      {/* Direct Client Contact Actions */}
                      <div className="grid grid-cols-2 gap-2">
                        <a
                          href={`https://wa.me/91${selectedInquiry.userPhone.replace(/\D/g, '')}?text=${encodeURIComponent(`Hello ${selectedInquiry.userName}, this is Harshit from HarshCreates regarding your ${selectedInquiry.websiteType} website request.`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-600/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold"
                        >
                          <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                          <span>WhatsApp Client</span>
                        </a>

                        <a
                          href={`tel:${selectedInquiry.userPhone}`}
                          className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-slate-800 text-slate-200 border border-slate-700 text-xs font-bold"
                        >
                          <Phone className="w-3.5 h-3.5 text-cyan-400" />
                          <span>Call Client</span>
                        </a>
                      </div>

                      {/* Status Dropdown */}
                      <div>
                        <label className="block text-xs font-bold text-slate-300 mb-1">Update Status:</label>
                        <select
                          value={editStatus}
                          onChange={(e) => setEditStatus(e.target.value as InquiryStatus)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                        >
                          {STATUS_LIST.map(st => (
                            <option key={st} value={st}>{st}</option>
                          ))}
                        </select>
                      </div>

                      {/* Admin Internal Notes */}
                      <div>
                        <label className="block text-xs font-bold text-slate-300 mb-1">Admin Note / Client Response Update:</label>
                        <textarea
                          rows={3}
                          placeholder="Write notes or status updates visible to client..."
                          value={adminNotesInput}
                          onChange={(e) => setAdminNotesInput(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-cyan-500"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={updating}
                        className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 text-slate-950 font-bold text-xs shadow-md"
                      >
                        {updating ? 'Saving Update...' : 'Save Inquiry Status Update'}
                      </button>
                    </form>
                  ) : (
                    <div className="text-center py-12 text-slate-500 space-y-2">
                      <Edit3 className="w-8 h-8 mx-auto text-slate-600" />
                      <p className="text-xs">Select any inquiry from the left list to view complete details, change status, or message the client directly.</p>
                    </div>
                  )}
                </div>

              </div>
            )}
          </div>
        )}

        {/* TAB 2: REGISTERED CUSTOMERS ROSTER */}
        {activeTab === 'users' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-lg font-bold text-white">Registered Customer Accounts ({users.length})</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] tracking-wider">
                  <tr>
                    <th className="p-3">User</th>
                    <th className="p-3">Email</th>
                    <th className="p-3">Phone</th>
                    <th className="p-3">Role</th>
                    <th className="p-3">Joined Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {users.map((u) => (
                    <tr key={u.uid} className="hover:bg-slate-950/50">
                      <td className="p-3 font-medium text-white">{u.displayName || 'Customer'}</td>
                      <td className="p-3 text-cyan-400">{u.email}</td>
                      <td className="p-3">{u.phoneNumber || 'N/A'}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          u.role === 'admin' ? 'bg-amber-500/20 text-amber-300' : 'bg-slate-800 text-slate-300'
                        }`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="p-3 text-slate-400">{new Date(u.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: SERVICES MANAGEMENT */}
        {activeTab === 'services' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
            <div>
              <h3 className="text-lg font-bold text-white">Website Development Services</h3>
              <p className="text-xs text-slate-400">Default services displayed on the public website.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {servicesData.map(svc => (
                <div key={svc.id} className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-white text-sm">{svc.title}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300">{svc.category}</span>
                  </div>
                  <p className="text-xs text-slate-400">{svc.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
