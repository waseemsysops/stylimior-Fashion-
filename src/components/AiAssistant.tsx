import React, { useState, useRef, useEffect } from 'react';
import { Send, X, Bot, Sparkles, Ruler, MessageSquare, ChevronRight, HelpCircle, Loader } from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS } from '../data';

interface AiAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onNavigateToProduct: (productId: string) => void;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function AiAssistant({ isOpen, onClose, products, onNavigateToProduct }: AiAssistantProps) {
  const [activeTab, setActiveTab] = useState<'chat' | 'size'>('chat');
  
  // Chat state
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Welcome to Stylimior's Atelier Concierge. I am your specialized AI assistant. Ask me about our raw fabric blends (like organic Egyptian cotton or Merino wool), custom sizing profiles, Lahore production capacity, or B2B export policies."
    }
  ]);
  const [isChatLoading, setIsChatLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Size recommender state
  const [selectedProduct, setSelectedProduct] = useState<string>(PRODUCTS[0].id);
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [fitPreference, setFitPreference] = useState('standard');
  const [sizeResult, setSizeResult] = useState<{ size: string; rationale: string } | null>(null);
  const [isSizeLoading, setIsSizeLoading] = useState(false);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || chatInput;
    if (!textToSend.trim()) return;

    const updatedMessages = [...messages, { role: 'user' as const, content: textToSend }];
    setMessages(updatedMessages);
    setChatInput('');
    setIsChatLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: updatedMessages })
      });
      const data = await response.json();
      if (data.success) {
        setMessages([...updatedMessages, data.message]);
      } else {
        setMessages([...updatedMessages, { role: 'assistant', content: 'Our design servers are updating. Please try again shortly or contact support.' }]);
      }
    } catch (err) {
      console.error(err);
      setMessages([...updatedMessages, { role: 'assistant', content: 'Apologies, a connections timeout occurred. Our digital logistics are fully operating.' }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const handleGetSizeRecommendation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!height || !weight) return;

    setIsSizeLoading(true);
    try {
      const response = await fetch('/api/size-recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          height,
          weight,
          preferredFit: fitPreference,
          productId: selectedProduct
        })
      });
      const data = await response.json();
      if (data.success) {
        setSizeResult({
          size: data.recommendedSize,
          rationale: data.rationale
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSizeLoading(false);
    }
  };

  const quickQuestions = [
    { label: '📦 Production MOQs', text: 'What is your Minimum Order Quantity (MOQ) for circular knits and formal suits?' },
    { label: '🌿 Certification proof', text: 'Which organic certifications and social compliance standards do your mills hold?' },
    { label: '⏳ Lead times & Shipping', text: 'What are your average bulk clothing manufacturing and shipping timelines?' },
    { label: '📍 Lahore Plant location', text: 'Where is your Pakistan manufacturing head office located and can we visit?' }
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end" id="ai-assistant-modal-panel">
      {/* Background Dim */}
      <div className="absolute inset-0 bg-charcoal/20 backdrop-blur-xs transition-opacity" onClick={onClose} />

      {/* Drawer */}
      <div className="relative w-full max-w-md bg-white shadow-2xl h-full flex flex-col z-10 border-l border-gray-100">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between bg-charcoal text-white">
          <div className="flex items-center space-x-3">
            <div className="bg-gold p-1.5 rounded-full text-white">
              <Bot size={18} />
            </div>
            <div>
              <h3 className="text-sm font-semibold tracking-wider uppercase font-display">Atelier Concierge</h3>
              <p className="text-[10px] text-gray-400 font-light tracking-wide flex items-center">
                <Sparkles size={10} className="mr-1 text-gold" /> Powered by Gemini AI
              </p>
            </div>
          </div>
          <button
            id="close-ai-assistant"
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors p-1"
          >
            <X size={18} />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="grid grid-cols-2 border-b border-gray-100 bg-gray-50 text-xs font-semibold uppercase tracking-widest text-gray-500">
          <button
            onClick={() => setActiveTab('chat')}
            className={`py-3 flex items-center justify-center space-x-2 border-r border-gray-100 transition-colors ${
              activeTab === 'chat' ? 'bg-white text-charcoal border-b-2 border-b-gold' : 'hover:text-charcoal'
            }`}
          >
            <MessageSquare size={13} />
            <span>AI Concierge Chat</span>
          </button>
          <button
            onClick={() => setActiveTab('size')}
            className={`py-3 flex items-center justify-center space-x-2 transition-colors ${
              activeTab === 'size' ? 'bg-white text-charcoal border-b-2 border-b-gold' : 'hover:text-charcoal'
            }`}
          >
            <Ruler size={13} />
            <span>AI Sizer</span>
          </button>
        </div>

        {/* Tab Body */}
        <div className="flex-1 overflow-hidden flex flex-col">
          {activeTab === 'chat' ? (
            <div className="flex-1 flex flex-col justify-between overflow-hidden">
              
              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
                  >
                    <div
                      className={`max-w-[85%] rounded-lg p-3.5 text-xs leading-relaxed font-light ${
                        msg.role === 'user'
                          ? 'bg-beige text-charcoal rounded-br-none font-medium'
                          : 'bg-gray-50 text-charcoal rounded-bl-none border border-gray-100'
                      }`}
                    >
                      {msg.role === 'assistant' && (
                        <div className="font-semibold uppercase tracking-wider text-[9px] text-gold mb-1 flex items-center">
                          <Bot size={11} className="mr-1" /> Stylimior Representative
                        </div>
                      )}
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                    </div>
                  </div>
                ))}
                {isChatLoading && (
                  <div className="flex justify-start">
                    <div className="bg-gray-50 border border-gray-100 rounded-lg p-4 text-xs flex items-center space-x-2 text-gray-400">
                      <Loader size={12} className="animate-spin text-gold" />
                      <span>Formulating elegant textile answer...</span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick Questions & Input Area */}
              <div className="p-4 border-t border-gray-100 bg-gray-50/50">
                {/* Suggestions chips */}
                <div className="flex overflow-x-auto space-x-2 pb-3 mb-2 scrollbar-none">
                  {quickQuestions.map((q) => (
                    <button
                      key={q.label}
                      onClick={() => handleSendMessage(q.text)}
                      className="shrink-0 bg-white border border-gray-200 text-[10px] text-gray-600 px-3 py-1.5 rounded-full hover:border-gold hover:text-gold transition-all duration-300 shadow-xs cursor-pointer"
                    >
                      {q.label}
                    </button>
                  ))}
                </div>

                {/* Main input */}
                <div className="flex items-center bg-white border border-gray-200 rounded-lg p-1">
                  <input
                    id="chat-input-box"
                    type="text"
                    placeholder="Inquire about MOQs, custom sampling..."
                    className="flex-1 text-xs px-3 py-2.5 bg-transparent focus:outline-none"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleSendMessage();
                    }}
                  />
                  <button
                    id="send-chat-btn"
                    onClick={() => handleSendMessage()}
                    disabled={isChatLoading || !chatInput.trim()}
                    className="bg-charcoal hover:bg-gold disabled:bg-gray-300 text-white p-2 rounded transition-colors"
                  >
                    <Send size={14} />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="text-center max-w-sm mx-auto">
                <span className="text-[10px] font-bold tracking-widest text-gold uppercase">Smart Sizing</span>
                <h4 className="font-serif text-lg text-charcoal mt-1">AI Smart Size Recommender</h4>
                <p className="text-[11px] text-gray-500 mt-1 font-light">
                  Input your exact body profiles. Our AI computes fabric shrinkage, elasticity, and fit models to suggest the perfect sizing.
                </p>
              </div>

              <form onSubmit={handleGetSizeRecommendation} className="space-y-4 bg-gray-50 p-5 rounded-lg border border-gray-100">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Select Garment</label>
                  <select
                    id="recommend-garment-select"
                    className="w-full text-xs border border-gray-200 bg-white p-2.5 rounded focus:outline-none focus:border-gold"
                    value={selectedProduct}
                    onChange={(e) => setSelectedProduct(e.target.value)}
                  >
                    {products.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.fabric})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Height (cm)</label>
                    <input
                      id="recommend-height-input"
                      type="number"
                      required
                      placeholder="e.g. 178"
                      className="w-full text-xs border border-gray-200 bg-white p-2.5 rounded focus:outline-none focus:border-gold"
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Weight (kg)</label>
                    <input
                      id="recommend-weight-input"
                      type="number"
                      required
                      placeholder="e.g. 74"
                      className="w-full text-xs border border-gray-200 bg-white p-2.5 rounded focus:outline-none focus:border-gold"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Preferred Fit Profile</label>
                  <div className="grid grid-cols-4 gap-2 text-[10px] font-semibold text-center">
                    {['tight', 'standard', 'relaxed', 'oversized'].map((fit) => (
                      <button
                        key={fit}
                        type="button"
                        onClick={() => setFitPreference(fit)}
                        className={`py-2 rounded border transition-all capitalize ${
                          fitPreference === fit
                            ? 'bg-charcoal border-charcoal text-white'
                            : 'bg-white border-gray-200 text-gray-600 hover:border-gold'
                        }`}
                      >
                        {fit}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  id="get-size-recommend-btn"
                  type="submit"
                  disabled={isSizeLoading}
                  className="w-full py-3 bg-charcoal hover:bg-gold transition-colors text-white text-xs font-bold uppercase tracking-widest rounded flex items-center justify-center space-x-2"
                >
                  {isSizeLoading ? (
                    <>
                      <Loader size={12} className="animate-spin" />
                      <span>Sizing Analysis...</span>
                    </>
                  ) : (
                    <span>Calculate Recommended Size</span>
                  )}
                </button>
              </form>

              {/* Sizing result display */}
              {sizeResult && (
                <div className="bg-beige/40 border border-gold/20 p-5 rounded-lg animate-fade-in space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-gold uppercase tracking-wider">Analysis Result</span>
                    <span className="bg-charcoal text-white text-xs font-bold px-2.5 py-0.5 rounded">
                      Size {sizeResult.size}
                    </span>
                  </div>
                  <p className="text-xs text-charcoal font-medium leading-relaxed font-sans">{sizeResult.rationale}</p>
                  <div className="pt-2 flex items-center justify-between text-[10px] text-gray-400 font-light border-t border-gold/10">
                    <span>Double checked with textile margins</span>
                    <button
                      onClick={() => onNavigateToProduct(selectedProduct)}
                      className="text-gold font-bold hover:underline uppercase flex items-center"
                    >
                      View Product <ChevronRight size={10} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
