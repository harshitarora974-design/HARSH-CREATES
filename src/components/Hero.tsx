import React from 'react';
import { ArrowRight, Phone, MessageSquare, CheckCircle2, Sparkles, Globe, Smartphone, ShieldCheck, Zap, Terminal } from 'lucide-react';

interface HeroProps {
  onOpenInquiry: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenInquiry }) => {
  return (
    <section className="relative overflow-hidden bg-slate-950 pt-12 pb-20 md:pt-20 md:pb-28 text-white">
      {/* Background Subtle Radial Gradient & Grid Mesh */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-gradient-to-b from-cyan-500/10 via-blue-600/5 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Copy */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Live Availability Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 shadow-sm font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-emerald-400 font-bold">AVAILABLE FOR PROJECTS</span>
              <span className="text-slate-600">•</span>
              <span className="text-slate-400">HarshCreates</span>
            </div>

            {/* Main Bold Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.02] tracking-tight text-white font-outfit">
              Crafting Modern, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-500">
                High-Performance
              </span> <br />
              Websites for Business
            </h1>

            {/* Subheading Quote */}
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl border-l-2 border-cyan-400 pl-4 py-1">
              I build custom, mobile-first websites tailored for local businesses, restaurants, creators, and brands. Optimized for extreme speed, search visibility, and client conversion.
            </p>

            {/* Key Value Badges */}
            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold uppercase tracking-wider text-slate-300 font-mono">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>Custom UI/UX</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>Mobile Responsive</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>Lightning Fast</span>
              </div>
            </div>

            {/* Call To Actions */}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Primary CTA */}
              <button
                onClick={onOpenInquiry}
                className="bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-extrabold py-4 px-8 rounded-xl text-sm sm:text-base uppercase tracking-wider flex items-center justify-between gap-4 transition-all shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5 group"
              >
                <span>Create My Website</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Secondary CTA: Call & WhatsApp */}
              <div className="flex gap-2">
                <a
                  href="tel:7719777493"
                  className="flex-1 text-center border border-slate-700 bg-slate-900/80 py-4 px-5 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-200 hover:bg-slate-800 hover:text-white transition-all shadow-sm flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-cyan-400" />
                  <span>Call Me</span>
                </a>
                <a
                  href="https://wa.me/917719777493?text=Hello%20Harshit,%20I%20want%20to%20discuss%20creating%20a%20website%20for%20my%20business."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center border border-emerald-500/40 bg-emerald-500/10 py-4 px-5 rounded-xl text-xs font-bold uppercase tracking-wider text-emerald-300 hover:bg-emerald-500/20 transition-all shadow-sm flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-400" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Contact Location Bar */}
            <p className="text-[11px] text-slate-400 font-mono uppercase tracking-wider pt-2 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              <span>HARSHIT KUMAR • +91 7719777493 • SARDULGARH, MANSA, PUNJAB</span>
            </p>
          </div>

          {/* Hero Visual Card / Capability Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="bg-slate-900/90 border border-slate-800 p-6 sm:p-8 rounded-3xl space-y-6 shadow-2xl backdrop-blur-xl relative">
              
              {/* Top Accent Light Bar */}
              <div className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />

              {/* Card Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-2 text-xs text-cyan-400 font-mono font-bold uppercase tracking-wider">
                  <Terminal className="w-4 h-4" />
                  <span>CAPABILITIES</span>
                </div>
                <div className="text-[11px] font-mono text-slate-500 uppercase">
                  HARSHCREATES.COM
                </div>
              </div>

              {/* Service Capabilities Highlight */}
              <div className="space-y-3.5">
                <div className="p-4 rounded-2xl border border-slate-800 bg-slate-950/60 space-y-1 hover:border-slate-700 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-cyan-400 text-xs font-mono font-bold">[01] BUSINESS & PORTFOLIOS</span>
                    <Globe className="w-4 h-4 text-cyan-400" />
                  </div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-tight">High Conversion Design</h3>
                  <p className="text-xs text-slate-400">Tailored UI, rapid load times, and clear calls to action.</p>
                </div>

                <div className="p-4 rounded-2xl border border-slate-800 bg-slate-950/60 space-y-1 hover:border-slate-700 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-cyan-400 text-xs font-mono font-bold">[02] RESTAURANTS & MENUS</span>
                    <Smartphone className="w-4 h-4 text-cyan-400" />
                  </div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-tight">Digital Menus & WhatsApp Ordering</h3>
                  <p className="text-xs text-slate-400">Scan QR codes, browse item menus, and order via WhatsApp.</p>
                </div>

                <div className="p-4 rounded-2xl border border-slate-800 bg-slate-950/60 space-y-1 hover:border-slate-700 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-cyan-400 text-xs font-mono font-bold">[03] CUSTOM WEB APPLICATIONS</span>
                    <Zap className="w-4 h-4 text-cyan-400" />
                  </div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-tight">Portals & Client Dashboards</h3>
                  <p className="text-xs text-slate-400">Real-time status tracking, database sync, and inquiry management.</p>
                </div>
              </div>

              {/* Owner Micro Profile */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-slate-950 text-sm font-mono shadow-sm">
                    HK
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-tight text-white">Harshit Kumar</div>
                    <div className="text-[10px] text-slate-400 uppercase font-mono">B.E. CSE AI/ML • Full-Stack Creator</div>
                  </div>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300 border border-cyan-500/30 px-3 py-1 rounded-full bg-cyan-500/10">
                  READY TO BUILD
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

