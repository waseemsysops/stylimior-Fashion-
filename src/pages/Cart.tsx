import React, { useState } from 'react';
import { Product, ViewType, CartItem } from '../types';
import { Trash2, ShieldCheck, CreditCard, ChevronRight, ShoppingBag, ArrowRight } from 'lucide-react';

interface CartProps {
  cart: CartItem[];
  setView: (view: ViewType) => void;
  onRemoveFromCart: (id: string, size: string, colorName: string) => void;
  onUpdateCartQty: (id: string, size: string, colorName: string, qty: number) => void;
  onClearCart: () => void;
}

export default function Cart({ cart, setView, onRemoveFromCart, onUpdateCartQty, onClearCart }: CartProps) {
  const [checkedOut, setCheckedOut] = useState(false);
  const [shippingName, setShippingName] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [shippingCity, setShippingCity] = useState('');
  const [shippingCountry, setShippingCountry] = useState('');

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shippingCost = cart.length > 0 ? 45.00 : 0.00; // Flat-rate express sample shipping
  const estimatedTax = subtotal * 0.05;
  const totalCost = subtotal + shippingCost + estimatedTax;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckedOut(true);
  };

  const handleBackToCatalog = () => {
    setView('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (checkedOut) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center space-y-6">
        <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-inner border border-green-200">
          <ShieldCheck size={32} />
        </div>
        <span className="text-[10px] font-bold tracking-widest text-gold uppercase block">Evaluation Sample Confirmed</span>
        <h2 className="font-serif text-3xl font-medium text-charcoal">We are prepping your package!</h2>
        <p className="text-xs text-gray-500 font-light leading-relaxed max-w-md mx-auto">
          Your sample dispatch of <strong className="font-bold">{cart.length} style samples</strong> has been registered. Our Lahore sampling floor is verifying dimensions and packaging GOTS certified materials.
        </p>
        <div className="bg-gray-50 border border-gray-150 p-4 rounded-xl text-left text-xs font-mono space-y-1">
          <p><strong>Tracking:</strong> PK-SMP-2026-9874</p>
          <p><strong>Carrier:</strong> DHL Express Worldwide</p>
          <p><strong>Est Delivery:</strong> 4 to 6 business days</p>
          <p><strong>DDU Status:</strong> Duty Unpaid</p>
        </div>
        <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
          <button
            onClick={() => {
              onClearCart();
              setCheckedOut(false);
              setView('products');
            }}
            className="px-6 py-3 bg-charcoal text-white hover:bg-gold text-[10px] font-bold uppercase tracking-widest rounded transition-colors"
          >
            Continue Evaluating Catalog
          </button>
          <button
            onClick={() => {
              onClearCart();
              setCheckedOut(false);
              setView('dashboard');
            }}
            className="px-6 py-3 border border-gray-200 text-gray-600 hover:border-charcoal text-[10px] font-bold uppercase tracking-widest rounded transition-colors"
          >
            Manage B2B Inquiries
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 pb-24 pt-10 space-y-16">
      
      {/* Intro Header */}
      <div className="border-b border-gray-100 pb-8">
        <span className="text-[10px] font-bold tracking-widest text-gold uppercase">Your Desk</span>
        <h1 className="font-serif text-3xl font-medium text-charcoal">Evaluation Sample Cart</h1>
        <p className="text-xs text-gray-400 font-light max-w-sm leading-relaxed mt-1">
          Review single-unit garments requested for design testing and stitching quality inspection before bulk RFQ locking.
        </p>
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-2xl border border-gray-100 space-y-4">
          <ShoppingBag size={32} className="text-gray-300 mx-auto" />
          <span className="text-[10px] font-bold tracking-widest text-gold uppercase block">Sample Cart is Empty</span>
          <h3 className="font-serif text-lg text-charcoal">No Evaluation Samples Active</h3>
          <p className="text-xs text-gray-500 font-light max-w-xs mx-auto leading-relaxed">
            Browse our global garment exports, select sizes/shades, and add single-unit evaluation samples to assess raw seam margins and stitch density.
          </p>
          <button
            onClick={handleBackToCatalog}
            className="px-6 py-2.5 bg-charcoal hover:bg-gold text-white text-[9px] font-bold uppercase tracking-widest rounded transition-colors"
          >
            Explore Catalog
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Cart items */}
          <div className="lg:col-span-7 space-y-4">
            {cart.map((item) => (
              <div
                key={`${item.product.id}-${item.selectedSize}-${item.selectedColor.name}`}
                className="bg-white border border-gray-100 p-5 rounded-xl hover:shadow-md transition-shadow grid grid-cols-1 sm:grid-cols-12 gap-4 items-center"
              >
                {/* Img */}
                <div className="sm:col-span-3 aspect-[3/4] rounded-lg overflow-hidden bg-gray-50">
                  <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                </div>

                {/* Details */}
                <div className="sm:col-span-6 space-y-1.5">
                  <span className="text-[8px] font-bold uppercase tracking-widest text-gold">
                    {item.product.category.replace('-', ' ')}
                  </span>
                  <h4 className="font-serif text-sm font-semibold text-charcoal">{item.product.name}</h4>
                  
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-gray-500 font-light">
                    <span>Size: <strong className="font-bold text-charcoal">{item.selectedSize}</strong></span>
                    <span className="flex items-center">
                      Color: <span className="inline-block w-2.5 h-2.5 rounded-full border border-gray-300 mr-1.5" style={{ backgroundColor: item.selectedColor.hex }} />
                      <strong className="font-bold text-charcoal uppercase">{item.selectedColor.name}</strong>
                    </span>
                  </div>
                </div>

                {/* Interactions (Quantity selector & Delete) */}
                <div className="sm:col-span-3 flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-4">
                  <span className="text-xs font-bold text-charcoal font-sans">
                    ${(item.product.price * item.quantity).toFixed(2)} USD
                  </span>

                  <div className="flex items-center space-x-2">
                    <div className="flex items-center border border-gray-200 rounded p-0.5 bg-gray-50">
                      <button
                        onClick={() => onUpdateCartQty(item.product.id, item.selectedSize, item.selectedColor.name, Math.max(1, item.quantity - 1))}
                        className="px-2 py-0.5 text-xs text-gray-500 font-bold hover:text-charcoal"
                      >
                        -
                      </button>
                      <span className="px-2 text-[10px] font-bold text-charcoal">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateCartQty(item.product.id, item.selectedSize, item.selectedColor.name, item.quantity + 1)}
                        className="px-2 py-0.5 text-xs text-gray-500 font-bold hover:text-charcoal"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveFromCart(item.product.id, item.selectedSize, item.selectedColor.name)}
                      className="p-1.5 text-gray-400 hover:text-red-500 border border-gray-100 rounded hover:border-red-200 transition-colors"
                      title="Remove sample"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Checkout forms & Invoice parameters summary */}
          <div className="lg:col-span-5 bg-gray-50 rounded-xl p-6 border border-gray-100 space-y-6">
            <h3 className="font-serif text-lg font-medium text-charcoal">Sample Dispatch Registration</h3>
            
            <form onSubmit={handleCheckout} className="space-y-4 text-xs font-light">
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Consignee Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Richard Mille"
                  className="w-full text-xs border border-gray-200 bg-white p-2.5 rounded focus:outline-none focus:border-gold"
                  value={shippingName}
                  onChange={(e) => setShippingName(e.target.value)}
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Consignee Address *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 54 Couture Avenue"
                  className="w-full text-xs border border-gray-200 bg-white p-2.5 rounded focus:outline-none focus:border-gold"
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500">City *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Copenhagen"
                    className="w-full text-xs border border-gray-200 bg-white p-2.5 rounded focus:outline-none focus:border-gold"
                    value={shippingCity}
                    onChange={(e) => setShippingCity(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Country *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Denmark"
                    className="w-full text-xs border border-gray-200 bg-white p-2.5 rounded focus:outline-none focus:border-gold"
                    value={shippingCountry}
                    onChange={(e) => setShippingCountry(e.target.value)}
                  />
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4 space-y-2">
                <div className="flex items-center justify-between text-[11px] text-gray-500">
                  <span>Samples subtotal:</span>
                  <span className="font-semibold text-charcoal">${subtotal.toFixed(2)} USD</span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-gray-500">
                  <span>Express air freight (DHL):</span>
                  <span className="font-semibold text-charcoal">${shippingCost.toFixed(2)} USD</span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-gray-500">
                  <span>Estimated export VAT (5%):</span>
                  <span className="font-semibold text-charcoal">${estimatedTax.toFixed(2)} USD</span>
                </div>
                <div className="flex items-center justify-between text-xs pt-2 border-t border-gray-200 text-charcoal font-bold">
                  <span className="uppercase text-[9px] tracking-widest">Total Evaluation Cost:</span>
                  <span className="font-display">${totalCost.toFixed(2)} USD</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-charcoal hover:bg-gold text-white font-bold text-[10px] uppercase tracking-widest rounded transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer"
              >
                <CreditCard size={12} />
                <span>Transmit Sample Order</span>
              </button>
            </form>
          </div>

        </div>
      )}

    </div>
  );
}
