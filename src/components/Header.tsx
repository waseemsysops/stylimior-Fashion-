import React, { useState } from 'react';
import { Search, ShoppingBag, Heart, User, Globe, ChevronDown, Menu, X } from 'lucide-react';
import { ViewType, Product } from '../types';

interface HeaderProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
  selectedProductId: string | null;
  setSelectedProductId: (id: string | null) => void;
  cartCount: number;
  wishlistCount: number;
  openAssistant: () => void;
}

export default function Header({
  currentView,
  setView,
  setSelectedProductId,
  cartCount,
  wishlistCount,
  openAssistant
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');

  const navItems = [
    { label: 'Home', view: 'home' as ViewType },
    { label: 'Our Story', view: 'about' as ViewType },
    { label: 'Manufacturing', view: 'manufacturing' as ViewType, mega: 'manufacturing' },
    { label: 'Collections', view: 'products' as ViewType, mega: 'collections' },
    { label: 'Sustainability', view: 'sustainability' as ViewType },
    { label: 'B2B RFQ Hub', view: 'dashboard' as ViewType },
    { label: 'Inquiries', view: 'contact' as ViewType }
  ];

  const handleNavClick = (view: ViewType) => {
    setView(view);
    setSelectedProductId(null);
    setIsMobileMenuOpen(false);
    setActiveMegaMenu(null);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Left Side: Mobile Menu Indicator & Language Switcher */}
        <div className="flex items-center space-x-6">
          <button
            id="mobile-menu-toggle"
            className="md:hidden text-charcoal hover:text-gold transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <div className="hidden md:flex items-center space-x-2 text-xs font-medium uppercase tracking-widest text-gray-500 hover:text-charcoal cursor-pointer transition-colors">
            <Globe size={13} />
            <span>EN</span>
            <ChevronDown size={10} />
          </div>
          
          <button 
            onClick={openAssistant}
            id="ai-assistant-header-btn"
            className="hidden lg:flex items-center space-x-1.5 px-3 py-1 border border-gold/40 rounded-full bg-beige/40 text-[10px] font-semibold uppercase tracking-wider text-gold hover:bg-gold hover:text-white transition-all duration-300"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-gold"></span>
            </span>
            <span>AI Concierge</span>
          </button>
        </div>

        {/* Center: Brand Identity */}
        <div className="flex flex-col items-center cursor-pointer select-none" onClick={() => handleNavClick('home')}>
          <span className="font-display text-2xl font-bold tracking-[0.25em] text-charcoal">STYLIMIOR</span>
          <span className="text-[7px] font-medium tracking-[0.45em] text-gray-400 uppercase -mt-0.5">TEXTILE & APPAREL</span>
        </div>

        {/* Right Side: Quick Action Bar */}
        <div className="flex items-center space-x-5 text-charcoal">
          {/* Search trigger */}
          <div className="relative">
            <button
              id="search-button-header"
              className="hover:text-gold transition-colors p-1"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Search Catalog"
            >
              <Search size={19} />
            </button>
            {searchOpen && (
              <div className="absolute right-0 top-12 w-72 bg-white border border-gray-100 shadow-xl p-3 rounded-lg flex items-center space-x-2 animate-fade-in">
                <input
                  id="header-search-input"
                  type="text"
                  placeholder="Ask AI Search: 'Merino wool'..."
                  className="w-full text-xs border border-gray-200 px-3 py-2 rounded focus:outline-none focus:ring-1 focus:ring-gold"
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && searchVal.trim()) {
                      handleNavClick('products');
                      // Trigger artificial click/event to pass query
                      (window as any)._aiSearchQuery = searchVal;
                      setSearchOpen(false);
                      setSearchVal('');
                    }
                  }}
                />
              </div>
            )}
          </div>

          <button
            id="wishlist-btn-header"
            onClick={() => handleNavClick('wishlist')}
            className="relative hover:text-gold transition-colors p-1"
            aria-label="Wishlist"
          >
            <Heart size={19} />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-charcoal text-[9px] font-bold text-white w-4 h-4 rounded-full flex items-center justify-center border border-white">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            id="cart-btn-header"
            onClick={() => handleNavClick('cart')}
            className="relative hover:text-gold transition-colors p-1 animate-pulse"
            aria-label="Shopping Cart"
          >
            <ShoppingBag size={19} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-gold text-[9px] font-bold text-white w-4 h-4 rounded-full flex items-center justify-center border border-white">
                {cartCount}
              </span>
            )}
          </button>

          <button
            id="account-btn-header"
            onClick={() => handleNavClick('dashboard')}
            className={`hover:text-gold transition-colors p-1 ${currentView === 'dashboard' ? 'text-gold' : ''}`}
            aria-label="B2B Portal"
          >
            <User size={19} />
          </button>
        </div>
      </div>

      {/* Primary Navigation Menu Bar (Desktop Only) */}
      <nav className="hidden md:flex justify-center border-t border-gray-100/50 bg-white/50 h-11 items-center space-x-10 text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-500">
        {navItems.map((item) => (
          <div
            key={item.label}
            className="relative h-full flex items-center"
            onMouseEnter={() => item.mega ? setActiveMegaMenu(item.mega) : setActiveMegaMenu(null)}
          >
            <button
              onClick={() => handleNavClick(item.view)}
              className={`hover:text-charcoal transition-colors h-full flex items-center relative ${
                currentView === item.view ? 'text-charcoal' : ''
              }`}
            >
              <span>{item.label}</span>
              {currentView === item.view && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-charcoal animate-fade-in" />
              )}
            </button>
          </div>
        ))}
      </nav>

      {/* Mega Menu Dropdowns (Desktop only) */}
      {activeMegaMenu === 'manufacturing' && (
        <div
          className="absolute left-0 right-0 top-[125px] bg-white border-b border-gray-100 shadow-2xl z-40 p-10 animate-slide-down"
          onMouseLeave={() => setActiveMegaMenu(null)}
        >
          <div className="max-w-7xl mx-auto grid grid-cols-4 gap-8">
            <div className="space-y-4">
              <h4 className="text-xs font-bold tracking-widest text-charcoal uppercase">Capabilities</h4>
              <ul className="text-xs text-gray-500 space-y-2.5">
                <li className="hover:text-charcoal cursor-pointer transition-colors" onClick={() => handleNavClick('manufacturing')}>Overview</li>
                <li className="hover:text-charcoal cursor-pointer transition-colors" onClick={() => handleNavClick('manufacturing')}>Advanced CAD/CAM Designing</li>
                <li className="hover:text-charcoal cursor-pointer transition-colors" onClick={() => handleNavClick('manufacturing')}>Precision Fabric Cutting</li>
                <li className="hover:text-charcoal cursor-pointer transition-colors" onClick={() => handleNavClick('manufacturing')}>Modular Sewing Assemblies</li>
                <li className="hover:text-charcoal cursor-pointer transition-colors" onClick={() => handleNavClick('manufacturing')}>Laser & Ozone Washing</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-xs font-bold tracking-widest text-charcoal uppercase">Services & OEM</h4>
              <ul className="text-xs text-gray-500 space-y-2.5">
                <li className="hover:text-charcoal cursor-pointer transition-colors" onClick={() => handleNavClick('contact')}>Bespoke Custom Sampling</li>
                <li className="hover:text-charcoal cursor-pointer transition-colors" onClick={() => handleNavClick('manufacturing')}>ODM White-Label Ready</li>
                <li className="hover:text-charcoal cursor-pointer transition-colors" onClick={() => handleNavClick('sustainability')}>Ethical Sourcing & Cotton</li>
                <li className="hover:text-charcoal cursor-pointer transition-colors" onClick={() => handleNavClick('dashboard')}>Global B2B Logistics</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-xs font-bold tracking-widest text-charcoal uppercase">Compliance</h4>
              <ul className="text-xs text-gray-500 space-y-2.5">
                <li className="hover:text-charcoal cursor-pointer transition-colors" onClick={() => handleNavClick('sustainability')}>BSCI Social Audits</li>
                <li className="hover:text-charcoal cursor-pointer transition-colors" onClick={() => handleNavClick('sustainability')}>GOTS Organic Standards</li>
                <li className="hover:text-charcoal cursor-pointer transition-colors" onClick={() => handleNavClick('sustainability')}>OEKO-TEX Chemical Testing</li>
                <li className="hover:text-charcoal cursor-pointer transition-colors" onClick={() => handleNavClick('sustainability')}>WRAP Factory Certificate</li>
              </ul>
            </div>
            <div className="bg-beige/30 p-6 rounded-lg flex flex-col justify-between">
              <div>
                <span className="text-[8px] font-bold tracking-widest text-gold uppercase block mb-1">Manufacturing Hub</span>
                <h5 className="font-serif text-lg font-medium text-charcoal leading-snug">Pakistan Headquartered. Worldwide Deliveries.</h5>
                <p className="text-[10px] text-gray-500 mt-2">Operating with 1,500 advanced sewers in direct alignment with international AQL 1.5 regulatory standards.</p>
              </div>
              <button
                onClick={() => handleNavClick('contact')}
                className="mt-4 text-left text-[9px] font-bold tracking-widest text-charcoal uppercase hover:text-gold transition-colors"
              >
                Inquire Bulk Order →
              </button>
            </div>
          </div>
        </div>
      )}

      {activeMegaMenu === 'collections' && (
        <div
          className="absolute left-0 right-0 top-[125px] bg-white border-b border-gray-100 shadow-2xl z-40 p-10 animate-slide-down"
          onMouseLeave={() => setActiveMegaMenu(null)}
        >
          <div className="max-w-7xl mx-auto grid grid-cols-4 gap-8">
            <div className="space-y-4">
              <h4 className="text-xs font-bold tracking-widest text-charcoal uppercase">Womenswear</h4>
              <ul className="text-xs text-gray-500 space-y-2.5">
                <li className="hover:text-charcoal cursor-pointer transition-colors" onClick={() => handleNavClick('products')}>Outerwear & Trench Coats</li>
                <li className="hover:text-charcoal cursor-pointer transition-colors" onClick={() => handleNavClick('products')}>Bespoke Silk Blazers</li>
                <li className="hover:text-charcoal cursor-pointer transition-colors" onClick={() => handleNavClick('products')}>Fine-knit Polo Sweaters</li>
                <li className="hover:text-charcoal cursor-pointer transition-colors" onClick={() => handleNavClick('products')}>Technical Loungewear</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-xs font-bold tracking-widest text-charcoal uppercase">Menswear</h4>
              <ul className="text-xs text-gray-500 space-y-2.5">
                <li className="hover:text-charcoal cursor-pointer transition-colors" onClick={() => handleNavClick('products')}>Sartorial Wool Jackets</li>
                <li className="hover:text-charcoal cursor-pointer transition-colors" onClick={() => handleNavClick('products')}>Egyptian Giza Shirts</li>
                <li className="hover:text-charcoal cursor-pointer transition-colors" onClick={() => handleNavClick('products')}>Premium Cotton Hoodies</li>
                <li className="hover:text-charcoal cursor-pointer transition-colors" onClick={() => handleNavClick('products')}>Vintage Selvedge Denim</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-xs font-bold tracking-widest text-charcoal uppercase">B2B Private Label</h4>
              <ul className="text-xs text-gray-500 space-y-2.5">
                <li className="hover:text-charcoal cursor-pointer transition-colors" onClick={() => handleNavClick('products')}>View Catalog</li>
                <li className="hover:text-charcoal cursor-pointer transition-colors" onClick={() => handleNavClick('dashboard')}>Calculate MOQs</li>
                <li className="hover:text-charcoal cursor-pointer transition-colors" onClick={() => handleNavClick('contact')}>Request Sample Box</li>
                <li className="hover:text-charcoal cursor-pointer transition-colors" onClick={() => handleNavClick('contact')}>Apply as Distributor</li>
              </ul>
            </div>
            <div className="relative group overflow-hidden rounded-lg">
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=600"
                alt="Editorial Lookbook"
                className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent p-5 flex flex-col justify-end">
                <span className="text-[8px] font-bold tracking-widest text-white/70 uppercase">High Fashion</span>
                <h5 className="font-serif text-sm font-medium text-white">Autumn Atelier 2026</h5>
                <button
                  onClick={() => handleNavClick('products')}
                  className="text-left text-[8px] font-bold tracking-widest text-gold uppercase mt-1"
                >
                  Explore Lookbook
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="fixed inset-y-0 left-0 w-80 bg-white shadow-2xl z-50 p-6 flex flex-col md:hidden animate-slide-right">
          <div className="flex items-center justify-between border-b border-gray-100 pb-5">
            <div className="flex flex-col">
              <span className="font-display text-lg font-bold tracking-widest text-charcoal">STYLIMIOR</span>
              <span className="text-[6px] font-medium tracking-widest text-gray-400 uppercase">PAKISTAN APPAREL</span>
            </div>
            <button
              id="close-mobile-menu"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-charcoal hover:text-gold transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto py-6 space-y-4">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.view)}
                className={`w-full text-left py-2.5 text-xs font-semibold uppercase tracking-widest border-b border-gray-50 transition-colors ${
                  currentView === item.view ? 'text-gold' : 'text-charcoal hover:text-gold'
                }`}
              >
                {item.label}
              </button>
            ))}
            
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                openAssistant();
              }}
              className="w-full text-center py-3 bg-charcoal text-white hover:bg-gold hover:text-white transition-all text-xs font-bold uppercase tracking-widest rounded mt-8 flex items-center justify-center space-x-2"
            >
              <span>Launch AI Concierge</span>
            </button>
          </div>

          <div className="border-t border-gray-100 pt-5 text-center text-[10px] text-gray-400">
            <p>Stylimior Textile & Apparel © 2026</p>
            <p className="mt-1">Lahore, Pakistan | Exporting Worldwide</p>
          </div>
        </div>
      )}
    </header>
  );
}
