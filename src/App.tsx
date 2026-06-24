/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  Printer, 
  Award, 
  FileText, 
  CheckCircle, 
  X, 
  Send, 
  Image as ImageIcon, 
  Layers, 
  Sparkles, 
  Calendar, 
  Truck, 
  Tag, 
  Stamp,
  ExternalLink
} from 'lucide-react';

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface PortfolioItem {
  id: string;
  code: string;
  title: string;
  category: string;
  description: string;
  bgGradient: string;
  icon: React.ReactNode;
}

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('Logo Design');
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [quoteSent, setQuoteSent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    details: ''
  });

  // REQ-F-02: Minimum listed services plus 2 bonus items from mockup portfolio
  const services: ServiceItem[] = [
    {
      id: 's1',
      title: 'Logo Design',
      description: 'Professional visual identities and distinctive corporate vector branding.',
      icon: <Sparkles className="w-8 h-8 text-[#ff0000]" />
    },
    {
      id: 's2',
      title: 'Business Cards',
      description: 'Make a lasting first impression with premium finishes and crisp typography.',
      icon: <Tag className="w-8 h-8 text-[#ff0000]" />
    },
    {
      id: 's3',
      title: 'Banners & Posters',
      description: 'High-impact large format prints for vibrant indoor & outdoor advertising.',
      icon: <ImageIcon className="w-8 h-8 text-[#ff0000]" />
    },
    {
      id: 's4',
      title: 'Vehicle Branding',
      description: 'Mobile fleet advertising with high-durability perforated vinyl window wraps.',
      icon: <Truck className="w-8 h-8 text-[#ff0000]" />
    },
    {
      id: 's5',
      title: 'Invitations',
      description: 'Elegant custom cards crafted for weddings, conferences, and special events.',
      icon: <Calendar className="w-8 h-8 text-[#ff0000]" />
    },
    {
      id: 's6',
      title: 'Roll Up Banners',
      description: 'Portable, retractable, and professional exhibition display stands.',
      icon: <Layers className="w-8 h-8 text-[#ff0000]" />
    },
    {
      id: 's7',
      title: 'Custom Stamps',
      description: 'Self-inking automatic Colop & AlifJet official company stamps.',
      icon: <Stamp className="w-8 h-8 text-[#ff0000]" />
    },
    {
      id: 's8',
      title: 'Awards & Certificates',
      description: 'Framed honor certificates and customized wooden or acrylic honor trophies.',
      icon: <Award className="w-8 h-8 text-[#ff0000]" />
    }
  ];

  // REQ-F-03: Visual portfolio grid showcasing company work
  const portfolioItems: PortfolioItem[] = [
    {
      id: 'p1',
      code: 'PROJ-01',
      title: 'Stamps & Office Range',
      category: 'Corporate Essentials',
      description: 'Colop automatic self-inking stamps customized for corporate and government institutions.',
      bgGradient: 'from-emerald-600 to-green-700',
      icon: <Stamp className="w-12 h-12 text-white/90" />
    },
    {
      id: 'p2',
      code: 'PROJ-02',
      title: 'Sublimation Drinkware',
      category: 'Promotional Merch',
      description: 'Branded ceramic coffee cups and drinkware featuring crisp logo transfer and durable gloss.',
      bgGradient: 'from-red-600 to-rose-700',
      icon: <Printer className="w-12 h-12 text-white/90" />
    },
    {
      id: 'p3',
      code: 'PROJ-03',
      title: 'National Youth Day Stage',
      category: 'Large Format Banners',
      description: 'Sponsorship stage backdrops, VIP podium banners, and venue signage for Somaliland Youth Day.',
      bgGradient: 'from-gray-700 to-gray-900',
      icon: <Layers className="w-12 h-12 text-white/90" />
    },
    {
      id: 'p4',
      code: 'PROJ-04',
      title: 'Merchandise Suite',
      category: 'Brand Identity',
      description: 'Coordinated package including polo shirts, wall clocks, shopping bags, caps, and door hangers.',
      bgGradient: 'from-green-600 to-teal-800',
      icon: <Tag className="w-12 h-12 text-white/90" />
    },
    {
      id: 'p5',
      code: 'PROJ-05',
      title: 'Honor Awards & Shields',
      category: 'Plaques & Framing',
      description: 'Oxfam & Shuraako completion framed certificates alongside engraved honor wooden shields.',
      bgGradient: 'from-amber-600 to-red-700',
      icon: <Award className="w-12 h-12 text-white/90" />
    },
    {
      id: 'p6',
      code: 'PROJ-06',
      title: 'Fleet Rear Window Wraps',
      category: 'Vehicle Branding',
      description: 'Perforated one-way vision rear window vinyl branding for medical wholesale delivery cars.',
      bgGradient: 'from-blue-600 to-indigo-800',
      icon: <Truck className="w-12 h-12 text-white/90" />
    },
    {
      id: 'p7',
      code: 'PROJ-07',
      title: 'Retractable Roll Up Stands',
      category: 'Exhibition Displays',
      description: 'High-contrast red and green roll-up banners engineered for business conferences.',
      bgGradient: 'from-red-700 to-gray-900',
      icon: <FileText className="w-12 h-12 text-white/90" />
    },
    {
      id: 'p8',
      code: 'PROJ-08',
      title: 'Wakiilada Magazine Covers',
      category: 'Publication Printing',
      description: 'Full-color monthly parliamentary magazine printing with thick laminated cover stock.',
      bgGradient: 'from-emerald-700 to-green-900',
      icon: <ImageIcon className="w-12 h-12 text-white/90" />
    }
  ];

  return (
    // Vibrant Palette Design Theme: #f4f4f4 background, Arial font
    <div 
      className="flex flex-col min-h-screen text-black antialiased selection:bg-[#ff0000] selection:text-white"
      style={{ backgroundColor: '#f4f4f4', fontFamily: 'Arial, sans-serif' }}
    >
      {/* 3.1 Header Section (REQ-F-01) */}
      <header 
        className="w-full text-white py-5 px-6 sm:px-8 shadow-md text-center sticky top-0 z-40" 
        style={{ background: 'linear-gradient(90deg, #ff0000, #008000)' }}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <h1 className="text-2xl sm:text-3xl md:text-[40px] font-bold uppercase tracking-[2px] leading-tight">
            ALIF JET DIGITAL PRINTING
          </h1>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-white text-[#008000] hover:bg-gray-100 font-bold px-5 py-2.5 rounded-full text-xs sm:text-sm uppercase tracking-wider shadow transition-transform active:scale-95 flex items-center gap-2 cursor-pointer border border-green-100"
          >
            <Printer className="w-4 h-4 text-[#ff0000]" />
            Request Digital Quote
          </button>
        </div>
      </header>

      {/* 3.1 Hero Section (REQ-F-01) */}
      <section className="bg-white flex flex-col items-center justify-center py-12 px-6 sm:px-10 text-center border-b border-gray-200 shadow-sm relative overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="inline-block px-3.5 py-1 bg-green-100 text-[#008000] rounded-full text-xs font-bold uppercase tracking-widest mb-4">
            Mogadishu &bull; Hargeisa &bull; Somalia
          </span>
          <h2 
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase mb-3 tracking-tight leading-tight" 
            style={{ color: '#008000' }}
          >
            Your Business is Our Business!
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl font-medium text-gray-800 max-w-2xl mx-auto leading-relaxed">
            We offer high quality digital printing services in Somalia
          </p>
          
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a 
              href="#services" 
              className="px-7 py-3.5 bg-[#ff0000] text-white font-bold uppercase text-xs sm:text-sm tracking-wider rounded-[10px] shadow-md hover:bg-red-700 transition-colors"
            >
              Explore Printing Services
            </a>
            <a 
              href="#contact" 
              className="px-7 py-3.5 bg-gray-100 text-gray-800 border border-gray-300 font-bold uppercase text-xs sm:text-sm tracking-wider rounded-[10px] hover:bg-gray-200 transition-colors"
            >
              Contact Sales Team
            </a>
          </div>
        </div>
      </section>

      {/* 3.2 Services Section (REQ-F-02 & REQ-NF-01) */}
      <section id="services" className="flex-grow px-6 sm:px-12 py-14 max-w-7xl mx-auto w-full">
        <div className="text-center mb-10">
          <h3 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-gray-900 inline-block relative pb-2.5">
            Our Premium Services
            <span className="absolute bottom-0 left-1/4 right-1/4 h-1 bg-[#ff0000] rounded-full" />
          </h3>
          <p className="text-gray-600 mt-2 max-w-xl mx-auto text-sm">
            Comprehensive digital jet printing, large format production, and corporate branding solutions.
          </p>
        </div>

        {/* REQ-NF-01: Mobile-First Grid repeat(auto-fit, minmax(250px, 1fr)) */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-6">
          {services.map((srv) => (
            <div 
              key={srv.id}
              onClick={() => {
                setSelectedService(srv.title);
                setIsModalOpen(true);
              }}
              className="bg-white p-5 rounded-[10px] flex flex-col justify-center items-center text-center shadow-[0_0_10px_rgba(0,0,0,0.1)] border border-gray-100 hover:-translate-y-1 hover:shadow-md transition-all cursor-pointer group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-transparent group-hover:bg-[#008000] transition-colors" />
              <div className="p-3.5 bg-red-50 rounded-full mb-4 group-hover:scale-110 transition-transform">
                {srv.icon}
              </div>
              <h4 className="font-bold uppercase text-base sm:text-lg mb-2 text-[#ff0000]">
                {srv.title}
              </h4>
              <p className="text-sm leading-relaxed text-gray-600 flex-grow">
                {srv.description}
              </p>
              <span className="mt-4 text-xs font-bold text-[#008000] uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                Quote Service &rarr;
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3.3 Gallery Section (REQ-F-03 & REQ-NF-01) */}
      <section id="gallery" className="px-6 sm:px-12 py-14 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto w-full">
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-gray-900 inline-block relative pb-2.5">
              Work Portfolio
              <span className="absolute bottom-0 left-1/4 right-1/4 h-1 bg-[#008000] rounded-full" />
            </h3>
            <p className="text-gray-600 mt-2 max-w-xl mx-auto text-sm">
              Showcasing recent commercial printing, vehicle wraps, and stage branding across Somalia.
            </p>
          </div>

          {/* REQ-NF-01: Grid scaling appropriately */}
          <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-6">
            {portfolioItems.map((item) => (
              <div 
                key={item.id}
                onClick={() => setSelectedProject(item)}
                className="bg-white rounded-[10px] overflow-hidden shadow-[0_0_10px_rgba(0,0,0,0.1)] border border-gray-200 hover:-translate-y-1 hover:shadow-lg transition-all cursor-pointer flex flex-col group"
              >
                <div className={`h-44 w-full bg-gradient-to-br ${item.bgGradient} p-6 flex flex-col items-center justify-center text-white relative overflow-hidden`}>
                  <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/10 rounded-full blur-xl group-hover:scale-150 transition-transform" />
                  <div className="transform group-hover:scale-110 transition-transform duration-300 z-10">
                    {item.icon}
                  </div>
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-black/40 backdrop-blur-sm rounded text-[11px] font-mono font-bold tracking-wider uppercase text-white border border-white/20">
                    {item.code}
                  </span>
                  <span className="absolute bottom-3 right-3 text-xs font-medium text-white/90 bg-black/30 px-2 py-0.5 rounded">
                    {item.category}
                  </span>
                </div>
                <div className="p-5 flex flex-col flex-grow justify-between bg-white">
                  <div>
                    <h4 className="font-bold text-gray-900 text-base group-hover:text-[#008000] transition-colors mb-1.5">
                      {item.title}
                    </h4>
                    <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#ff0000] uppercase tracking-wider">
                    <span>Inspect Project</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#008000]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3.4 Contact Section (REQ-F-04) */}
      <section id="contact" className="py-12 px-6 sm:px-12 text-white shadow-inner" style={{ backgroundColor: '#008000' }}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-wider">
              Contact Us
            </h2>
            <p className="text-green-100 text-sm mt-1 max-w-md">
              Get in touch with our sales team today for fast digital jet printing inquiries in Mogadishu & Hargeisa.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-8 w-full md:w-auto">
            <a 
              href="tel:0634666613" 
              className="flex items-center space-x-3.5 bg-white/10 hover:bg-white/20 px-6 py-3.5 rounded-xl border border-white/20 transition-all active:scale-95 cursor-pointer group w-full sm:w-auto justify-center"
            >
              <span className="text-2xl group-hover:scale-125 transition-transform">📞</span>
              <div className="text-left">
                <span className="block text-[10px] uppercase font-bold tracking-widest text-green-200">Call Us</span>
                <span className="font-bold text-lg tracking-wide">0634666613</span>
              </div>
            </a>

            <a 
              href="mailto:alifjetsales@gmail.com" 
              className="flex items-center space-x-3.5 bg-white/10 hover:bg-white/20 px-6 py-3.5 rounded-xl border border-white/20 transition-all active:scale-95 cursor-pointer group w-full sm:w-auto justify-center"
            >
              <span className="text-2xl group-hover:scale-125 transition-transform">✉️</span>
              <div className="text-left">
                <span className="block text-[10px] uppercase font-bold tracking-widest text-green-200">Email Sales</span>
                <span className="font-bold text-lg tracking-wide">alifjetsales@gmail.com</span>
              </div>
            </a>
          </div>

          <div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-7 py-3.5 bg-[#ff0000] hover:bg-red-700 text-white font-bold text-sm uppercase tracking-wider rounded-[10px] shadow-lg hover:shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              <Send className="w-4 h-4" />
              Quick Quote via Gmail
            </button>
          </div>
        </div>
      </section>

      {/* 3.5 Footer Section (REQ-F-05) */}
      <footer className="bg-black text-white text-center py-6 px-4 text-sm font-medium uppercase tracking-widest">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>&copy; 2026 Alif Jet Digital Printing Co.</span>
          <span className="text-xs text-gray-400 font-normal normal-case tracking-normal">
            Your Business is Our Business!
          </span>
        </div>
      </footer>

      {/* Digital Quote Request Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[10px] max-w-lg w-full p-6 sm:p-8 shadow-2xl relative border border-gray-200 text-black">
            <button 
              onClick={() => {
                setIsModalOpen(false);
                setQuoteSent(false);
              }}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 p-1.5 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3.5 mb-6 border-b border-gray-100 pb-4">
              <div className="p-3 bg-red-100 rounded-lg text-[#ff0000]">
                <Printer className="w-6 h-6" />
              </div>
              <div className="text-left">
                <h3 className="font-bold text-lg uppercase text-gray-900 tracking-tight">Printing Quote Request</h3>
                <p className="text-xs text-gray-500">Quotes processed directly by AlifJet Sales Team</p>
              </div>
            </div>

            {quoteSent ? (
              <div className="py-8 text-center">
                <CheckCircle className="w-16 h-16 text-[#008000] mx-auto mb-3 animate-bounce" />
                <h4 className="font-bold text-xl text-gray-900 mb-2">Quote Prepared!</h4>
                <p className="text-sm text-gray-600 max-w-sm mx-auto mb-6">
                  Your quote specifications for <span className="font-bold text-gray-800">{selectedService}</span> have been formatted. Click below to send directly via standard email.
                </p>
                <a
                  href={`mailto:alifjetsales@gmail.com?subject=Printing Quote Request: ${selectedService}&body=Hello AlifJet Sales Team,%0D%0A%0D%0AI would like a printing quote for: ${selectedService}.%0D%0A%0D%0AName: ${formData.name}%0D%0APhone: ${formData.phone}%0D%0ADetails: ${formData.details}`}
                  onClick={() => {
                    setQuoteSent(false);
                    setIsModalOpen(false);
                  }}
                  className="inline-flex items-center gap-2 bg-[#008000] hover:bg-green-700 text-white font-bold px-6 py-3 rounded-[10px] text-sm uppercase tracking-wider transition-colors shadow-md cursor-pointer"
                >
                  Launch Email Client &rarr;
                </a>
              </div>
            ) : (
              <form onSubmit={(e) => {
                e.preventDefault();
                setQuoteSent(true);
              }} className="space-y-4 text-left">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Full Name *</label>
                  <input 
                    required
                    type="text" 
                    placeholder="e.g. Liban Abdi"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-[8px] text-sm focus:outline-none focus:border-[#008000] focus:ring-1 focus:ring-[#008000]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Phone Number (Somalia) *</label>
                  <input 
                    required
                    type="tel" 
                    placeholder="e.g. 0634666613"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-[8px] text-sm focus:outline-none focus:border-[#008000] focus:ring-1 focus:ring-[#008000]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Service Required</label>
                  <select 
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-[8px] text-sm focus:outline-none focus:border-[#008000] focus:ring-1 focus:ring-[#008000] bg-white"
                  >
                    {services.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Project Specifications & Quantity</label>
                  <textarea 
                    rows={3}
                    placeholder="Describe dimensions, color mode, quantity required, or deadline..."
                    value={formData.details}
                    onChange={(e) => setFormData({...formData, details: e.target.value})}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-[8px] text-sm focus:outline-none focus:border-[#008000] focus:ring-1 focus:ring-[#008000]"
                  />
                </div>
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#ff0000] hover:bg-red-700 text-white font-bold text-sm uppercase tracking-wider rounded-[10px] shadow transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Format Quote Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Portfolio Lightbox Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[10px] max-w-2xl w-full overflow-hidden shadow-2xl relative border border-gray-200 flex flex-col md:flex-row text-black">
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 text-white md:text-gray-400 hover:text-gray-800 p-1.5 rounded-full bg-black/40 md:bg-gray-100 hover:bg-gray-200 transition-colors z-20 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className={`md:w-1/2 bg-gradient-to-br ${selectedProject.bgGradient} p-8 flex flex-col items-center justify-center text-white min-h-[240px] relative`}>
              <div className="scale-150 mb-4 drop-shadow-xl">
                {selectedProject.icon}
              </div>
              <span className="px-3 py-1 bg-black/40 rounded font-mono text-xs font-bold tracking-widest uppercase border border-white/20">
                {selectedProject.code}
              </span>
            </div>
            <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between bg-white text-left">
              <div>
                <span className="text-xs font-bold text-[#008000] uppercase tracking-wider block mb-1">
                  {selectedProject.category}
                </span>
                <h3 className="text-xl font-bold text-gray-900 mb-3 uppercase">
                  {selectedProject.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-6">
                  {selectedProject.description}
                </p>
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 text-xs text-gray-700 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-500 font-medium">Standard Spec:</span>
                    <span className="font-semibold">High Resolution Digital Jet</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500 font-medium">Color Mode:</span>
                    <span className="font-semibold">CMYK Commercial Gamut</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500 font-medium">Delivery:</span>
                    <span className="font-semibold">Somalia Wide Dispatch</span>
                  </div>
                </div>
              </div>
              <div className="mt-8 pt-4 border-t border-gray-100 flex gap-3">
                <button 
                  onClick={() => {
                    setSelectedService(selectedProject.title);
                    setSelectedProject(null);
                    setIsModalOpen(true);
                  }}
                  className="w-full py-3 bg-[#ff0000] hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider rounded-[8px] text-center transition-colors shadow cursor-pointer"
                >
                  Order Similar Print
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
