import React from 'react';
import { ViewType } from '../types';
import { CERTIFICATIONS } from '../data';
import { ShieldCheck, Award, Zap, Droplet, Heart, CheckCircle } from 'lucide-react';

interface SustainabilityProps {
  setView: (view: ViewType) => void;
}

export default function Sustainability({ setView }: SustainabilityProps) {
  const complianceStats = [
    { value: '98.2%', label: 'Water recycled through MBR plant daily' },
    { value: '60%', label: 'Energy sourced via custom factory Solar fields' },
    { value: 'Zero', label: 'Discharge of harmful chemicals into rivers' },
    { value: '100%', label: 'Certified GOTS organic cotton material stocks' }
  ];

  return (
    <div className="space-y-24 pb-20">
      
      {/* Banner */}
      <section className="relative h-64 bg-charcoal overflow-hidden flex items-center">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1505144182855-758c1f9099db?q=80&w=1200" alt="Sustainability banner" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 w-full text-white space-y-2">
          <span className="text-[10px] font-bold tracking-widest text-gold uppercase">Ecological Stewardship</span>
          <h1 className="font-serif text-4xl font-medium tracking-tight">Sustainable & Compliant Manufacturing</h1>
        </div>
      </section>

      {/* Narrative overview */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-4">
          <span className="text-[10px] font-bold tracking-widest text-gold uppercase">Eco-Innovation</span>
          <h2 className="font-serif text-3xl font-medium text-charcoal leading-snug">Circular Fabric Production Pipelines</h2>
          <p className="text-xs text-gray-500 font-light leading-relaxed">
            The fashion industry is historically a heavy contributor to raw resource depletion. Recognizing our role as one of Pakistan's premium garment manufacturing exporters, Stylimior has integrated sustainable design from the ground up.
          </p>
          <p className="text-xs text-gray-500 font-light leading-relaxed">
            We purchase organic yarn sourced under strict GOTS certificates, incorporate recycled polyester fibers (such as GRS recycled nylon ECONYL), and process our fabric dyes using zero-discharge biological pigments.
          </p>
        </div>

        {/* Big metrics bento */}
        <div className="lg:col-span-6 grid grid-cols-2 gap-6">
          {complianceStats.map((stat, idx) => (
            <div key={idx} className="bg-gray-50 border border-gray-100 p-6 rounded-xl space-y-1.5 shadow-xs">
              <span className="block font-display text-2xl sm:text-3xl font-bold text-gold tracking-tight">{stat.value}</span>
              <p className="text-[10px] text-gray-500 font-light leading-relaxed">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sustainable Divisions (Water, Solar, Worker welfare) */}
      <section className="bg-gray-50 py-24 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="text-center max-w-xl mx-auto space-y-1.5">
            <span className="text-[10px] font-bold tracking-widest text-gold uppercase">Strategic Initiatives</span>
            <h2 className="font-serif text-3xl font-medium text-charcoal">The Three Pillars of Sourcing Purity</h2>
            <p className="text-xs text-gray-500 font-light">
              We focus on clean water recovery, renewable power, and worker health metrics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl border border-gray-100 space-y-4 hover:shadow-lg transition-all">
              <div className="bg-blue-50 text-blue-600 w-10 h-10 rounded-full flex items-center justify-center shrink-0">
                <Droplet size={20} />
              </div>
              <h3 className="text-sm font-semibold text-charcoal uppercase tracking-wider">MBR Closed-Loop Water Plant</h3>
              <p className="text-xs text-gray-500 font-light leading-relaxed">
                Our mill treatment plant processes over 1.5 million liters of indigo effluent daily. It recycles 98.2% of industrial water back to our dye houses as soft water, eliminating raw river dumping.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl border border-gray-100 space-y-4 hover:shadow-lg transition-all">
              <div className="bg-yellow-50 text-yellow-600 w-10 h-10 rounded-full flex items-center justify-center shrink-0">
                <Zap size={20} />
              </div>
              <h3 className="text-sm font-semibold text-charcoal uppercase tracking-wider">Solar Array Grid Power</h3>
              <p className="text-xs text-gray-500 font-light leading-relaxed">
                Operating with a custom 2-megawatt rooftop solar photovoltaic field, offsetting over 2,400 metric tons of carbon emissions annually. Solars support 60% of daily computerized loom runtimes.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl border border-gray-100 space-y-4 hover:shadow-lg transition-all">
              <div className="bg-red-50 text-red-600 w-10 h-10 rounded-full flex items-center justify-center shrink-0">
                <Heart size={20} />
              </div>
              <h3 className="text-sm font-semibold text-charcoal uppercase tracking-wider">Fair Wage & Health Benefits</h3>
              <p className="text-xs text-gray-500 font-light leading-relaxed">
                Providing local weavers and sewers with fair wages, medical treatment coverages, parent nursing rooms, and structured corporate advancement opportunities in design engineering.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: Certifications Portfolio (Compliances) */}
      <section className="max-w-7xl mx-auto px-6 space-y-16">
        <div className="text-center max-w-xl mx-auto space-y-1.5">
          <span className="text-[10px] font-bold tracking-widest text-gold uppercase">Trust Portfolio</span>
          <h2 className="font-serif text-3xl font-medium text-charcoal">Global Certifications & Compliance</h2>
          <p className="text-xs text-gray-500 font-light font-sans">
            Stylimior complies strictly with European and North American retail audits, providing full transparency across every stage of our supply chain.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              className="bg-white border border-gray-100 p-6 rounded-xl shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                {/* Image / Icon preview */}
                <div className="h-40 rounded-lg overflow-hidden bg-gray-50 border border-gray-100 relative">
                  <img src={cert.image} alt={cert.fullName} className="absolute inset-0 w-full h-full object-cover opacity-60" />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 to-transparent flex items-end p-4">
                    <div>
                      <span className="bg-gold text-white text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded">
                        Certified
                      </span>
                      <h4 className="text-sm font-bold text-white mt-1 uppercase tracking-wider font-display">
                        {cert.name}
                      </h4>
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-gray-400 block uppercase">Official Name</span>
                  <p className="text-xs font-semibold text-charcoal leading-snug">{cert.fullName}</p>
                </div>

                <p className="text-[11px] text-gray-500 font-light leading-relaxed">
                  {cert.description}
                </p>
              </div>

              <div className="border-t border-gray-100 pt-4 flex items-center space-x-1.5 text-[9px] font-bold text-green-700 uppercase tracking-widest">
                <CheckCircle size={12} className="text-green-600" />
                <span>ACTIVE AUDIT STATUS: GREEN</span>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
