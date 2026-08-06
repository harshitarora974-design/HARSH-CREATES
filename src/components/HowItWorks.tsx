import React from 'react';
import { Lightbulb, MessageSquareCode, Code2, Rocket, ArrowRight } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Idea & Vision',
      description: 'Fill out the website inquiry form or reach out on WhatsApp to share your website requirements.',
      icon: Lightbulb
    },
    {
      step: '02',
      title: 'Discuss Requirements',
      description: 'We connect to finalize required features, pages, design layout, content, and timeline.',
      icon: MessageSquareCode
    },
    {
      step: '03',
      title: 'Custom Build',
      description: 'I write clean, modern code with responsive mobile optimization, fast speed, and smooth UX.',
      icon: Code2
    },
    {
      step: '04',
      title: 'Live Launch',
      description: 'Your finished website goes live on the web with complete deployment and support.',
      icon: Rocket
    }
  ];

  return (
    <section id="process" className="py-20 bg-slate-950 text-white relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 border-b border-slate-800 gap-4">
          <div>
            <p className="text-cyan-400 text-xs font-bold uppercase tracking-widest mb-2 font-mono flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span>DEVELOPMENT WORKFLOW</span>
            </p>
            <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white font-outfit">
              How It Works
            </h2>
          </div>
          <div className="text-xs font-mono text-slate-400 uppercase tracking-wider bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl">
            02 — 4-STEP PROCESS
          </div>
        </div>

        {/* Steps Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((st) => {
            const Icon = st.icon;
            return (
              <div 
                key={st.step}
                className="bg-slate-900/80 border border-slate-800 p-6 sm:p-7 rounded-3xl flex flex-col justify-between relative group hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/5 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-800">
                    <span className="text-2xl font-mono font-black text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-xl">
                      [{st.step}]
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-400 group-hover:text-cyan-400 group-hover:border-cyan-500/40 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold tracking-tight text-white mb-2 font-outfit">
                    {st.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {st.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-800 flex justify-between items-center text-[11px] font-mono text-slate-500 uppercase">
                  <span>STEP {st.step} OF 04</span>
                  <ArrowRight className="w-4 h-4 text-cyan-400 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

