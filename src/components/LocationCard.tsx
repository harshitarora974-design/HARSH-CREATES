import React from 'react';
import { MapPin, ExternalLink, Phone, Mail, MessageSquare, Clock, Globe } from 'lucide-react';

export const LocationCard: React.FC = () => {
  const mapSearchUrl = "https://www.google.com/maps/search/?api=1&query=Sardulgarh+Mansa+Punjab+India";

  return (
    <section id="location" className="py-20 bg-slate-950 text-white relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 border-b border-slate-800 gap-4 mb-10">
          <div>
            <p className="text-cyan-400 text-xs font-bold uppercase tracking-widest mb-2 font-mono flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span>LOCATION & DIRECT CONTACT</span>
            </p>
            <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white font-outfit">
              Get In Touch
            </h2>
          </div>
          <div className="text-xs font-mono text-slate-400 uppercase tracking-wider bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl">
            04 — PUNJAB, INDIA
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Location Info Card */}
          <div className="lg:col-span-5 bg-slate-900/80 border border-slate-800 p-6 sm:p-8 rounded-3xl flex flex-col justify-between space-y-6 shadow-xl">
            <div className="space-y-6">
              <div className="flex items-start gap-4 pb-4 border-b border-slate-800">
                <div className="p-3 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-2xl">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold tracking-tight text-white font-outfit">HarshCreates HQ</h3>
                  <p className="text-xs font-mono text-cyan-400 uppercase mt-1">Sardulgarh, Mansa, Punjab, India</p>
                  <p className="text-[11px] font-mono text-slate-400 uppercase mt-0.5">Pincode: 151507 • Punjab</p>
                </div>
              </div>

              <div className="space-y-3 text-xs text-slate-300">
                <a
                  href="tel:7719777493"
                  className="flex items-center gap-3.5 p-3.5 bg-slate-950 border border-slate-800 rounded-2xl hover:border-cyan-500/50 transition-all group"
                >
                  <Phone className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <div>
                    <span className="text-slate-400 block text-[10px] font-mono uppercase">Phone / Direct Call</span>
                    <span className="font-bold text-white group-hover:text-cyan-400 transition-colors">+91 7719777493</span>
                  </div>
                </a>

                <a
                  href="https://wa.me/917719777493"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-3.5 bg-emerald-500/5 border border-emerald-500/30 rounded-2xl hover:border-emerald-500 transition-all group"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <div>
                    <span className="text-emerald-400/80 block text-[10px] font-mono uppercase">WhatsApp Message</span>
                    <span className="font-bold text-emerald-300">+91 7719777493</span>
                  </div>
                </a>

                <a
                  href="mailto:harshitarora974@gmail.com"
                  className="flex items-center gap-3.5 p-3.5 bg-slate-950 border border-slate-800 rounded-2xl hover:border-cyan-500/50 transition-all group"
                >
                  <Mail className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <div>
                    <span className="text-slate-400 block text-[10px] font-mono uppercase">Email Contact</span>
                    <span className="font-bold text-white group-hover:text-cyan-400 transition-colors">harshitarora974@gmail.com</span>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 p-3.5 bg-slate-950 border border-slate-800 rounded-2xl">
                  <Clock className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <div>
                    <span className="text-slate-400 block text-[10px] font-mono uppercase">Working Hours</span>
                    <span className="font-medium text-white">Mon – Sat: 9:00 AM – 8:00 PM IST</span>
                  </div>
                </div>
              </div>
            </div>

            {/* External Google Maps Button */}
            <div className="pt-4 border-t border-slate-800">
              <a
                href={mapSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between py-3.5 px-4 text-xs font-bold uppercase tracking-wider rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 transition-all shadow-md shadow-cyan-400/20"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Map Preview Frame */}
          <div className="lg:col-span-7 bg-slate-900/80 border border-slate-800 rounded-3xl overflow-hidden min-h-[380px] relative flex flex-col shadow-xl">
            <div className="bg-slate-950 px-5 py-3.5 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                  Location Map — Sardulgarh, Mansa, Punjab
                </span>
              </div>
              <span className="text-[10px] font-mono text-slate-400 uppercase">Google Maps Embed</span>
            </div>
            
            <div className="flex-1 w-full h-full relative min-h-[320px]">
              <iframe
                title="Google Maps Location for Sardulgarh, Mansa, Punjab"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '340px' }}
                loading="lazy"
                allowFullScreen
                src="https://maps.google.com/maps?q=Sardulgarh%2C%20Mansa%2C%20Punjab%2C%20India&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full filter invert contrast-125 opacity-85 hover:opacity-100 transition-opacity"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

