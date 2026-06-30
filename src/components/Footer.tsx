import React, { useState } from 'react';
import { ViewType } from '../types';
import { Mail, Phone, MapPin, ArrowRight, Instagram, Linkedin, Twitter, Globe } from 'lucide-react';

interface FooterProps {
  setView: (view: ViewType) => void;
  setSelectedProductId: (id: string | null) => void;
}

export default function Footer({ setView, setSelectedProductId }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNavClick = (view: ViewType) => {
    setView(view);
    setSelectedProductId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-charcoal text-white pt-20 pb-10 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 border-b border-gray-800 pb-16">
        {/* Brand identity column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex flex-col">
            <span className="font-display text-2xl font-bold tracking-[0.25em] text-white">STYLIMIOR</span>
            <span className="text-[8px] font-semibold tracking-[0.45em] text-gold uppercase mt-1">TEXTILE & APPAREL</span>
          </div>
          <p className="text-gray-400 text-xs leading-relaxed max-w-sm font-sans font-light">
            Stylimior Textile & Apparel Manufacturing is an award-winning garment OEM and ODM based in Pakistan, supplying GOTS certified luxury garments, circular knitwear, and selvedge denim to premium brands worldwide.
          </p>
          <div className="flex space-x-4 text-gray-400">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-gold transition-colors" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-gold transition-colors" aria-label="Instagram">
              <Instagram size={18} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-gold transition-colors" aria-label="Twitter">
              <Twitter size={18} />
            </a>
          </div>
        </div>

        {/* Column 2: Products */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold tracking-widest text-gold uppercase">Apparel Catalog</h4>
          <ul className="text-xs text-gray-400 space-y-2.5">
            <li>
              <button onClick={() => handleNavClick('products')} className="hover:text-white transition-colors">
                Luxury Tailoring
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('products')} className="hover:text-white transition-colors">
                Egyptian Dress Shirts
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('products')} className="hover:text-white transition-colors">
                Heavy French Terry
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('products')} className="hover:text-white transition-colors">
                Vintage Selvedge Denim
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('products')} className="hover:text-white transition-colors">
                Eco Activewear Leggings
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: B2B & Manufacturing */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold tracking-widest text-gold uppercase">Corporate & B2B</h4>
          <ul className="text-xs text-gray-400 space-y-2.5">
            <li>
              <button onClick={() => handleNavClick('manufacturing')} className="hover:text-white transition-colors">
                Capabilities
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('contact')} className="hover:text-white transition-colors">
                Request Quote (RFQ)
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('sustainability')} className="hover:text-white transition-colors">
                Compliance & Certs
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('dashboard')} className="hover:text-white transition-colors">
                Client Portal
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('contact')} className="hover:text-white transition-colors">
                Become Distributor
              </button>
            </li>
          </ul>
        </div>

        {/* Column 4: Newsletter */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold tracking-widest text-gold uppercase">Newsletter</h4>
          <p className="text-[11px] text-gray-400 leading-relaxed font-light">
            Subscribe to receive exclusive insights into textile technology trends and manufacturing innovations.
          </p>
          {subscribed ? (
            <div className="text-xs text-gold font-semibold uppercase tracking-wider animate-fade-in">
              Subscription confirmed. Welcome.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex border-b border-gray-700 py-1.5" id="footer-newsletter-form">
              <input
                id="footer-newsletter-email"
                type="email"
                required
                placeholder="Enter email address"
                className="bg-transparent text-xs w-full focus:outline-none placeholder-gray-500 text-white"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="text-gray-400 hover:text-gold transition-colors" aria-label="Subscribe">
                <ArrowRight size={16} />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Head Office, Factory & Contacts Row */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-gray-800 text-gray-400 text-xs">
        <div className="flex items-start space-x-3">
          <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
          <div>
            <h5 className="font-bold text-white uppercase tracking-wider text-[10px] mb-1">Lahore Head Office & Factory</h5>
            <p className="font-light leading-relaxed">
              Industrial Estate, Gate 4, Quaid-e-Azam Town, Lahore, Punjab, 54770, Pakistan.
            </p>
          </div>
        </div>

        <div className="flex items-start space-x-3">
          <Phone size={16} className="text-gold mt-0.5 shrink-0" />
          <div>
            <h5 className="font-bold text-white uppercase tracking-wider text-[10px] mb-1">Inquiries & Desk</h5>
            <p className="font-light">Sales: +92 42 111-789-567</p>
            <p className="font-light">Corporate: +92 42 3591-1200</p>
          </div>
        </div>

        <div className="flex items-start space-x-3">
          <Mail size={16} className="text-gold mt-0.5 shrink-0" />
          <div>
            <h5 className="font-bold text-white uppercase tracking-wider text-[10px] mb-1">Electronic Mail</h5>
            <p className="font-light">Client Relations: sales@stylimior.com</p>
            <p className="font-light">Compliance desk: audit@stylimior.com</p>
          </div>
        </div>
      </div>

      {/* Copyright and standards footer section */}
      <div className="max-w-7xl mx-auto px-6 pt-8 flex flex-col md:flex-row items-center justify-between text-gray-500 text-[10px] uppercase tracking-widest font-medium">
        <div>
          <span>© 2026 STYLIMIOR TEXTILE & APPAREL MANUFACTURING LTD. ALL RIGHTS RESERVED.</span>
        </div>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <span className="text-gray-400">AQL 1.5 Quality Standard</span>
          <span>•</span>
          <span className="text-gray-400">GOTS & BSCI Certified</span>
        </div>
      </div>
    </footer>
  );
}
