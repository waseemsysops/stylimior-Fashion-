import React, { useState } from 'react';
import { ViewType } from '../types';
import { PRODUCTS, CAPABILITIES } from '../data';
import { PenTool, Scissors, Cpu, Droplet, CheckSquare, Layers, HelpCircle, ArrowRight } from 'lucide-react';

interface ManufacturingProps {
  setView: (view: ViewType) => void;
}

const DEPARTMENTS = [
  {
    id: 'dept-01',
    icon: <PenTool size={18} />,
    title: '3D CAD & Drafting',
    machine: 'Gerber Accumark & CLO 3D v2026',
    desc: 'Our design department translates flat sketches or traditional tech-packs into three-dimensional parametric sewing models. This allows us to run fabric stretch tests, fit checking, and marker nesting optimizations digitally.',
    metrics: { capacity: '20 style sets daily', efficiency: '+85% fabric saving', team: '12 CAD engineers' },
    image: 'https://images.unsplash.com/photo-1524295981966-c447e5a61081?q=80&w=800'
  },
  {
    id: 'dept-02',
    icon: <Scissors size={18} />,
    title: 'Automated Cutting',
    machine: 'Gerber Synchron cutters & Bullmer spreaders',
    desc: 'Operating with micro-blade reciprocating knives. Computerized vacuum beds hold fabric plies absolutely flat, cutting nested pattern markers with surgical 0.1mm geometrical precision across wovens, knits, and delicate silks.',
    metrics: { capacity: '12,000 meters daily', precision: '0.1mm margins', team: '18 automated operators' },
    image: 'https://images.unsplash.com/photo-1504198453319-5ce911bafcde?q=80&w=800'
  },
  {
    id: 'dept-03',
    icon: <Cpu size={18} />,
    title: 'Robotic Sewing lines',
    machine: 'Juki computerized, Brother, Pegasus interlocks',
    desc: 'Housing over 1,500 high-speed electronic lockstitchers synchronized to a centralized ERP cloud. Thread tension is adjusted dynamically by internal step-motors to match fabric thickness, completely preventing seam puckering.',
    metrics: { capacity: '15,000 garments daily', stitchRate: '18-20 stitches/inch', team: '1,500 expert artisans' },
    image: 'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?q=80&w=800'
  },
  {
    id: 'dept-04',
    icon: <Droplet size={18} />,
    title: 'Sustainable Washing',
    machine: 'Spanish Jeanologia laser, e-Flow & Ozone',
    desc: 'Our laundry finishing division utilizes advanced Spanish Jeanologia systems. We replace harmful hand scraping and stone washing with precision laser carving, bleaching fabric with ozone, and applying softeners via eco-friendly nanobubbles.',
    metrics: { capacity: '5,000 denim units daily', ecoRating: '95% water reduction', team: '24 laundry technicians' },
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=800'
  },
  {
    id: 'dept-05',
    icon: <CheckSquare size={18} />,
    title: 'Quality Testing Labs',
    machine: 'SGS calibrated pull testers & Hashima needle detectors',
    desc: 'Each Stylimior garment undergoes four rigorous gates of inspection. This includes incoming yarn test metrics, in-line assembly sewing checks, AQL 1.5 final packing inspects, and mandatory dual metal-detection sweeps.',
    metrics: { standard: 'AQL 1.5 compliant', needleSweep: '100% Hashima scanned', team: '32 QA officers' },
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=800'
  }
];

export default function Manufacturing({ setView }: ManufacturingProps) {
  const [activeDept, setActiveDept] = useState('dept-01');

  const selectedDept = DEPARTMENTS.find((d) => d.id === activeDept) || DEPARTMENTS[0];

  return (
    <div className="space-y-24 pb-20">
      {/* Banner */}
      <section className="relative h-64 bg-charcoal overflow-hidden flex items-center">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200" alt="Manufacturing banner" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 w-full text-white space-y-2">
          <span className="text-[10px] font-bold tracking-widest text-gold uppercase">Production Floor</span>
          <h1 className="font-serif text-4xl font-medium tracking-tight">Apparel Manufacturing Excellence</h1>
        </div>
      </section>

      {/* Production Capacity & Overview */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-4">
          <span className="text-[10px] font-bold tracking-widest text-gold uppercase">Enterprise Setup</span>
          <h2 className="font-serif text-3xl font-medium text-charcoal leading-snug">World-Class Garment Export Facilities</h2>
          <p className="text-xs text-gray-500 font-light leading-relaxed">
            Stylimior Textile & Apparel Manufacturing operates multi-acre production blocks housing raw fiber spinners, dye houses, computerized cutting floors, flexible modular sewing setups, eco-washing divisions, and smart shipping ports. 
          </p>
          <p className="text-xs text-gray-500 font-light leading-relaxed">
            We operate with over 1,500 computerized sewing lines under strict AQL 1.5 inspection criteria, producing over 15,000 high-finish garments daily for top-tier international fashion houses.
          </p>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-6">
          <div className="bg-beige p-6 rounded-xl space-y-1.5 border border-gold/15">
            <span className="block text-[10px] font-bold uppercase tracking-widest text-gold">Sewing Capacity</span>
            <span className="block font-display text-2xl font-bold text-charcoal">1,500+ Lines</span>
            <p className="text-[10px] text-gray-500 font-light leading-relaxed">High-performance Juki lockstitchers synced to real-time tension controllers.</p>
          </div>
          <div className="bg-charcoal text-white p-6 rounded-xl space-y-1.5 shadow-xl">
            <span className="block text-[10px] font-bold uppercase tracking-widest text-gold">Daily Garment Output</span>
            <span className="block font-display text-2xl font-bold text-white">15,000+ Pcs</span>
            <p className="text-[10px] text-gray-400 font-light leading-relaxed">Continuous production cells matching flexible ODM styles and private labels.</p>
          </div>
          <div className="bg-gray-50 p-6 rounded-xl space-y-1.5 border border-gray-100">
            <span className="block text-[10px] font-bold uppercase tracking-widest text-gray-400">Export Standard</span>
            <span className="block font-display text-2xl font-bold text-charcoal">AQL 1.5</span>
            <p className="text-[10px] text-gray-500 font-light leading-relaxed">Strict regulatory inspections from incoming materials to cargo packaging.</p>
          </div>
          <div className="bg-gray-50 p-6 rounded-xl space-y-1.5 border border-gray-100">
            <span className="block text-[10px] font-bold uppercase tracking-widest text-gray-400">Green Standard</span>
            <span className="block font-display text-2xl font-bold text-charcoal">GOTS & WRAP</span>
            <p className="text-[10px] text-gray-500 font-light leading-relaxed">Operating certified chemical-safe dye mills and fair-wage compliance.</p>
          </div>
        </div>
      </section>

      {/* Interactive Department Tab-Browser */}
      <section className="bg-gray-50 py-24 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="text-center max-w-xl mx-auto space-y-1.5">
            <span className="text-[10px] font-bold tracking-widest text-gold uppercase">Floor Directory</span>
            <h2 className="font-serif text-3xl font-medium text-charcoal">Department-Level Operational Tour</h2>
            <p className="text-xs text-gray-500 font-light">
              Toggle through our specialized factory departments to explore operational structures, machinery details, and performance metrics.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Tab buttons */}
            <div className="lg:col-span-4 space-y-2">
              {DEPARTMENTS.map((dept) => (
                <button
                  key={dept.id}
                  onClick={() => setActiveDept(dept.id)}
                  id={`tab-select-${dept.id}`}
                  className={`w-full text-left p-4 rounded-lg flex items-center space-x-4 border transition-all cursor-pointer ${
                    activeDept === dept.id
                      ? 'bg-charcoal border-charcoal text-white shadow-lg translate-x-1'
                      : 'bg-white border-gray-200 text-gray-600 hover:border-gold'
                  }`}
                >
                  <div className={`p-2 rounded-md ${activeDept === dept.id ? 'bg-gold text-white' : 'bg-gray-100 text-gray-500'}`}>
                    {dept.icon}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider">{dept.title}</h4>
                    <span className={`text-[9px] block ${activeDept === dept.id ? 'text-gray-300' : 'text-gray-400'}`}>
                      {dept.machine.split('&')[0]}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Tab Display Area */}
            <div className="lg:col-span-8 bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-xl grid grid-cols-1 md:grid-cols-12 min-h-[400px]">
              <div className="md:col-span-5 relative h-48 md:h-full">
                <img src={selectedDept.image} alt={selectedDept.title} className="absolute inset-0 w-full h-full object-cover" />
              </div>
              <div className="md:col-span-7 p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div>
                    <span className="text-[9px] font-bold text-gold uppercase tracking-widest">Active Department Room</span>
                    <h3 className="font-serif text-2xl font-medium text-charcoal leading-snug mt-0.5">{selectedDept.title}</h3>
                  </div>

                  <div className="space-y-1 bg-beige/30 p-3.5 rounded-lg border border-gold/10">
                    <span className="text-[8px] font-bold uppercase tracking-wider text-gold">Primary Machine Inventory</span>
                    <p className="text-xs font-semibold text-charcoal">{selectedDept.machine}</p>
                  </div>

                  <p className="text-xs text-gray-500 font-light leading-relaxed">
                    {selectedDept.desc}
                  </p>
                </div>

                {/* Metrics detail grids */}
                <div className="border-t border-gray-100 pt-6 grid grid-cols-3 gap-4 text-center">
                  {Object.entries(selectedDept.metrics).map(([key, val]) => (
                    <div key={key} className="space-y-1">
                      <span className="block text-[8px] font-bold text-gray-400 uppercase tracking-widest">{key}</span>
                      <span className="block text-xs font-bold text-charcoal">{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B2B RFQ Inquiry CTA */}
      <section className="max-w-5xl mx-auto px-6">
        <div className="border border-gold/20 bg-beige/30 rounded-2xl p-8 md:p-12 text-center space-y-6">
          <span className="text-[10px] font-bold tracking-widest text-gold uppercase">B2B Manufacturing Setup</span>
          <h2 className="font-serif text-3xl font-light text-charcoal leading-snug">
            Ready to deploy your <span className="font-normal italic text-gold">custom private label</span> collection?
          </h2>
          <p className="text-xs text-gray-500 font-light max-w-xl mx-auto leading-relaxed">
            Collaborate with our apparel engineering teams to manufacture custom garment samples from scratch, test sizing tolerances, and lock down high-yield production cycles.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row justify-center items-center space-y-3 sm:space-y-0 sm:space-x-4">
            <button
              onClick={() => setView('contact')}
              className="px-8 py-3.5 bg-charcoal hover:bg-gold text-white font-bold text-[10px] uppercase tracking-widest rounded transition-all shadow-md cursor-pointer"
            >
              Inquire OEM / ODM Specs
            </button>
            <button
              onClick={() => setView('dashboard')}
              className="px-8 py-3.5 border border-gray-300 hover:border-charcoal text-charcoal font-bold text-[10px] uppercase tracking-widest rounded transition-all cursor-pointer"
            >
              Access B2B RFQ Hub
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
