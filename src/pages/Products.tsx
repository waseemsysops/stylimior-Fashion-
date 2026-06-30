import React, { useState, useEffect } from 'react';
import { Product, ViewType } from '../types';
import { Search, SlidersHorizontal, ArrowUpDown, HelpCircle, Loader, ChevronRight, RefreshCw } from 'lucide-react';

interface ProductsProps {
  products: Product[];
  setSelectedProductId: (id: string | null) => void;
  setView: (view: ViewType) => void;
  onAddToWishlist: (product: Product) => void;
  wishlist: Product[];
}

export default function Products({ products, setSelectedProductId, setView, onAddToWishlist, wishlist }: ProductsProps) {
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortOption, setSortOption] = useState<string>('featured');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  // Search state
  const [searchVal, setSearchVal] = useState('');
  const [aiSearchLoading, setAiSearchLoading] = useState(false);
  const [aiSearchExplanation, setAiSearchExplanation] = useState<string | null>(null);

  // Compare products tray state
  const [compareList, setCompareList] = useState<Product[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  // Detect and handle external AI search requests from Header
  useEffect(() => {
    const extQuery = (window as any)._aiSearchQuery;
    if (extQuery) {
      setSearchVal(extQuery);
      executeAiSearch(extQuery);
      delete (window as any)._aiSearchQuery;
    }
  }, []);

  const handleProductClick = (id: string) => {
    setSelectedProductId(id);
    setView('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Categories list based on our product data
  const categories = [
    { id: 'all', label: 'All Catalog' },
    { id: 'luxury-fashion', label: 'Luxury Tailoring' },
    { id: 'women', label: 'Womenswear' },
    { id: 'men', label: 'Menswear' },
    { id: 'denim', label: 'Selvedge Denim' },
    { id: 'sportswear', label: 'Sportswear' },
    { id: 'streetwear', label: 'Streetwear' },
    { id: 'knitwear', label: 'Premium Knitwear' }
  ];

  // standard filtering / sorting
  useEffect(() => {
    if (aiSearchExplanation) return; // If AI search is active, let it control results

    let result = [...products];

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Keyword text filter if active
    if (searchVal.trim() && !aiSearchExplanation) {
      const term = searchVal.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term) ||
        p.fabric.toLowerCase().includes(term)
      );
    }

    // Sorter logic
    if (sortOption === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortOption === 'moq-low') {
      result.sort((a, b) => a.moq - b.moq);
    } else if (sortOption === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    setFilteredProducts(result);
  }, [selectedCategory, sortOption, searchVal, products, aiSearchExplanation]);

  const executeAiSearch = async (queryStr: string) => {
    if (!queryStr.trim()) return;

    setAiSearchLoading(true);
    setAiSearchExplanation(null);

    try {
      const response = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: queryStr })
      });
      const data = await response.json();
      if (data.success) {
        setFilteredProducts(data.products);
        setAiSearchExplanation(data.explanation);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAiSearchLoading(false);
    }
  };

  const handleClearAiSearch = () => {
    setSearchVal('');
    setAiSearchExplanation(null);
    setSelectedCategory('all');
    setFilteredProducts(products);
  };

  // Compare utility
  const toggleCompare = (product: Product) => {
    if (compareList.some(p => p.id === product.id)) {
      setCompareList(compareList.filter(p => p.id !== product.id));
    } else {
      if (compareList.length >= 3) {
        alert('You can compare a maximum of 3 products simultaneously.');
        return;
      }
      setCompareList([...compareList, product]);
    }
  };

  return (
    <div className="space-y-12 pb-20 max-w-7xl mx-auto px-6 pt-10">
      
      {/* Search & Intro Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-gray-100 pb-8">
        <div className="space-y-1">
          <span className="text-[10px] font-bold tracking-widest text-gold uppercase">Digital Catalog</span>
          <h1 className="font-serif text-3xl font-medium text-charcoal">Global Export Product Line</h1>
          <p className="text-xs text-gray-400 font-light max-w-md leading-relaxed">
            Configure custom material standards, view B2B MOQs, and draft wholesale pricing parameters across our luxury Circular Knit and tailored collections.
          </p>
        </div>

        {/* AI-powered Search Widget */}
        <div className="w-full md:w-96 flex flex-col space-y-2">
          <div className="flex items-center bg-gray-50 border border-gray-200 rounded-lg p-1">
            <input
              id="ai-product-search-input"
              type="text"
              placeholder="Ask AI search: 'breathable activewear fabric'..."
              className="flex-1 text-xs px-3 py-2.5 bg-transparent focus:outline-none placeholder-gray-400 text-charcoal"
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') executeAiSearch(searchVal);
              }}
            />
            <button
              id="ai-product-search-btn"
              onClick={() => executeAiSearch(searchVal)}
              disabled={aiSearchLoading || !searchVal.trim()}
              className="bg-charcoal hover:bg-gold disabled:bg-gray-300 text-white font-bold text-[9px] uppercase tracking-widest px-4 py-2.5 rounded transition-all"
            >
              {aiSearchLoading ? <Loader size={12} className="animate-spin" /> : 'Ask AI'}
            </button>
          </div>
          <span className="text-[9px] text-gray-400 font-light flex items-center px-1">
            <HelpCircle size={10} className="mr-1 text-gold" /> Search matches fits, weights, fabrics and manufacturing certifications.
          </span>
        </div>
      </div>

      {/* AI Search Match Banner */}
      {aiSearchExplanation && (
        <div className="bg-beige/40 border border-gold/30 p-6 rounded-xl animate-fade-in flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="inline-block w-2 h-2 rounded-full bg-gold animate-ping" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-gold">Gemini Sourcing Match Analysis</span>
            </div>
            <p className="text-xs font-semibold text-charcoal max-w-3xl leading-relaxed">
              "{aiSearchExplanation}"
            </p>
          </div>
          <button
            id="clear-ai-search"
            onClick={handleClearAiSearch}
            className="shrink-0 bg-charcoal hover:bg-gold text-white text-[9px] font-bold uppercase tracking-widest px-4 py-2.5 rounded transition-colors self-start md:self-center"
          >
            Clear AI Filter
          </button>
        </div>
      )}

      {/* Categories chips & Filters row */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 border-b border-gray-100 pb-5">
        {/* Category horizontal scroller */}
        <div className="flex overflow-x-auto space-x-2.5 pb-2 lg:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setAiSearchExplanation(null); // Reset AI filter
                setSelectedCategory(cat.id);
              }}
              id={`cat-chip-${cat.id}`}
              className={`shrink-0 text-[10px] font-bold uppercase tracking-wider px-4 py-2 rounded-full transition-all cursor-pointer ${
                selectedCategory === cat.id && !aiSearchExplanation
                  ? 'bg-charcoal text-white shadow-md'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Sort & Compare toggler */}
        <div className="flex items-center justify-between lg:justify-end gap-4 text-xs font-semibold">
          <button
            id="open-compare-btn"
            onClick={() => setIsCompareOpen(!isCompareOpen)}
            className={`px-3 py-1.5 rounded border text-[10px] uppercase tracking-wider transition-all flex items-center space-x-1 ${
              compareList.length > 0 ? 'border-gold text-gold bg-beige/10 font-bold' : 'border-gray-200 text-gray-500 hover:border-charcoal'
            }`}
          >
            <RefreshCw size={11} />
            <span>Compare Catalog ({compareList.length})</span>
          </button>

          <div className="flex items-center space-x-2">
            <span className="text-gray-400 text-[10px] uppercase tracking-widest">Sort:</span>
            <select
              id="catalog-sort-select"
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="border border-gray-200 bg-white p-1 rounded text-[10px] uppercase tracking-wider text-gray-600 focus:outline-none"
            >
              <option value="featured">Featured Standards</option>
              <option value="price-low">Target Price: Low-High</option>
              <option value="price-high">Target Price: High-Low</option>
              <option value="moq-low">Lowest MOQ Limit</option>
              <option value="rating">Client Ratings</option>
            </select>
          </div>
        </div>
      </div>

      {/* Compare Side-by-side Table Drawer */}
      {isCompareOpen && compareList.length > 0 && (
        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 animate-fade-in space-y-4">
          <div className="flex items-center justify-between border-b border-gray-200 pb-3">
            <h3 className="font-serif text-lg font-medium text-charcoal">Apparel Tech-Spec Comparison</h3>
            <button
              onClick={() => setIsCompareOpen(false)}
              className="text-xs text-gray-400 hover:text-charcoal uppercase tracking-widest font-bold"
            >
              Close Compare Sheet
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {compareList.map((p) => (
              <div key={p.id} className="bg-white border border-gray-100 p-4 rounded-xl space-y-3 relative shadow-xs">
                <button
                  onClick={() => toggleCompare(p)}
                  className="absolute top-2 right-2 text-gray-400 hover:text-red-500 font-bold text-xs p-1"
                  aria-label="Remove from compare"
                >
                  Remove
                </button>
                <div className="flex items-center space-x-3 border-b border-gray-50 pb-2">
                  <img src={p.images[0]} alt={p.name} className="w-12 h-16 object-cover rounded" />
                  <div>
                    <h4 className="text-xs font-bold text-charcoal line-clamp-1">{p.name}</h4>
                    <span className="text-[8px] font-bold uppercase tracking-wider text-gold">{p.category}</span>
                  </div>
                </div>
                <div className="space-y-1.5 text-[11px] text-gray-600">
                  <p className="font-light"><strong className="font-bold text-charcoal uppercase text-[9px] tracking-wider">Fabrication:</strong> {p.fabric}</p>
                  <p className="font-light"><strong className="font-bold text-charcoal uppercase text-[9px] tracking-wider">Base MOQ:</strong> {p.moq} pcs</p>
                  <p className="font-light"><strong className="font-bold text-charcoal uppercase text-[9px] tracking-wider">Lead Time:</strong> {p.leadTime}</p>
                  <p className="font-light"><strong className="font-bold text-charcoal uppercase text-[9px] tracking-wider">Target Price:</strong> ${p.price.toFixed(2)} USD</p>
                </div>
                <button
                  onClick={() => handleProductClick(p.id)}
                  className="w-full py-2 bg-charcoal text-white hover:bg-gold transition-colors text-[9px] font-bold uppercase tracking-widest rounded"
                >
                  Configure Specs
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Grid display of products */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-2xl border border-gray-100 space-y-4">
          <span className="text-[10px] font-bold tracking-widest text-gold uppercase">0 Results Found</span>
          <h3 className="font-serif text-xl text-charcoal">No Matching Apparel Found</h3>
          <p className="text-xs text-gray-500 font-light max-w-sm mx-auto leading-relaxed">
            We couldn't locate garments matching "{searchVal}". Clear your search parameters or query our AI assistant for custom material blend sourcing options.
          </p>
          <button
            onClick={handleClearAiSearch}
            className="px-6 py-2.5 bg-charcoal text-white text-[9px] font-bold uppercase tracking-widest rounded hover:bg-gold transition-colors"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((p) => {
            const isCompared = compareList.some(comp => comp.id === p.id);
            return (
              <div
                key={p.id}
                className="group relative flex flex-col justify-between bg-white border border-gray-100 rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
              >
                {/* Image panel */}
                <div className="relative aspect-[3/4] overflow-hidden bg-gray-50 cursor-pointer" onClick={() => handleProductClick(p.id)}>
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    className="w-full h-full object-cover transition-transform duration-750 group-hover:scale-105"
                  />
                  
                  {p.isBestSeller && (
                    <span className="absolute top-4 left-4 bg-gold text-white text-[8px] font-bold uppercase tracking-widest px-2.5 py-1">
                      B2B Best Seller
                    </span>
                  )}
                  {p.isNewArrival && (
                    <span className="absolute top-4 left-4 bg-charcoal text-white text-[8px] font-bold uppercase tracking-widest px-2.5 py-1">
                      New Arrival
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <span className="text-[8px] font-bold tracking-widest text-gold uppercase block">
                      {p.category.replace('-', ' ')}
                    </span>
                    <h3
                      onClick={() => handleProductClick(p.id)}
                      className="font-serif text-sm font-medium text-charcoal hover:text-gold cursor-pointer transition-colors line-clamp-1"
                    >
                      {p.name}
                    </h3>
                    <p className="text-[10px] text-gray-400 line-clamp-2 leading-relaxed font-light">
                      {p.description}
                    </p>
                  </div>

                  {/* technical specifications mini row */}
                  <div className="border-t border-gray-100 pt-3 flex items-center justify-between text-[10px] mt-2">
                    <div className="flex flex-col">
                      <span className="text-[7px] font-bold uppercase tracking-widest text-gray-400">Target price</span>
                      <span className="font-semibold text-charcoal">${p.price.toFixed(2)}</span>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-[7px] font-bold uppercase tracking-widest text-gray-400">Min MOQ limit</span>
                      <span className="font-semibold text-charcoal">{p.moq} pcs</span>
                    </div>
                  </div>
                </div>

                {/* Buttons tray */}
                <div className="p-4 pt-0 grid grid-cols-12 gap-2">
                  <button
                    onClick={() => handleProductClick(p.id)}
                    className="col-span-8 py-2 bg-charcoal hover:bg-gold text-white text-[9px] font-bold uppercase tracking-widest rounded transition-colors text-center"
                  >
                    Configure RFQ
                  </button>
                  <button
                    onClick={() => toggleCompare(p)}
                    className={`col-span-4 py-2 border text-[9px] font-bold uppercase tracking-widest rounded text-center transition-all ${
                      isCompared
                        ? 'bg-gold border-gold text-white'
                        : 'border-gray-200 text-gray-500 hover:border-charcoal'
                    }`}
                  >
                    Compare
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
