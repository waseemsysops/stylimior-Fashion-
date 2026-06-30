import React from 'react';
import { ViewType } from '../types';
import { Globe, ShieldCheck, Heart, Award, Users, MapPin } from 'lucide-react';

interface AboutProps {
  setView: (view: ViewType) => void;
}

export default function About({ setView }: AboutProps) {
  const leadership = [
    {
      name: 'M. Waseem Khan',
      role: 'CEO & Principal Architect',
      bio: 'With over 25 years of luxury garment export expertise, Waseem has guided Stylimior from a local milling house into an award-winning global OEM/ODM exporter.',
      image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=400'
    },
    {
      name: 'Saira Shah',
      role: 'Director of CAD Design & Material Engineering',
      bio: 'Saira heads our virtual prototyping labs, driving the adoption of GOTS-certified yarns and Lectra/CLO 3D virtual fitting solutions across Europe and NY.',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400'
    }
  ];

  const values = [
    {
      icon: <Award size={20} className="text-gold" />,
      title: 'Artisanal Integrity',
      desc: 'We sew with a meticulous 18 stitches per inch density, respecting the heritage of fine tailoring with every weave.'
    },
    {
      icon: <ShieldCheck size={20} className="text-gold" />,
      title: 'Social Compliance',
      desc: 'Fully WRAP Gold and BSCI audited facilities, ensuring fair-wage guarantees, worker safety, and robust health benefits.'
    },
    {
      icon: <Heart size={20} className="text-gold" />,
      title: 'Ecological Stewardship',
      desc: 'Operating with zero chemical waste discharge and utilizing our solar array grids to power 60% of daily manufacturing operations.'
    }
  ];

  return (
    <div className="space-y-24 pb-20">
      {/* Page Header banner */}
      <section className="relative h-64 bg-charcoal overflow-hidden flex items-center">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1524295981966-c447e5a61081?q=80&w=1200" alt="About banner" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 w-full text-white space-y-2">
          <span className="text-[10px] font-bold tracking-widest text-gold uppercase">Brand Heritage</span>
          <h1 className="font-serif text-4xl font-medium tracking-tight">Our Story & Leadership</h1>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-4">
          <span className="text-[10px] font-bold tracking-widest text-gold uppercase">Founding Journey</span>
          <h2 className="font-serif text-3xl font-medium text-charcoal leading-snug">The Evolution of Stylimior</h2>
          <p className="text-xs text-gray-500 font-light leading-relaxed">
            Stylimior Textile & Apparel Manufacturing began with a modest group of five master tailors in Lahore, Pakistan. Our vision was straightforward: to prove that high-volume apparel export could achieve the precision and beauty of bespoke tailoring.
          </p>
        </div>
        <div className="lg:col-span-7 text-xs text-gray-600 space-y-4 font-light leading-relaxed">
          <p>
            By incorporating state-of-the-art German fabric spreading machinery, Japanese Juki sewing systems, and Spanish eco-friendly laundry plants, we scaled our capacities without losing our soul. Today, Stylimior manufactures and exports millions of garments annually to global hubs, from Copenhagen to New York.
          </p>
          <p>
            Our Lahore headquarters features integrated CAD/CAM development centers, raw yarn warehousing, chemical-safe dye mills, advanced automated cutting floors, multiple sewing assembly modules, a dedicated laboratory for pull tests and needle sweeps, and a fully automated global distribution terminal.
          </p>
          <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-6">
            <div className="flex items-center space-x-3 text-charcoal font-semibold text-xs">
              <Globe size={18} className="text-gold" />
              <span>Worldwide Exports</span>
            </div>
            <div className="flex items-center space-x-3 text-charcoal font-semibold text-xs">
              <MapPin size={18} className="text-gold" />
              <span>Headquartered in Pakistan</span>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-gray-50 py-24 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="text-center max-w-xl mx-auto space-y-1.5">
            <span className="text-[10px] font-bold tracking-widest text-gold uppercase">Philosophy</span>
            <h2 className="font-serif text-3xl font-medium text-charcoal">Our Core Commitments</h2>
            <p className="text-xs text-gray-500 font-light">
              Every garment carrying the Stylimior stamp is manufactured in adherence to three unwavering pillars of enterprise excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl border border-gray-100 shadow-xs space-y-4 hover:shadow-lg transition-all">
                <div className="bg-beige w-10 h-10 rounded-full flex items-center justify-center">
                  {v.icon}
                </div>
                <h3 className="text-sm font-semibold text-charcoal uppercase tracking-wider">{v.title}</h3>
                <p className="text-xs text-gray-500 font-light leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="max-w-7xl mx-auto px-6 space-y-16">
        <div className="text-center max-w-xl mx-auto space-y-1.5">
          <span className="text-[10px] font-bold tracking-widest text-gold uppercase">Leadership Team</span>
          <h2 className="font-serif text-3xl font-medium text-charcoal">The Architects of Stylimior</h2>
          <p className="text-xs text-gray-500 font-light">
            Guiding Stylimior’s global compliance, materials science, and tailoring operations with decades of collective experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {leadership.map((leader, idx) => (
            <div key={idx} className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col sm:flex-row">
              <div className="sm:w-2/5 relative h-64 sm:h-auto min-h-[220px]">
                <img src={leader.image} alt={leader.name} className="absolute inset-0 w-full h-full object-cover" />
              </div>
              <div className="sm:w-3/5 p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <h3 className="font-serif text-lg font-medium text-charcoal leading-snug">{leader.name}</h3>
                  <span className="text-[10px] font-bold text-gold uppercase tracking-wider">{leader.role}</span>
                  <p className="text-[11px] text-gray-500 font-light leading-relaxed pt-2">
                    {leader.bio}
                  </p>
                </div>
                <div className="border-t border-gray-100 pt-3 flex items-center space-x-2 text-[10px] text-gray-400 font-mono">
                  <Users size={12} className="text-gold" />
                  <span>Stylimior Executive Committee</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Corporate Social Responsibility (CSR) */}
      <section className="bg-charcoal text-white py-24 rounded-3xl max-w-7xl mx-auto px-8 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1521791136368-1a46827d591a?q=80&w=1200" alt="CSR context background" className="w-full h-full object-cover" />
        </div>
        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 z-10">
          <div className="space-y-4">
            <span className="text-[10px] font-bold tracking-widest text-gold uppercase">Social Impact</span>
            <h2 className="font-serif text-3xl font-light">Ethical Worker Welfare & Communities</h2>
            <p className="text-xs text-gray-300 font-light leading-relaxed">
              We believe global fashion exports must protect and nurture local workforces. That is why Stylimior provides 100% free healthcare checks, fully subsidized hot lunch programs, child care nurseries inside our manufacturing divisions, and continuous technical training courses.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6 text-xs font-light">
            <div className="border-l border-gold/30 pl-5 space-y-1.5">
              <h4 className="font-bold text-white uppercase text-[10px] tracking-wider text-gold">Free Onsite Clinics</h4>
              <p className="text-gray-400 leading-relaxed text-[11px]">
                Full medical desks staffed daily by professional healthcare providers offering continuous preventive care.
              </p>
            </div>
            <div className="border-l border-gold/30 pl-5 space-y-1.5">
              <h4 className="font-bold text-white uppercase text-[10px] tracking-wider text-gold">Fair Wage Guarantees</h4>
              <p className="text-gray-400 leading-relaxed text-[11px]">
                Our salaries consistently exceed local government mandated minimum base-pay charts by up to 35%.
              </p>
            </div>
            <div className="border-l border-gold/30 pl-5 space-y-1.5">
              <h4 className="font-bold text-white uppercase text-[10px] tracking-wider text-gold">Child Care Nurseries</h4>
              <p className="text-gray-400 leading-relaxed text-[11px]">
                Fully secure preschool areas enabling mother artisans to balance their work schedules with parental peace of mind.
              </p>
            </div>
            <div className="border-l border-gold/30 pl-5 space-y-1.5">
              <h4 className="font-bold text-white uppercase text-[10px] tracking-wider text-gold">Technical Training</h4>
              <p className="text-gray-400 leading-relaxed text-[11px]">
                Providing local youth and non-technical staff with certified skills in digital CAD nesting, robotics operation, and quality assurance.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
