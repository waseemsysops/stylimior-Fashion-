import React, { useState } from 'react';
import { Product, ViewType } from '../types';
import { Ruler, ShieldAlert, Truck, Package, HelpCircle, ArrowLeft, Heart, Loader, CheckCircle } from 'lucide-react';

interface ProductDetailProps {
  product: Product;
  setView: (view: ViewType) => void;
  onAddToCart: (product: Product, quantity: number, size: string, color: { name: string; hex: string }) => void;
  onAddToWishlist: (product: Product) => void;
  wishlist: Product[];
}

export default function ProductDetail({ product, setView, onAddToCart, onAddToWishlist, wishlist }: ProductDetailProps) {
  const [activeImg, setActiveImg] = useState(product.images[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  
  // RFQ Bulk parameters
  const [rfqQty, setRfqQty] = useState(product.moq);
  const [rfqMessage, setRfqMessage] = useState('');
  const [rfqName, setRfqName] = useState('');
  const [rfqEmail, setRfqEmail] = useState('');
  const [rfqCompany, setRfqCompany] = useState('');
  const [rfqPhone, setRfqPhone] = useState('');

  // Sizer panel state
  const [sizerActive, setSizerActive] = useState(false);

  // RFQ Submission state
  const [isSubmittingRfq, setIsSubmittingRfq] = useState(false);
  const [rfqSuccessData, setRfqSuccessData] = useState<any | null>(null);

  const isWishlisted = wishlist.some(w => w.id === product.id);

  // Bulk calculator values
  const rawUnitPrice = product.price;
  const bulkFactor = rfqQty >= 5000 ? 0.85 : rfqQty >= 2500 ? 0.90 : rfqQty >= 1000 ? 0.95 : 1.0;
  const currentUnitPrice = rawUnitPrice * bulkFactor;
  const totalAmountEst = currentUnitPrice * rfqQty;

  const handleBack = () => {
    setView('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRfqSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rfqQty < product.moq) {
      alert(`Minimum Order Quantity (MOQ) for this apparel style is ${product.moq} pieces.`);
      return;
    }

    setIsSubmittingRfq(true);
    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: rfqName,
          email: rfqEmail,
          company: rfqCompany,
          phone: rfqPhone,
          productName: product.name,
          quantity: rfqQty,
          message: rfqMessage
        })
      });
      const data = await response.json();
      if (data.success) {
        setRfqSuccessData(data.rfq);
        // Clear forms
        setRfqName('');
        setRfqEmail('');
        setRfqCompany('');
        setRfqPhone('');
        setRfqMessage('');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmittingRfq(false);
    }
  };

  const handleSampleAddToCart = () => {
    onAddToCart(product, 1, selectedSize, selectedColor);
    setView('cart');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 pb-24 pt-8 space-y-16">
      
      {/* Back to catalog button */}
      <button
        id="detail-back-to-catalog"
        onClick={handleBack}
        className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-widest text-gray-500 hover:text-charcoal transition-colors cursor-pointer"
      >
        <ArrowLeft size={14} />
        <span>Back to Apparel Line</span>
      </button>

      {/* Primary detail Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left column: Luxury Zoom Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="aspect-[3/4] overflow-hidden bg-gray-50 rounded-xl border border-gray-100 shadow-xs relative">
            <img src={activeImg} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.15]" />
          </div>
          {/* Alternatives row */}
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((img) => (
              <button
                key={img}
                onClick={() => setActiveImg(img)}
                className={`aspect-[3/4] overflow-hidden rounded-md border bg-gray-50 transition-all ${
                  activeImg === img ? 'border-gold p-0.5' : 'border-gray-200 hover:border-charcoal'
                }`}
              >
                <img src={img} alt="Product spec sheet alternative view" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Right column: Interactive configuration sheet */}
        <div className="lg:col-span-6 space-y-8">
          
          {/* Identity & Header */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold tracking-widest text-gold uppercase">
                {product.category.replace('-', ' ')}
              </span>
              <button
                onClick={() => onAddToWishlist(product)}
                className={`flex items-center space-x-1 text-[10px] uppercase tracking-wider font-bold transition-colors ${
                  isWishlisted ? 'text-red-500' : 'text-gray-400 hover:text-charcoal'
                }`}
              >
                <Heart size={14} className={isWishlisted ? 'fill-red-500 text-red-500' : ''} />
                <span>{isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}</span>
              </button>
            </div>
            
            <h1 className="font-serif text-3xl font-medium text-charcoal leading-snug">{product.name}</h1>
            
            <div className="flex items-center space-x-4 border-y border-gray-100 py-3 text-xs">
              <div className="flex flex-col border-r border-gray-100 pr-6">
                <span className="text-[8px] font-bold uppercase tracking-widest text-gray-400">Target sample cost</span>
                <span className="text-sm font-bold text-charcoal">${product.price.toFixed(2)} USD</span>
              </div>
              <div className="flex flex-col border-r border-gray-100 pr-6">
                <span className="text-[8px] font-bold uppercase tracking-widest text-gray-400">Standard style MOQ</span>
                <span className="text-sm font-bold text-charcoal">{product.moq} pcs</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[8px] font-bold uppercase tracking-widest text-gray-400">Est. Lead Time</span>
                <span className="text-sm font-bold text-charcoal">{product.leadTime}</span>
              </div>
            </div>

            <p className="text-xs text-gray-500 leading-relaxed font-light font-sans">{product.description}</p>
          </div>

          {/* Color & Size Customizations */}
          <div className="space-y-4">
            {/* Color Swatches */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block">Select Fabric Dye Shade</label>
              <div className="flex space-x-3.5 items-center">
                {product.colors.map((col) => (
                  <button
                    key={col.name}
                    onClick={() => setSelectedColor(col)}
                    className={`relative p-0.5 rounded-full border transition-all ${
                      selectedColor.name === col.name ? 'border-gold scale-110' : 'border-gray-200 hover:border-charcoal'
                    }`}
                    title={col.name}
                  >
                    <span
                      className="block w-6 h-6 rounded-full"
                      style={{ backgroundColor: col.hex }}
                    />
                  </button>
                ))}
                <span className="text-[10px] text-gray-500 font-medium font-sans">
                  Current Dye: <strong className="text-charcoal uppercase">{selectedColor.name}</strong>
                </span>
              </div>
            </div>

            {/* Sizing blocks */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Size Matrix Range</label>
                <button
                  onClick={() => setSizerActive(!sizerActive)}
                  className="text-[9px] font-bold uppercase tracking-wider text-gold hover:underline flex items-center space-x-1"
                >
                  <Ruler size={11} />
                  <span>Size Chart Details</span>
                </button>
              </div>

              {sizerActive && (
                <div className="bg-beige/40 border border-gold/15 p-4 rounded-lg animate-fade-in text-[10px] space-y-2">
                  <span className="font-bold text-charcoal uppercase block">Couture Sizing Specs (cm)</span>
                  <div className="grid grid-cols-6 gap-2 text-center font-mono">
                    <div className="font-sans font-semibold text-gray-400 uppercase text-[8px]">Size</div>
                    <div>XS</div><div>S</div><div>M</div><div>L</div><div>XL</div>
                    <div className="font-sans font-semibold text-gray-400 uppercase text-[8px]">Chest</div>
                    <div>88</div><div>94</div><div>100</div><div>106</div><div>112</div>
                    <div className="font-sans font-semibold text-gray-400 uppercase text-[8px]">Length</div>
                    <div>68</div><div>70</div><div>72</div><div>74</div><div>76</div>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-2 text-[10px] font-bold text-center">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`px-4 py-2 rounded-md border transition-all cursor-pointer ${
                      selectedSize === sz
                        ? 'bg-charcoal border-charcoal text-white shadow-xs'
                        : 'bg-white border-gray-200 text-gray-600 hover:border-gold'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Technical Specifications Sheets */}
          <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 space-y-4">
            <span className="text-[10px] font-bold tracking-widest text-gold uppercase block border-b border-gray-200 pb-2">Apparel Technical Details</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-light leading-relaxed">
              <p><strong className="font-bold text-charcoal uppercase text-[9px] tracking-wider block">Raw Fabrication:</strong> {product.fabric}</p>
              <p><strong className="font-bold text-charcoal uppercase text-[9px] tracking-wider block">Est. Weight index:</strong> GOTS certified compact spun</p>
              <div className="sm:col-span-2 space-y-1.5">
                <strong className="font-bold text-charcoal uppercase text-[9px] tracking-wider block">Quality Assembly Specifications:</strong>
                <ul className="list-disc pl-4 space-y-1 text-gray-500 font-sans">
                  {product.details.map((det, index) => (
                    <li key={index}>{det}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* B2C Sample purchase option */}
          <div className="border-t border-gray-100 pt-6 space-y-3">
            <span className="text-[9px] font-bold uppercase tracking-widest text-gray-400 block">Retail evaluation</span>
            <div className="flex items-center space-x-4">
              <button
                id="order-single-sample-btn"
                onClick={handleSampleAddToCart}
                className="flex-1 py-4 border-2 border-charcoal hover:bg-charcoal hover:text-white text-charcoal text-xs font-bold uppercase tracking-widest rounded transition-all shadow-sm text-center cursor-pointer"
              >
                Order Evaluation Sample
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* SECTION: Bulk pricing parameters calculator & RFQ Desk */}
      <section className="bg-gray-50 rounded-2xl border border-gray-200/80 p-8 md:p-12" id="rfq-calculator-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* B2B Quote form submission column */}
          <div className="lg:col-span-7 space-y-6 border-r last:border-r-0 border-gray-200 pr-0 lg:pr-8">
            <div className="space-y-1">
              <span className="text-[10px] font-bold tracking-widest text-gold uppercase">B2B RFQ Console</span>
              <h3 className="font-serif text-2xl font-medium text-charcoal">Submit Bulk Sourcing Proposal</h3>
              <p className="text-xs text-gray-500 font-light leading-relaxed">
                Configure your required modifications, branding specifications, private label packaging, and delivery ports. Our Lahore sales engineering desk replies with full, itemized proforma invoices in 12 hours.
              </p>
            </div>

            {rfqSuccessData ? (
              <div className="bg-green-50 border border-green-200 p-6 rounded-xl space-y-4 animate-fade-in text-green-800 text-xs leading-relaxed">
                <div className="flex items-center space-x-2 text-green-900 font-bold uppercase tracking-wider text-[11px]">
                  <CheckCircle size={16} className="text-green-600" />
                  <span>RFQ Registered Successfully</span>
                </div>
                <p>
                  Thank you for submitting your sourcing inquiry. Our factory production managers are calculating material bills for <strong className="font-bold">{product.name}</strong>.
                </p>
                <div className="bg-white p-3 rounded border border-green-100 space-y-1 text-[11px] font-mono">
                  <p><strong>RFQ ID:</strong> {rfqSuccessData.id}</p>
                  <p><strong>Proposed volume:</strong> {rfqSuccessData.quantity} pieces</p>
                  <p><strong>Client Desk:</strong> {rfqSuccessData.company} ({rfqSuccessData.name})</p>
                  <p><strong>Registered status:</strong> PENDING SEWING AUDIT</p>
                </div>
                <p className="text-[10px] text-green-700 font-medium">
                  A verification receipt is dispatched to {rfqSuccessData.email}. You can monitor this RFQ status inside your B2B RFQ Hub.
                </p>
                <button
                  onClick={() => setRfqSuccessData(null)}
                  className="px-4 py-2 bg-green-700 hover:bg-green-800 text-white rounded font-bold uppercase text-[9px] tracking-wider transition-colors"
                >
                  Create New Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleRfqSubmit} className="space-y-4 text-xs font-light">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Contact Name *</label>
                    <input
                      id="rfq-name"
                      type="text"
                      required
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full text-xs border border-gray-200 bg-white p-2.5 rounded focus:outline-none focus:border-gold"
                      value={rfqName}
                      onChange={(e) => setRfqName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Contact Email *</label>
                    <input
                      id="rfq-email"
                      type="email"
                      required
                      placeholder="e.g. s.jenkins@nordicretail.com"
                      className="w-full text-xs border border-gray-200 bg-white p-2.5 rounded focus:outline-none focus:border-gold"
                      value={rfqEmail}
                      onChange={(e) => setRfqEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Company Name *</label>
                    <input
                      id="rfq-company"
                      type="text"
                      required
                      placeholder="e.g. Nordic Retail Group"
                      className="w-full text-xs border border-gray-200 bg-white p-2.5 rounded focus:outline-none focus:border-gold"
                      value={rfqCompany}
                      onChange={(e) => setRfqCompany(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Inquiry Volume (Pcs) *</label>
                    <input
                      id="rfq-quantity"
                      type="number"
                      required
                      min={product.moq}
                      className="w-full text-xs border border-gray-200 bg-white p-2.5 rounded focus:outline-none focus:border-gold"
                      value={rfqQty}
                      onChange={(e) => setRfqQty(Number(e.target.value))}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Customized Specs & Instructions</label>
                  <textarea
                    id="rfq-message"
                    rows={4}
                    placeholder="Describe custom private label sizes, brand neck tags details, required dyes, modified button structures, and final destination shipping ports..."
                    className="w-full text-xs border border-gray-200 bg-white p-2.5 rounded focus:outline-none focus:border-gold font-light"
                    value={rfqMessage}
                    onChange={(e) => setRfqMessage(e.target.value)}
                  />
                </div>

                <button
                  id="rfq-submit-button"
                  type="submit"
                  disabled={isSubmittingRfq || rfqQty < product.moq}
                  className="w-full py-3.5 bg-charcoal hover:bg-gold disabled:bg-gray-300 text-white text-xs font-bold uppercase tracking-widest rounded transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer"
                >
                  {isSubmittingRfq ? (
                    <>
                      <Loader size={12} className="animate-spin" />
                      <span>Transmitting secure specs...</span>
                    </>
                  ) : (
                    <span>Submit Proforma RFQ</span>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* B2B Price & Volume estimator column */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-[10px] font-bold tracking-widest text-gold uppercase">Real-Time Estimations</span>
            <h3 className="font-serif text-xl font-medium text-charcoal leading-snug">Bulk Sourcing Cost Calculator</h3>
            
            <div className="bg-white p-5 rounded-xl border border-gray-100 space-y-4">
              <div className="flex items-center justify-between text-xs border-b border-gray-50 pb-2">
                <span className="text-gray-400 font-light">Custom Volume:</span>
                <span className="font-bold text-charcoal">{rfqQty} pieces</span>
              </div>

              <div className="flex items-center justify-between text-xs border-b border-gray-50 pb-2">
                <span className="text-gray-400 font-light">Base Sourcing Cost:</span>
                <span className="text-gray-500">${product.price.toFixed(2)} USD</span>
              </div>

              <div className="flex items-center justify-between text-xs border-b border-gray-50 pb-2">
                <span className="text-gray-400 font-light">Volume discount factor:</span>
                <span className="text-gold font-bold">{((1 - bulkFactor) * 100).toFixed(0)}% Slashed</span>
              </div>

              <div className="flex items-center justify-between text-xs border-b border-gray-50 pb-2">
                <span className="text-gray-400 font-light">Unit Cost Est:</span>
                <span className="font-bold text-charcoal">${currentUnitPrice.toFixed(2)} USD</span>
              </div>

              <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-200">
                <span className="font-bold text-charcoal uppercase text-[10px] tracking-wider">Total Est Sourcing:</span>
                <span className="font-display font-bold text-lg text-charcoal">${totalAmountEst.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD</span>
              </div>
            </div>

            {/* Sourcing logistics guidelines */}
            <div className="bg-beige/40 p-5 rounded-xl border border-gold/10 space-y-3.5 text-xs text-charcoal">
              <div className="flex items-start space-x-2">
                <Truck size={14} className="text-gold mt-0.5 shrink-0" />
                <p className="font-light leading-relaxed"><strong className="font-bold block uppercase text-[8px] tracking-wider text-gold">Karachi Port FOB Shipping</strong> Dispatch standard sea-freight containers reaching European / US ports in 25 to 35 days.</p>
              </div>
              <div className="flex items-start space-x-2">
                <Package size={14} className="text-gold mt-0.5 shrink-0" />
                <p className="font-light leading-relaxed"><strong className="font-bold block uppercase text-[8px] tracking-wider text-gold">Standard Box Packing</strong> Stored inside moisture-locked polymer sheets and nested inside heavy-ply global cardboard crates.</p>
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
