import React, { useState, useEffect } from 'react';
import { ViewType, Product } from '../types';
import { PRODUCTS, CAPABILITIES, PROCESS_STEPS, STATISTICS } from '../data';
import { ArrowRight, Box, Zap, Anchor, Shield, Award, ChevronLeft, ChevronRight, MessageSquareCode } from 'lucide-react';

interface HomeProps {
  setView: (view: ViewType) => void;
  setSelectedProductId: (id: string | null) => void;
  onAddToWishlist: (product: Product) => void;
  wishlist: Product[];
  openAssistant: () => void;
}

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1600', // Luxury models
  'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1600', // Editorial photoshoot
  'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1600'  // Sartorial male suit
];

export default function Home({ setView, setSelectedProductId, onAddToWishlist, wishlist, openAssistant }: HomeProps) {
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const handleProductClick = (id: string) => {
    setSelectedProductId(id);
    setView('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (view: ViewType) => {
    setView(view);
    setSelectedProductId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-24 pb-20 overflow-hidden">
      
      {/* SECTION 1: LUXURY HERO (Fullscreen slideshow) */}
      <section className="relative h-[85vh] bg-charcoal overflow-hidden flex items-center">
        {/* Carousel Images */}
        {HERO_IMAGES.map((img, idx) => (
          <div
            key={img}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === heroIndex ? 'opacity-40' : 'opacity-0'
            }`}
          >
            <img src={img} alt="Stylimior editorial fashion slideshow" className="w-full h-full object-cover scale-105" />
          </div>
        ))}

        {/* Ambient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/30 to-transparent" />

        {/* Hero Copy */}
        <div className="relative max-w-7xl mx-auto px-6 w-full z-10 text-white space-y-6">
          <div className="space-y-1">
            <span className="text-gold text-[10px] font-bold tracking-[0.4em] uppercase block">
              Stylimior Textile & Apparel
            </span>
            <span className="h-0.5 w-12 bg-gold block" />
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-extralight tracking-tight leading-[1.1] max-w-4xl">
            Sartorial Precision.<br />
            <span className="font-medium italic text-gold">Ethically Manufactured</span>.
          </h1>

          <p className="text-xs sm:text-sm text-gray-300 font-light max-w-md leading-relaxed font-sans">
            Bridging elite European couture design with world-class, carbon-conscious apparel manufacturing in Pakistan. Certified GOTS organic and fully WRAP compliant.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
            <button
              onClick={() => handleNavClick('products')}
              id="hero-explore-collection"
              className="px-8 py-3.5 bg-white text-charcoal hover:bg-gold hover:text-white font-bold text-[10px] uppercase tracking-widest rounded transition-all duration-300 shadow-lg text-center cursor-pointer"
            >
              Explore Catalog
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              id="hero-request-rfq"
              className="px-8 py-3.5 border border-white/30 text-white hover:bg-white/10 font-bold text-[10px] uppercase tracking-widest rounded transition-all duration-300 text-center cursor-pointer"
            >
              Request B2B Quote
            </button>
          </div>
        </div>

        {/* Navigation Dot Indicators */}
        <div className="absolute bottom-10 left-6 flex space-x-2">
          {HERO_IMAGES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setHeroIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === heroIndex ? 'w-8 bg-gold' : 'w-2 bg-white/40'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* SECTION 2: STATS SUMMARY (Bento stats rail) */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="bg-charcoal text-white rounded-2xl p-8 md:p-12 shadow-2xl grid grid-cols-2 lg:grid-cols-5 gap-8">
          {STATISTICS.map((stat, idx) => (
            <div key={idx} className="space-y-2 border-r last:border-r-0 border-gray-800/80 pr-4">
              <span className="block font-display text-3xl sm:text-4xl font-semibold text-gold tracking-tight">{stat.value}</span>
              <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-snug">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: EDITORIAL COLLECTION PREVIEW (Featured Catalog Items) */}
      <section className="max-w-7xl mx-auto px-6 space-y-12">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between border-b border-gray-100 pb-6">
          <div className="space-y-1">
            <span className="text-[10px] font-bold tracking-widest text-gold uppercase">Exclusive Showcase</span>
            <h2 className="font-serif text-3xl font-medium text-charcoal">Featured Atelier Collections</h2>
          </div>
          <button
            onClick={() => handleNavClick('products')}
            className="text-xs font-bold text-charcoal hover:text-gold uppercase tracking-widest flex items-center space-x-1.5 transition-colors mt-4 md:mt-0"
          >
            <span>View All Collections</span>
            <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.filter(p => p.isFeatured).slice(0, 4).map((product) => {
            const isWishlisted = wishlist.some(w => w.id === product.id);
            return (
              <div
                key={product.id}
                className="group relative flex flex-col justify-between bg-white border border-gray-100 rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
              >
                {/* Image Section */}
                <div className="relative aspect-[3/4] overflow-hidden bg-gray-50 cursor-pointer" onClick={() => handleProductClick(product.id)}>
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {product.isNewArrival && (
                    <span className="absolute top-4 left-4 bg-charcoal text-white text-[8px] font-bold uppercase tracking-widest px-2.5 py-1">
                      New Arrival
                    </span>
                  )}
                  {product.isBestSeller && (
                    <span className="absolute top-4 left-4 bg-gold text-white text-[8px] font-bold uppercase tracking-widest px-2.5 py-1">
                      B2B Best Seller
                    </span>
                  )}
                </div>

                {/* Content Section */}
                <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <span className="text-[8px] font-bold tracking-widest text-gold uppercase block">
                      {product.category.replace('-', ' ')}
                    </span>
                    <h3
                      onClick={() => handleProductClick(product.id)}
                      className="font-serif text-sm font-medium text-charcoal hover:text-gold cursor-pointer transition-colors line-clamp-1"
                    >
                      {product.name}
                    </h3>
                    <p className="text-[10px] text-gray-500 line-clamp-2 leading-relaxed font-light">
                      {product.description}
                    </p>
                  </div>

                  <div className="border-t border-gray-100 pt-3.5 flex items-center justify-between text-xs mt-3">
                    <div className="flex flex-col">
                      <span className="text-[8px] font-bold uppercase tracking-widest text-gray-400">Target price</span>
                      <span className="font-semibold text-charcoal">${product.price.toFixed(2)} USD</span>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-[8px] font-bold uppercase tracking-widest text-gray-400">Min. MOQ</span>
                      <span className="font-semibold text-charcoal">{product.moq} pcs</span>
                    </div>
                  </div>
                </div>

                {/* Bottom interactive sheet */}
                <div className="p-4 pt-0">
                  <button
                    onClick={() => handleProductClick(product.id)}
                    className="w-full py-2.5 bg-charcoal/5 hover:bg-charcoal hover:text-white transition-all text-center text-[9px] font-bold uppercase tracking-widest rounded"
                  >
                    Configure RFQ & Specs
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: CAPABILITIES TEASER (Interactive Industrial Grid) */}
      <section className="bg-gray-50 py-24 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="max-w-xl space-y-2">
            <span className="text-[10px] font-bold tracking-widest text-gold uppercase">Engineered for Perfection</span>
            <h2 className="font-serif text-3xl font-medium text-charcoal">Advanced Garment Manufacturing Capabilities</h2>
            <p className="text-xs text-gray-500 font-light leading-relaxed">
              Our state-of-the-art facility in Pakistan utilizes robotic automation, digital drafting, and strict quality control matrices matching global luxury retail standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CAPABILITIES.slice(0, 2).map((cap) => (
              <div
                key={cap.id}
                className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 grid grid-cols-1 sm:grid-cols-12"
              >
                <div className="sm:col-span-5 relative h-48 sm:h-full min-h-[220px]">
                  <img src={cap.image} alt={cap.title} className="absolute inset-0 w-full h-full object-cover" />
                </div>
                <div className="sm:col-span-7 p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-serif text-lg font-medium text-charcoal leading-snug">{cap.title}</h3>
                    <p className="text-[11px] text-gray-500 font-light leading-relaxed">{cap.description}</p>
                  </div>
                  <ul className="space-y-1.5 text-[10px] text-gray-600 font-medium font-sans">
                    {cap.details.slice(0, 2).map((det, index) => (
                      <li key={index} className="flex items-center space-x-2">
                        <span className="h-1 w-1 bg-gold rounded-full" />
                        <span>{det}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => handleNavClick('manufacturing')}
                    className="text-left text-[9px] font-bold tracking-widest text-gold uppercase hover:text-charcoal transition-colors pt-2"
                  >
                    Explore capability details →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: PRODUCTION TIMELINE (How We Manufacture) */}
      <section className="max-w-7xl mx-auto px-6 space-y-16">
        <div className="text-center max-w-xl mx-auto space-y-1.5">
          <span className="text-[10px] font-bold tracking-widest text-gold uppercase">Process Sequence</span>
          <h2 className="font-serif text-3xl font-medium text-charcoal">The Manufacturing Timeline</h2>
          <p className="text-xs text-gray-500 font-light">
            An overview of Stylimior’s structured 6-stage bulk manufacturing and rigorous export process.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 relative">
          {PROCESS_STEPS.map((step, idx) => (
            <div key={idx} className="relative group bg-white border border-gray-100 p-5 rounded-lg shadow-xs hover:border-gold/50 hover:shadow-md transition-all duration-300 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl font-bold text-gold/30 group-hover:text-gold transition-colors">{step.step}</span>
                <span className="h-1.5 w-1.5 bg-gray-200 group-hover:bg-gold rounded-full" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-semibold text-charcoal leading-snug line-clamp-1">{step.title}</h4>
                <p className="text-[10px] text-gray-400 leading-relaxed font-light">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 6: CLIENT TESTIMONIALS */}
      <section className="bg-beige/30 py-24 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4 space-y-4">
            <span className="text-[10px] font-bold tracking-widest text-gold uppercase">Trade Feedback</span>
            <h2 className="font-serif text-3xl font-medium text-charcoal leading-snug">Testimonials from Global Partners</h2>
            <p className="text-xs text-gray-500 font-light leading-relaxed">
              We cultivate deep partnerships with top-tier international retailers, activewear houses, and private boutiques by prioritizing immaculate sewing and flawless lead times.
            </p>
            <div className="pt-2">
              <button
                onClick={() => handleNavClick('contact')}
                className="px-6 py-3 bg-charcoal hover:bg-gold text-white font-bold text-[9px] uppercase tracking-widest rounded transition-colors"
              >
                Join Our Client Roster
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-xs space-y-4">
              <div className="flex items-center space-x-1 text-gold">
                {Array(5).fill(0).map((_, i) => <Award key={i} size={14} className="fill-gold" />)}
              </div>
              <p className="text-xs text-gray-600 italic leading-relaxed font-light">
                "Finding a manufacturing partner that can supply true, certified organic cotton apparel with consistent stitching margins was very difficult. Stylimior's GOTS setup is pristine, and our QC audits passed flawlessly."
              </p>
              <div>
                <h4 className="text-xs font-bold text-charcoal">Markus Schneider</h4>
                <p className="text-[9px] text-gray-400 uppercase tracking-wider">VP Sourcing, Berlin Apparel Corp</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-xs space-y-4">
              <div className="flex items-center space-x-1 text-gold">
                {Array(5).fill(0).map((_, i) => <Award key={i} size={14} className="fill-gold" />)}
              </div>
              <p className="text-xs text-gray-600 italic leading-relaxed font-light">
                "Their digital CLO 3D design sampling has saved us weeks in prototype iterations. We approved blazers, shirts, and jeans on parametric models and got bulk packages in New York exactly on schedule."
              </p>
              <div>
                <h4 className="text-xs font-bold text-charcoal">Sophia Vance</h4>
                <p className="text-[9px] text-gray-400 uppercase tracking-wider">Founder, Vance Couture NYC</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: SUSTAINABLE CTA CARD */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="relative rounded-3xl overflow-hidden bg-charcoal text-white p-8 md:p-16 flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Background image fade */}
          <div className="absolute inset-0 opacity-15">
            <img src="https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=1600" alt="Weaving loom close up" className="w-full h-full object-cover" />
          </div>

          <div className="relative space-y-4 max-w-2xl z-10">
            <span className="text-[10px] font-bold tracking-widest text-gold uppercase">Sustainable Future</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-light leading-snug">
              Looking for a certified <span className="font-normal italic text-gold">green factory</span> setup?
            </h2>
            <p className="text-xs text-gray-300 font-light leading-relaxed">
              We run clean manufacturing pipelines utilizing 98.2% recycled water through our custom MBR plant and deploy solar power arrays to offset carbon emission indexes.
            </p>
          </div>

          <div className="relative flex flex-col sm:flex-row items-stretch space-y-3 sm:space-y-0 sm:space-x-4 shrink-0 w-full lg:w-auto z-10">
            <button
              onClick={() => handleNavClick('sustainability')}
              className="px-8 py-4 bg-gold hover:bg-white hover:text-charcoal text-white font-bold text-[10px] uppercase tracking-widest rounded transition-all duration-300 shadow-md text-center cursor-pointer"
            >
              Our Sustainability Blueprint
            </button>
            <button
              onClick={openAssistant}
              className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-[10px] uppercase tracking-widest rounded transition-all duration-300 text-center cursor-pointer"
            >
              Ask AI Sourcing Specs
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
