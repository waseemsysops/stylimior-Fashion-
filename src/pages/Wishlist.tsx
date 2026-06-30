import React from 'react';
import { Product, ViewType } from '../types';
import { Heart, Trash2, ArrowRight } from 'lucide-react';

interface WishlistProps {
  wishlist: Product[];
  setView: (view: ViewType) => void;
  setSelectedProductId: (id: string | null) => void;
  onRemoveFromWishlist: (product: Product) => void;
}

export default function Wishlist({ wishlist, setView, setSelectedProductId, onRemoveFromWishlist }: WishlistProps) {
  const handleProductClick = (id: string) => {
    setSelectedProductId(id);
    setView('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToCatalog = () => {
    setView('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 pb-24 pt-10 space-y-16">
      {/* Header */}
      <div className="border-b border-gray-100 pb-8">
        <span className="text-[10px] font-bold tracking-widest text-gold uppercase">Saved Styles</span>
        <h1 className="font-serif text-3xl font-medium text-charcoal">Design Assessment Wishlist</h1>
        <p className="text-xs text-gray-400 font-light max-w-sm mt-1 leading-relaxed">
          Monitor your favorited high-finish garment styles, evaluate fabrication guidelines, or compile comparative B2B RFQs.
        </p>
      </div>

      {wishlist.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-2xl border border-gray-100 space-y-4">
          <Heart size={32} className="text-gray-300 mx-auto" />
          <span className="text-[10px] font-bold tracking-widest text-gold uppercase block">Assessment Wishlist is Empty</span>
          <h3 className="font-serif text-lg text-charcoal">No Saved Apparel Registered</h3>
          <p className="text-xs text-gray-500 font-light max-w-xs mx-auto leading-relaxed">
            As you browse Stylimior's luxury private label catalogs, favorite styles to quickly review technical specifications and request bulk proformas later.
          </p>
          <button
            onClick={handleBackToCatalog}
            className="px-6 py-2.5 bg-charcoal hover:bg-gold text-white text-[9px] font-bold uppercase tracking-widest rounded transition-colors"
          >
            Explore Catalog
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {wishlist.map((p) => (
            <div
              key={p.id}
              className="group relative flex flex-col justify-between bg-white border border-gray-100 rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              {/* Image panel */}
              <div className="relative aspect-[3/4] overflow-hidden bg-gray-50 cursor-pointer" onClick={() => handleProductClick(p.id)}>
                <img
                  src={p.images[0]}
                  alt={p.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemoveFromWishlist(p);
                  }}
                  className="absolute top-4 right-4 bg-white hover:bg-red-50 text-gray-400 hover:text-red-500 p-2 rounded-full transition-colors shadow-sm"
                  title="Remove from Assessment"
                >
                  <Trash2 size={13} />
                </button>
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

                {/* specifications */}
                <div className="border-t border-gray-100 pt-3 flex items-center justify-between text-[10px] mt-2">
                  <div className="flex flex-col">
                    <span className="text-[7px] font-bold uppercase tracking-widest text-gray-400">Target price</span>
                    <span className="font-semibold text-charcoal">${p.price.toFixed(2)}</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-[7px] font-bold uppercase tracking-widest text-gray-400">Min MOQ Limit</span>
                    <span className="font-semibold text-charcoal">{p.moq} pcs</span>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="p-4 pt-0">
                <button
                  onClick={() => handleProductClick(p.id)}
                  className="w-full py-2.5 bg-charcoal hover:bg-gold text-white text-[9px] font-bold uppercase tracking-widest rounded transition-colors text-center"
                >
                  Configure Bulk RFQ
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
