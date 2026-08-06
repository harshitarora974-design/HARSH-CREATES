import React from 'react';
import { Phone, Mail, MessageSquare, MapPin, Code2, Heart, ExternalLink, ShieldCheck, FileText, Scale, HelpCircle } from 'lucide-react';

interface FooterProps {
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
  onOpenUse: () => void;
  onOpenSetupGuide: () => void;
  onNavigateHome: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenPrivacy,
  onOpenTerms,
  onOpenUse,
  onOpenSetupGuide,
  onNavigateHome
}) => {
  const mapSearchUrl = "https://www.google.com/maps/search/?api=1&query=Sardulgarh+Mansa+Punjab+India";

  return (
    <footer className="bg-slate-950 text-white border-t border-slate-800/80 pt-16 pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div 
              onClick={onNavigateHome}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="w-10 h-10 bg-cyan-500/10 border border-cyan-500/30 rounded-xl flex items-center justify-center text-cyan-400 font-bold text-lg font-mono group-hover:scale-105 transition-transform">
                HC
              </div>
              <div>
                <span className="font-extrabold text-xl tracking-tight uppercase text-white group-hover:text-cyan-400 transition-colors font-outfit">
                  HarshCreates
                </span>
                <p className="text-[10px] text-cyan-400 font-mono uppercase tracking-wider">Harshit Kumar • Web Creator</p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Designing and developing custom, modern, responsive websites for local businesses, restaurants, creators, and professionals in Sardulgarh, Mansa, Punjab and across the globe.
            </p>

            <div className="text-xs font-mono text-slate-400 space-y-1 pt-1">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>Sardulgarh, Mansa, Punjab, India</span>
              </p>
            </div>
          </div>

          {/* Column 2: Direct Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              <span>GET IN TOUCH</span>
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li>
                <a 
                  href="https://wa.me/917719777493?text=Hello%20Harshit,%20I%20want%20to%20discuss%20a%20website%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-emerald-400 transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>WhatsApp: +91 7719777493</span>
                </a>
              </li>
              <li>
                <a 
                  href="tel:7719777493"
                  className="flex items-center gap-2 hover:text-cyan-400 transition-colors"
                >
                  <Phone className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <span>Call: +91 7719777493</span>
                </a>
              </li>
              <li>
                <a 
                  href="mailto:harshitarora974@gmail.com"
                  className="flex items-center gap-2 hover:text-cyan-400 transition-colors"
                >
                  <Mail className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <span>Email: harshitarora974@gmail.com</span>
                </a>
              </li>
              <li>
                <a 
                  href={mapSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-cyan-400 transition-colors"
                >
                  <ExternalLink className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <span>Google Maps Location</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal & Policy Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              <span>POLICIES & LEGAL</span>
            </h3>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <button 
                  onClick={onOpenPrivacy}
                  className="flex items-center gap-2 hover:text-cyan-400 transition-colors text-left"
                >
                  <ShieldCheck className="w-4 h-4 text-slate-500" />
                  <span>Privacy Policy</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={onOpenTerms}
                  className="flex items-center gap-2 hover:text-cyan-400 transition-colors text-left"
                >
                  <FileText className="w-4 h-4 text-slate-500" />
                  <span>Terms of Service</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={onOpenUse}
                  className="flex items-center gap-2 text-cyan-400 font-medium hover:underline transition-colors text-left"
                >
                  <Scale className="w-4 h-4 text-cyan-400" />
                  <span>Terms of Use</span>
                </button>
              </li>
              <li className="pt-2">
                <button 
                  onClick={onOpenSetupGuide}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-amber-500/40 bg-amber-500/10 text-amber-300 text-[11px] font-bold uppercase tracking-wider hover:bg-amber-500 hover:text-slate-950 transition-colors shadow-sm"
                >
                  <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
                  <span>Deployment & Setup Guide</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Quick Contact Button */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              <span>QUICK CONTACT</span>
            </h3>
            <a
              href="https://wa.me/917719777493?text=Hello%20Harshit,%20I%20want%20to%20discuss%20a%20website."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold uppercase tracking-wider bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl transition-all shadow-md shadow-emerald-500/20"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Me</span>
            </a>

            <a
              href="tel:7719777493"
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-bold uppercase tracking-wider border border-slate-700 bg-slate-900/60 hover:bg-slate-800 rounded-xl transition-all text-white"
            >
              <Phone className="w-3.5 h-3.5 text-cyan-400" />
              <span>Call Direct</span>
            </a>
          </div>

        </div>

        {/* Copyright & Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <p>© {new Date().getFullYear()} HarshCreates (Harshit Kumar). All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span>Built with precision in Sardulgarh, Mansa, Punjab</span>
          </p>
        </div>

      </div>
    </footer>
  );
};

