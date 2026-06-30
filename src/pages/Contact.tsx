import React, { useState } from 'react';
import { ViewType } from '../types';
import { MapPin, Phone, Mail, MessageSquare, Send, CheckCircle, ArrowRight, Loader } from 'lucide-react';

interface ContactProps {
  setView: (view: ViewType) => void;
  openAssistant: () => void;
}

export default function Contact({ setView, openAssistant }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    }, 1200);
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/9242111789567?text=Hello%20Stylimior,%20I%20am%20interested%20in%20apparel%20sourcing.', '_blank');
  };

  return (
    <div className="space-y-24 pb-20">
      {/* Banner */}
      <section className="relative h-64 bg-charcoal overflow-hidden flex items-center">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1200" alt="Contact banner" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 w-full text-white space-y-2">
          <span className="text-[10px] font-bold tracking-widest text-gold uppercase">Inquiry Desk</span>
          <h1 className="font-serif text-4xl font-medium tracking-tight">Connect with Stylimior</h1>
        </div>
      </section>

      {/* Grid: Info columns & Submission Form */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column: Coordinates details */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-2">
            <span className="text-[10px] font-bold tracking-widest text-gold uppercase">Global Sourcing Desk</span>
            <h2 className="font-serif text-3xl font-medium text-charcoal">We operate worldwide</h2>
            <p className="text-xs text-gray-500 font-light leading-relaxed">
              Our veteran buyer merchandisers are available across multiple timezone blocks. Connect directly for proforma inquiries, custom yarn-dye matches, or audit audits.
            </p>
          </div>

          <div className="space-y-6">
            {/* Map Address */}
            <div className="flex items-start space-x-4 text-xs font-light">
              <div className="bg-beige p-2.5 rounded-lg text-gold mt-0.5 shrink-0">
                <MapPin size={16} />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-charcoal uppercase tracking-widest text-[9px]">Lahore Headquarters & Mill</h4>
                <p className="text-gray-500 leading-relaxed">
                  Industrial Estate, Gate 4, Quaid-e-Azam Town, Lahore, Punjab, 54770, Pakistan.
                </p>
              </div>
            </div>

            {/* Sialkot Address */}
            <div className="flex items-start space-x-4 text-xs font-light">
              <div className="bg-beige p-2.5 rounded-lg text-gold mt-0.5 shrink-0">
                <MapPin size={16} />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-charcoal uppercase tracking-widest text-[9px]">Sialkot Activewear Division</h4>
                <p className="text-gray-500 leading-relaxed">
                  Defense Road, Sialkot Industrial Zone, Sialkot, Punjab, 51310, Pakistan.
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start space-x-4 text-xs font-light">
              <div className="bg-beige p-2.5 rounded-lg text-gold mt-0.5 shrink-0">
                <Phone size={16} />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-charcoal uppercase tracking-widest text-[9px]">Voice Line desk</h4>
                <p className="text-gray-500">Sales Inquiries: +92 42 111-789-567</p>
                <p className="text-gray-500">Headquarters desk: +92 42 3591-1200</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start space-x-4 text-xs font-light">
              <div className="bg-beige p-2.5 rounded-lg text-gold mt-0.5 shrink-0">
                <Mail size={16} />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-charcoal uppercase tracking-widest text-[9px]">Electronic Mail</h4>
                <p className="text-gray-500">Foreign Sales Relations: sales@stylimior.com</p>
                <p className="text-gray-500">Careers & HR Desk: career@stylimior.com</p>
              </div>
            </div>
          </div>

          {/* Sourcing Assist shortcut buttons */}
          <div className="bg-beige/30 rounded-xl p-6 border border-gold/15 space-y-4">
            <span className="text-[9px] font-bold uppercase tracking-widest text-gold block">Instant Sourcing Channels</span>
            <div className="grid grid-cols-2 gap-3 text-[10px] font-bold text-center">
              <button
                onClick={handleWhatsApp}
                id="contact-whatsapp-btn"
                className="py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded transition-colors uppercase tracking-wider flex items-center justify-center space-x-2"
              >
                <span>WhatsApp Desk</span>
              </button>
              <button
                onClick={openAssistant}
                id="contact-assistant-btn"
                className="py-3 bg-charcoal hover:bg-gold text-white rounded transition-colors uppercase tracking-wider flex items-center justify-center space-x-2"
              >
                <span>Launch AI Chat</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Inquiry Form */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-100 p-8 shadow-xl space-y-6">
          <div className="space-y-1">
            <span className="text-[10px] font-bold tracking-widest text-gold uppercase">Digital Mailbox</span>
            <h3 className="font-serif text-2xl font-medium text-charcoal">Submit Sourcing Query</h3>
            <p className="text-xs text-gray-500 font-light leading-relaxed">
              Fill in your corporate parameters. A veteran merchandising supervisor reviews your submission and routes it to the specific production lead.
            </p>
          </div>

          {submitted ? (
            <div className="bg-green-50 border border-green-200 p-6 rounded-xl space-y-3 animate-fade-in text-green-800 text-xs leading-relaxed">
              <div className="flex items-center space-x-2 text-green-900 font-bold uppercase tracking-wider text-[11px]">
                <CheckCircle size={16} className="text-green-600" />
                <span>Query Registered</span>
              </div>
              <p>
                Thank you for contacting Stylimior. Your message was securely routed to our Sourcing Relations Desk. 
              </p>
              <p className="text-[10px] text-green-700 font-medium">
                Our managers reply to all verified business inquiries in 12 hours. Check your inbox for confirmations.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-4 py-2 bg-green-700 hover:bg-green-800 text-white rounded font-bold uppercase text-[9px] tracking-wider transition-colors"
              >
                Submit New Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs font-light">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Your Name *</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="e.g. Richard Mille"
                    className="w-full text-xs border border-gray-200 bg-white p-2.5 rounded focus:outline-none focus:border-gold font-light"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Your Email *</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="e.g. r.mille@hautehorology.com"
                    className="w-full text-xs border border-gray-200 bg-white p-2.5 rounded focus:outline-none focus:border-gold font-light"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Subject *</label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  placeholder="e.g. Custom 2-ply Egyptian cotton weave availability"
                  className="w-full text-xs border border-gray-200 bg-white p-2.5 rounded focus:outline-none focus:border-gold font-light"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Your Message *</label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  placeholder="Explain your required fabric specs, certification requirements, target lead times, or general support requests..."
                  className="w-full text-xs border border-gray-200 bg-white p-2.5 rounded focus:outline-none focus:border-gold font-light"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <button
                id="contact-submit-btn"
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-charcoal hover:bg-gold disabled:bg-gray-300 text-white text-xs font-bold uppercase tracking-widest rounded transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader size={12} className="animate-spin" />
                    <span>Transmitting inquiry...</span>
                  </>
                ) : (
                  <span>Send Message</span>
                )}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Stylized Google Map Placeholder (Minimal Luxury visual) */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="bg-gray-100 rounded-2xl h-80 relative overflow-hidden border border-gray-200 flex flex-col justify-center items-center text-center p-6 space-y-4">
          {/* visual map grids overlay */}
          <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />
          
          <div className="relative space-y-2 z-10">
            <span className="text-[10px] font-bold tracking-widest text-gold uppercase">Geographical Coordinates</span>
            <h4 className="font-serif text-lg text-charcoal">Stylimior Lahore Complex</h4>
            <p className="text-xs text-gray-400 font-light max-w-sm mx-auto leading-relaxed">
              Latitude: 31.5204° N, Longitude: 74.3587° E. Centrally situated within the premier industrial zone of Lahore, Punjab, Pakistan.
            </p>
          </div>

          <button
            onClick={() => window.open('https://maps.google.com/?q=Lahore,Pakistan', '_blank')}
            className="relative px-6 py-2 bg-charcoal hover:bg-gold text-white text-[9px] font-bold uppercase tracking-widest rounded transition-colors z-10 cursor-pointer"
          >
            Launch Google Map Navigation
          </button>
        </div>
      </section>
    </div>
  );
}
