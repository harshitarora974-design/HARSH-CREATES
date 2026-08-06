import React, { useState } from 'react';
import { Phone, MessageSquare, User, LogOut, ShieldAlert, LayoutDashboard, Menu, X, Code2, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  onOpenAuth: () => void;
  activeView: 'home' | 'dashboard' | 'admin';
  setActiveView: (view: 'home' | 'dashboard' | 'admin') => void;
  onOpenInquiry: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  onOpenAuth, 
  activeView, 
  setActiveView,
  onOpenInquiry
}) => {
  const { currentUser, userProfile, isAdmin, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (anchorId?: string) => {
    setActiveView('home');
    setMobileMenuOpen(false);
    if (anchorId) {
      setTimeout(() => {
        const elem = document.getElementById(anchorId);
        if (elem) {
          elem.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-950/85 backdrop-blur-xl border-b border-slate-800/80 text-white transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          onClick={() => handleNavClick()} 
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-cyan-400 to-blue-600 flex items-center justify-center text-slate-950 shadow-md shadow-cyan-500/20 group-hover:scale-105 transition-transform">
            <Code2 className="w-5 h-5 font-bold" />
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-black tracking-tight text-white group-hover:text-cyan-400 transition-colors uppercase font-outfit">
              HarshCreates
            </div>
            <div className="text-[10px] text-slate-400 font-medium uppercase tracking-widest flex items-center gap-1 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Harshit Kumar • Web Creator</span>
            </div>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-semibold uppercase tracking-wider text-slate-300">
          <button 
            onClick={() => handleNavClick()}
            className={`py-1 hover:text-cyan-400 transition-colors relative ${activeView === 'home' ? 'text-cyan-400 font-bold' : ''}`}
          >
            Home
            {activeView === 'home' && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-cyan-400 rounded-full" />
            )}
          </button>
          <button 
            onClick={() => handleNavClick('about')}
            className="py-1 hover:text-cyan-400 transition-colors"
          >
            About
          </button>
          <button 
            onClick={() => handleNavClick('services')}
            className="py-1 hover:text-cyan-400 transition-colors"
          >
            Services
          </button>
          <button 
            onClick={() => handleNavClick('process')}
            className="py-1 hover:text-cyan-400 transition-colors"
          >
            Process
          </button>
          <button 
            onClick={() => handleNavClick('location')}
            className="py-1 hover:text-cyan-400 transition-colors"
          >
            Location
          </button>
        </nav>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Direct Phone Call */}
          <a
            href="tel:7719777493"
            className="flex items-center gap-1.5 px-3.5 py-2 border border-slate-700 bg-slate-900/60 rounded-xl text-xs font-semibold tracking-wider text-slate-200 hover:bg-slate-800 hover:text-white hover:border-slate-600 transition-all shadow-sm"
            title="Call Harshit Kumar Direct"
          >
            <Phone className="w-3.5 h-3.5 text-cyan-400" />
            <span>Call Me</span>
          </a>

          {/* Quick WhatsApp */}
          <a
            href="https://wa.me/917719777493?text=Hello%20Harshit,%20I%20want%20to%20discuss%20a%20website%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3.5 py-2 border border-emerald-500/30 bg-emerald-500/10 rounded-xl text-emerald-300 hover:bg-emerald-500/20 hover:border-emerald-500/50 text-xs font-semibold tracking-wider transition-all shadow-sm"
            title="WhatsApp Harshit Kumar"
          >
            <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
            <span>WhatsApp</span>
          </a>

          {/* User Auth / Dashboard Button */}
          {currentUser ? (
            <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
              <button
                onClick={() => setActiveView('dashboard')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-sm ${
                  activeView === 'dashboard'
                    ? 'bg-cyan-500 text-slate-950 font-black shadow-cyan-500/20'
                    : 'border border-slate-700 bg-slate-900/80 text-white hover:bg-slate-800'
                }`}
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>My Requests</span>
              </button>

              {isAdmin && (
                <button
                  onClick={() => setActiveView('admin')}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-sm ${
                    activeView === 'admin'
                      ? 'bg-amber-400 text-slate-950 font-black'
                      : 'border border-amber-500/40 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20'
                  }`}
                  title="Admin Control Dashboard"
                >
                  <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
                  <span>Admin</span>
                </button>
              )}

              <button
                onClick={logout}
                className="p-2 text-slate-400 hover:text-red-400 transition-colors rounded-lg hover:bg-red-500/10"
                title="Log Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-white text-slate-950 hover:bg-cyan-400 transition-all shadow-sm hover:shadow-cyan-400/20"
            >
              <User className="w-4 h-4" />
              <span>Login / Account</span>
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden items-center gap-2">
          {currentUser && (
            <button
              onClick={() => setActiveView(activeView === 'dashboard' ? 'home' : 'dashboard')}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-semibold flex items-center gap-1"
              title="Dashboard"
            >
              <LayoutDashboard className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-slate-950/95 backdrop-blur-xl px-4 pt-4 pb-6 space-y-4 animate-fade-in">
          <div className="flex flex-col gap-1 font-medium text-slate-200 text-sm">
            <button 
              onClick={() => handleNavClick()}
              className={`text-left py-2.5 px-3 rounded-xl hover:bg-slate-900 transition-colors ${activeView === 'home' ? 'bg-slate-900 text-cyan-400 font-bold' : ''}`}
            >
              Home
            </button>
            <button 
              onClick={() => handleNavClick('about')}
              className="text-left py-2.5 px-3 rounded-xl hover:bg-slate-900 transition-colors"
            >
              About Harshit
            </button>
            <button 
              onClick={() => handleNavClick('services')}
              className="text-left py-2.5 px-3 rounded-xl hover:bg-slate-900 transition-colors"
            >
              Services
            </button>
            <button 
              onClick={() => handleNavClick('process')}
              className="text-left py-2.5 px-3 rounded-xl hover:bg-slate-900 transition-colors"
            >
              How It Works
            </button>
            <button 
              onClick={() => handleNavClick('location')}
              className="text-left py-2.5 px-3 rounded-xl hover:bg-slate-900 transition-colors"
            >
              Location & Contact
            </button>
          </div>

          <div className="pt-3 border-t border-slate-800 grid grid-cols-2 gap-2">
            <a
              href="tel:7719777493"
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold bg-slate-900 text-slate-200 border border-slate-800"
            >
              <Phone className="w-4 h-4 text-cyan-400" />
              <span>Call Direct</span>
            </a>
            <a
              href="https://wa.me/917719777493?text=Hello%20Harshit,%20I%20want%20to%20discuss%20a%20website%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30"
            >
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp</span>
            </a>
          </div>

          <div className="pt-2">
            {currentUser ? (
              <div className="space-y-2">
                <button
                  onClick={() => { setActiveView('dashboard'); setMobileMenuOpen(false); }}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs shadow-md shadow-cyan-500/20"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>My Customer Dashboard</span>
                </button>
                
                {isAdmin && (
                  <button
                    onClick={() => { setActiveView('admin'); setMobileMenuOpen(false); }}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold text-xs"
                  >
                    <ShieldAlert className="w-4 h-4" />
                    <span>Admin Control Panel</span>
                  </button>
                )}

                <button
                  onClick={() => { logout(); setMobileMenuOpen(false); }}
                  className="w-full py-2.5 text-center text-xs text-red-400 font-medium hover:underline"
                >
                  Log Out ({userProfile?.displayName || currentUser.email})
                </button>
              </div>
            ) : (
              <button
                onClick={() => { onOpenAuth(); setMobileMenuOpen(false); }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 text-slate-950 font-bold text-sm shadow-md"
              >
                <User className="w-4 h-4" />
                <span>Login or Register Account</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

