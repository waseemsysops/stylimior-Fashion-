import React, { useState, useEffect } from 'react';
import { ViewType, QuoteRequest } from '../types';
import { FileText, Calculator, Truck, FileCheck, Loader, RefreshCw, Layers, CheckSquare, Download } from 'lucide-react';

interface B2bDashboardProps {
  setView: (view: ViewType) => void;
}

export default function B2bDashboard({ setView }: B2bDashboardProps) {
  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // MOQ Calculator states
  const [calcStyle, setCalcStyle] = useState('circular-knits');
  const [calcQty, setCalcQty] = useState(1200);

  // Selected Quote Detail modal mock
  const [selectedQuote, setSelectedQuote] = useState<QuoteRequest | null>(null);

  const fetchQuotes = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/quotes');
      const data = await response.json();
      if (data.success) {
        setQuotes(data.quotes);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchQuotes();
  }, []);

  // MOQ Thresholds
  const moqThresholds: { [key: string]: number } = {
    'circular-knits': 1000,
    'luxury-tailoring': 300,
    'selvedge-denim': 500,
    'sportswear': 1000
  };

  const currentThreshold = moqThresholds[calcStyle];
  const isMoqSatisfied = calcQty >= currentThreshold;

  const handleDownloadInvoice = (q: QuoteRequest) => {
    alert(`Simulated PDF Download: Proforma Invoice for RFQ id ${q.id} compiled successfully.\nFile size: 142 KB\nSaved to local downloads.`);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 pb-24 pt-10 space-y-16">
      
      {/* Intro Header */}
      <div className="border-b border-gray-100 pb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <span className="text-[10px] font-bold tracking-widest text-gold uppercase">B2B Portal</span>
          <h1 className="font-serif text-3xl font-medium text-charcoal">RFQ Sourcing Management</h1>
          <p className="text-xs text-gray-400 font-light max-w-md leading-relaxed">
            Monitor registered proforma RFQs, assess fiber pricing margins, download simulated export documents, and calculate style MOQ compliance.
          </p>
        </div>

        <button
          onClick={fetchQuotes}
          id="refresh-dashboard-btn"
          className="px-4 py-2 bg-charcoal hover:bg-gold text-white text-[10px] font-bold uppercase tracking-widest rounded flex items-center space-x-2 transition-all cursor-pointer"
        >
          <RefreshCw size={12} className={isLoading ? 'animate-spin' : ''} />
          <span>Sync Database</span>
        </button>
      </div>

      {/* Grid: RFQs Table & MOQ Calculator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left: RFQ list history */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center space-x-2">
            <FileText size={18} className="text-gold" />
            <h3 className="font-serif text-lg font-medium text-charcoal">Bulk RFQ Ledger</h3>
          </div>

          {isLoading ? (
            <div className="p-12 text-center bg-gray-50 rounded-xl border border-gray-100 flex flex-col items-center space-y-3">
              <Loader size={20} className="animate-spin text-gold" />
              <span className="text-xs text-gray-500">Querying proforma database...</span>
            </div>
          ) : quotes.length === 0 ? (
            <div className="p-12 text-center bg-gray-50 rounded-xl border border-gray-100 space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-gold block">No Active Inquiries</span>
              <h4 className="font-serif text-sm text-charcoal">No registered RFQs discovered.</h4>
              <p className="text-xs text-gray-400 font-light max-w-sm mx-auto leading-relaxed">
                Configure specs and submit bulk RFQ proposals inside our custom apparel sheets to test our CRM-ready proforma generator.
              </p>
              <button
                onClick={() => setView('products')}
                className="px-5 py-2.5 bg-charcoal text-white text-[9px] font-bold uppercase tracking-widest rounded hover:bg-gold transition-colors"
              >
                Browse Apparel Catalog
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {quotes.map((q) => (
                <div
                  key={q.id}
                  className="bg-white border border-gray-100 rounded-xl p-5 hover:border-gold/30 hover:shadow-lg transition-all duration-300 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                >
                  <div className="md:col-span-8 space-y-1.5">
                    <div className="flex items-center space-x-2.5">
                      <span className="text-[9px] font-mono font-bold text-gray-400 uppercase tracking-widest">{q.id}</span>
                      <span className={`text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                        q.status === 'reviewed' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-yellow-50 text-yellow-700 border border-yellow-100'
                      }`}>
                        {q.status === 'reviewed' ? 'Reviewed & Synced' : 'Awaiting Audit'}
                      </span>
                    </div>

                    <h4 className="font-serif text-sm font-medium text-charcoal">{q.productName}</h4>
                    <p className="text-[10px] text-gray-500 leading-relaxed font-light">
                      Requested by <strong className="font-semibold text-charcoal">{q.name}</strong> • {q.company} • <span className="font-mono text-[9px]">{q.quantity} pcs</span>
                    </p>
                  </div>

                  <div className="md:col-span-4 flex flex-col md:items-end justify-between gap-3 border-t md:border-t-0 border-gray-100 pt-3 md:pt-0">
                    <span className="text-[9px] text-gray-400 font-mono">{q.createdAt.split('T')[0]}</span>
                    <div className="flex space-x-2 w-full md:w-auto">
                      <button
                        onClick={() => setSelectedQuote(q)}
                        className="flex-1 md:flex-none px-3 py-1.5 bg-gray-50 hover:bg-charcoal hover:text-white transition-colors text-[9px] font-bold uppercase tracking-widest rounded border border-gray-200 text-gray-600"
                      >
                        Details
                      </button>
                      <button
                        onClick={() => handleDownloadInvoice(q)}
                        className="px-2 py-1.5 bg-beige/30 text-gold hover:bg-gold hover:text-white rounded border border-gold/20 transition-all"
                        title="Download proforma invoice"
                      >
                        <Download size={11} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: MOQ Sourcing Calculator */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center space-x-2">
            <Calculator size={18} className="text-gold" />
            <h3 className="font-serif text-lg font-medium text-charcoal">Style MOQ Validator</h3>
          </div>

          <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 space-y-5">
            <p className="text-[11px] text-gray-500 font-light leading-relaxed">
              Before issuing formal RFQs, calculate fabric compliance and ensure your target volumes satisfy active Pakistani yarn-spinning parameters.
            </p>

            <div className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Apparel Style Category</label>
                <select
                  id="calc-style-select"
                  className="w-full text-xs border border-gray-200 bg-white p-2.5 rounded focus:outline-none focus:border-gold"
                  value={calcStyle}
                  onChange={(e) => setCalcStyle(e.target.value)}
                >
                  <option value="circular-knits">Circular Knits (T-shirts, hoodies, loopback fleece)</option>
                  <option value="luxury-tailoring">Luxury Tailoring (Blazers, trench coats, heavy wool)</option>
                  <option value="selvedge-denim">Selvedge Denim (Japanese ring-spun warp slub)</option>
                  <option value="sportswear">Eco Sportswear (Recycled nylon mesh, seamless)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Target order quantity (pieces)</label>
                <input
                  id="calc-quantity-input"
                  type="number"
                  className="w-full text-xs border border-gray-200 bg-white p-2.5 rounded focus:outline-none focus:border-gold"
                  value={calcQty}
                  onChange={(e) => setCalcQty(Number(e.target.value))}
                />
              </div>

              {/* Validation panel */}
              <div className={`p-4 rounded-lg border flex items-start space-x-3 text-[11px] leading-relaxed font-sans ${
                isMoqSatisfied
                  ? 'bg-green-50 border-green-200 text-green-800'
                  : 'bg-yellow-50 border-yellow-200 text-yellow-800'
              }`}>
                <div className="shrink-0 mt-0.5">
                  {isMoqSatisfied ? <FileCheck size={14} className="text-green-600" /> : <Calculator size={14} className="text-yellow-600" />}
                </div>
                <div>
                  <h4 className="font-bold uppercase text-[9px] tracking-wider mb-1">
                    {isMoqSatisfied ? 'Volume Validated' : 'Below MOQ Parameters'}
                  </h4>
                  <p className="font-light">
                    {isMoqSatisfied
                      ? `Your order of ${calcQty} pcs meets the standard category limit of ${currentThreshold} pcs. Our modular sewing lines can align production seamlessly.`
                      : `We require a minimum threshold of ${currentThreshold} pcs for this category to balance spinning machinery setups and avoid material waste. Contact sales to discuss sample pools.`}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quote Detail Modal Overlay */}
      {selectedQuote && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-charcoal/40 backdrop-blur-xs" onClick={() => setSelectedQuote(null)} />
          
          <div className="bg-white rounded-2xl max-w-md w-full border border-gray-100 shadow-2xl relative p-6 space-y-6 z-10 animate-fade-in">
            <div className="flex justify-between items-center border-b border-gray-100 pb-3">
              <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest">{selectedQuote.id} Details</span>
              <button
                onClick={() => setSelectedQuote(null)}
                className="text-xs text-gray-400 hover:text-charcoal uppercase tracking-widest font-bold"
              >
                Close
              </button>
            </div>

            <div className="space-y-4 text-xs font-light leading-relaxed">
              <div className="space-y-0.5">
                <span className="text-[8px] font-bold uppercase tracking-widest text-gold block">Garment Style</span>
                <h4 className="font-serif text-sm font-semibold text-charcoal">{selectedQuote.productName}</h4>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-0.5">
                  <span className="text-[8px] font-bold uppercase tracking-widest text-gray-400 block">Proposed Volume</span>
                  <p className="font-semibold text-charcoal">{selectedQuote.quantity} pieces</p>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[8px] font-bold uppercase tracking-widest text-gray-400 block">Submission Date</span>
                  <p className="font-semibold text-charcoal">{selectedQuote.createdAt.split('T')[0]}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-0.5">
                  <span className="text-[8px] font-bold uppercase tracking-widest text-gray-400 block">Contact Sourcing Client</span>
                  <p className="font-semibold text-charcoal">{selectedQuote.name}</p>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[8px] font-bold uppercase tracking-widest text-gray-400 block">Corporate Body</span>
                  <p className="font-semibold text-charcoal">{selectedQuote.company}</p>
                </div>
              </div>

              {selectedQuote.message && (
                <div className="space-y-1 bg-gray-50 p-3.5 rounded border border-gray-150">
                  <span className="text-[8px] font-bold uppercase tracking-widest text-gold block mb-1">Tailoring Specs & Modifications</span>
                  <p className="text-[11px] text-gray-600 italic">"{selectedQuote.message}"</p>
                </div>
              )}

              <div className="border-t border-gray-100 pt-4 flex space-x-2">
                <button
                  onClick={() => handleDownloadInvoice(selectedQuote)}
                  className="flex-1 py-2 bg-charcoal hover:bg-gold text-white font-bold uppercase text-[9px] tracking-widest rounded transition-colors text-center"
                >
                  Download Proforma PDF
                </button>
                <button
                  onClick={() => setSelectedQuote(null)}
                  className="px-4 py-2 bg-gray-50 border border-gray-200 rounded text-gray-600 font-bold uppercase text-[9px] tracking-widest hover:border-charcoal transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
