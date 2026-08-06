import React from 'react';
import { Building2, UtensilsCrossed, UserCheck, Wrench, Smartphone, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';

interface ServicesProps {
  onSelectService: (serviceType: string) => void;
}

export const servicesData = [
  {
    id: 'business',
    title: 'Business Websites',
    category: 'Commercial',
    icon: Building2,
    badge: 'Most Popular',
    description: 'Modern, clean, and high-converting websites designed specifically for local businesses, shops, companies, and service providers.',
    features: [
      'Company Profile & About Section',
      'Services & Price List Displays',
      'Direct Contact & WhatsApp Inquiry Buttons',
      'Google Maps Location Integration',
      'SEO-Optimized Structure'
    ]
  },
  {
    id: 'restaurant',
    title: 'Restaurant Websites',
    category: 'Hospitality',
    icon: UtensilsCrossed,
    badge: 'High Demand',
    description: 'Interactive digital menus, contact & table inquiry systems, online ordering interfaces, and restaurant-focused branding.',
    features: [
      'Digital Food & Drink Menu Display',
      'Online Order Inquiry System',
      'Table Reservation Contact Forms',
      'Location & Timings Showcase',
      'WhatsApp Order Forwarding'
    ]
  },
  {
    id: 'portfolio',
    title: 'Portfolio Websites',
    category: 'Personal & Professional',
    icon: UserCheck,
    badge: 'Quick Launch',
    description: 'Professional personal websites for students, developers, creators, freelancers, and working professionals to showcase work.',
    features: [
      'Interactive Resume & Project Showcase',
      'Skills & Qualifications Matrix',
      'Contact Form & Direct Social Links',
      'Downloadable PDF Resume Link',
      'Clean & Elegant Typography'
    ]
  },
  {
    id: 'custom',
    title: 'Custom Websites',
    category: 'Bespoke Development',
    icon: Sparkles,
    badge: 'Tailored',
    description: 'Websites engineered completely around your specific unique business workflows, custom forms, database needs, and design ideas.',
    features: [
      'Custom Database Integrations',
      'Interactive Web Tools & Calculators',
      'Customer Login & Dashboard Portals',
      'Unique Brand Aesthetics & Animations',
      'Flexible Scalable Architecture'
    ]
  },
  {
    id: 'responsive',
    title: 'Responsive Web Design',
    category: 'Optimization',
    icon: Smartphone,
    badge: 'Included',
    description: 'Pixel-perfect mobile, tablet, and desktop layouts ensuring your website looks flawless on every screen size.',
    features: [
      'Mobile-First Layouts',
      'Touch-Friendly Navigation & Menus',
      'Optimized Image & Font Loading',
      'Cross-Browser Compatibility',
      'Fast Load Speeds on Mobile Networks'
    ]
  },
  {
    id: 'maintenance',
    title: 'Website Maintenance',
    category: 'Support',
    icon: Wrench,
    badge: 'Post-Launch',
    description: 'Ongoing updates, content additions, security enhancements, and design tweaks when you need changes made to your site.',
    features: [
      'Text & Content Updates',
      'Adding New Products/Menu Items',
      'Bug Fixes & Speed Optimization',
      'Domain & Hosting Guidance',
      'Direct WhatsApp Technical Support'
    ]
  }
];

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  return (
    <section id="services" className="py-20 bg-slate-950 text-white relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 border-b border-slate-800 gap-4">
          <div>
            <p className="text-cyan-400 text-xs font-bold uppercase tracking-widest mb-2 font-mono flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span>DEVELOPMENT OFFERINGS</span>
            </p>
            <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white font-outfit">
              Services
            </h2>
          </div>
          <div className="text-xs font-mono text-slate-400 uppercase tracking-wider bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl">
            01 — TAILORED SOLUTIONS
          </div>
        </div>

        {/* Services Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((svc, idx) => {
            const Icon = svc.icon;
            const idxStr = (idx + 1).toString().padStart(2, '0');
            return (
              <div 
                key={svc.id}
                className="bg-slate-900/80 border border-slate-800 p-6 sm:p-7 rounded-3xl flex flex-col justify-between hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/5 hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden"
              >
                {/* Accent Hover Light */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl group-hover:bg-cyan-500/15 transition-all pointer-events-none" />

                <div>
                  {/* Index & Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-cyan-400 font-mono font-bold text-xs bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-full">
                      SERVICE [{idxStr}]
                    </div>
                    {svc.badge && (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 bg-slate-800 border border-slate-700 text-slate-200 rounded-full">
                        {svc.badge}
                      </span>
                    )}
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-center gap-3.5 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-cyan-400 group-hover:border-cyan-500/40 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-xl tracking-tight text-white group-hover:text-cyan-400 transition-colors font-outfit">
                      {svc.title}
                    </h3>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed mt-2">
                    {svc.description}
                  </p>

                  {/* Feature Bullets */}
                  <ul className="mt-5 space-y-2 pt-4 border-t border-slate-800 text-xs text-slate-300">
                    {svc.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <div className="pt-6 mt-6 border-t border-slate-800">
                  <button
                    onClick={() => onSelectService(svc.title)}
                    className="w-full flex items-center justify-between py-3 px-4 text-xs font-bold uppercase tracking-wider rounded-xl border border-slate-700 bg-slate-950 text-slate-200 hover:bg-cyan-500 hover:text-slate-950 hover:border-cyan-500 transition-all group/btn shadow-sm"
                  >
                    <span>Request {svc.title}</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

