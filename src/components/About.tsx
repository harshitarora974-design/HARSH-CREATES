import React from 'react';
import { GraduationCap, Code, Cpu, BookOpen, MapPin, Check, Sparkles, Terminal } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-slate-950 text-white relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 border-b border-slate-800 gap-4">
          <div>
            <p className="text-cyan-400 text-xs font-bold uppercase tracking-widest mb-2 font-mono flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span>ABOUT THE DEVELOPER</span>
            </p>
            <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white font-outfit">
              Harshit Kumar
            </h2>
          </div>
          <div className="text-xs font-mono text-slate-400 uppercase tracking-wider bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl">
            B.E. CSE AI/ML Student • Web Creator • Punjab
          </div>
        </div>

        {/* Content Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Biography Card */}
          <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 p-6 sm:p-8 rounded-3xl space-y-6 shadow-xl relative overflow-hidden">
            
            {/* Top Accent Light Bar */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-transparent" />

            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <span className="text-xs font-mono text-cyan-400 font-bold flex items-center gap-2">
                <Terminal className="w-4 h-4" />
                <span>BIOGRAPHY</span>
              </span>
              <Code className="w-5 h-5 text-cyan-400" />
            </div>

            <h3 className="text-2xl font-bold tracking-tight text-white font-outfit">
              Building Digital Solutions for Real Businesses
            </h3>

            {/* Prompt Bio Quote */}
            <blockquote className="text-slate-200 text-sm sm:text-base leading-relaxed pl-4 border-l-2 border-cyan-400 italic bg-slate-950/40 p-4 rounded-r-2xl border-y border-r border-slate-800/50">
              "I am a first-year B.E. CSE AI/ML student and developer interested in building modern websites and digital solutions. I have completed courses in C, C++, Python and other programming languages and I'm continuously expanding my development skills."
            </blockquote>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Through <strong className="text-white uppercase font-bold">HarshCreates</strong>, I apply my foundation in computer science and modern web tools to build high-quality websites for local businesses, professionals, restaurants, and individuals looking for a strong digital presence.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-center gap-3 text-xs font-mono uppercase text-slate-300 bg-slate-950 p-4 rounded-2xl border border-slate-800">
                <MapPin className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>Sardulgarh, Mansa, Punjab</span>
              </div>
              <div className="flex items-center gap-3 text-xs font-mono uppercase text-slate-300 bg-slate-950 p-4 rounded-2xl border border-slate-800">
                <Cpu className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>AI/ML & Full-Stack Web</span>
              </div>
            </div>
          </div>

          {/* Technical Skills & Languages Completed */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 p-6 sm:p-8 rounded-3xl space-y-5 shadow-xl">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <span className="text-xs font-mono text-cyan-400 font-bold flex items-center gap-2">
                  <GraduationCap className="w-4 h-4" />
                  <span>QUALIFICATIONS</span>
                </span>
                <BookOpen className="w-4 h-4 text-cyan-400" />
              </div>

              <div className="space-y-3">
                <div className="p-4 rounded-2xl border border-slate-800 bg-slate-950/60 hover:border-slate-700 transition-colors">
                  <div className="flex justify-between items-center text-xs font-bold uppercase text-white mb-1">
                    <span>C Programming</span>
                    <span className="text-emerald-400 font-mono text-[10px] bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full">[COMPLETED]</span>
                  </div>
                  <p className="text-[11px] text-slate-400">Core algorithms, memory management & logic design.</p>
                </div>

                <div className="p-4 rounded-2xl border border-slate-800 bg-slate-950/60 hover:border-slate-700 transition-colors">
                  <div className="flex justify-between items-center text-xs font-bold uppercase text-white mb-1">
                    <span>C++ Object Oriented</span>
                    <span className="text-emerald-400 font-mono text-[10px] bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full">[COMPLETED]</span>
                  </div>
                  <p className="text-[11px] text-slate-400">Data structures, OOP paradigms & efficient computation.</p>
                </div>

                <div className="p-4 rounded-2xl border border-slate-800 bg-slate-950/60 hover:border-slate-700 transition-colors">
                  <div className="flex justify-between items-center text-xs font-bold uppercase text-white mb-1">
                    <span>Python Programming</span>
                    <span className="text-emerald-400 font-mono text-[10px] bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full">[COMPLETED]</span>
                  </div>
                  <p className="text-[11px] text-slate-400">Automation scripts, AI/ML basics & data handling.</p>
                </div>

                <div className="p-4 rounded-2xl border border-slate-800 bg-slate-950/60 hover:border-slate-700 transition-colors">
                  <div className="flex justify-between items-center text-xs font-bold uppercase text-white mb-1">
                    <span>Modern Web Stack</span>
                    <span className="text-cyan-400 font-mono text-[10px] bg-cyan-500/10 border border-cyan-500/30 px-2 py-0.5 rounded-full">[ACTIVE]</span>
                  </div>
                  <p className="text-[11px] text-slate-400">React, TypeScript, Tailwind CSS, Firebase, Express.</p>
                </div>
              </div>
            </div>

            {/* Direct Access Banner */}
            <div className="border border-cyan-500/30 bg-cyan-500/5 p-5 rounded-2xl">
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-white">Direct Developer Access</h4>
                  <p className="text-xs text-slate-300 mt-1">
                    Work directly with Harshit Kumar. Fast communication, transparent code, and dedicated project support.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

