import React, { useState } from 'react';
import { Phone, MapPin, Mail, Send, ArrowRight,ArrowUp  } from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    // Handle newsletter subscription logic here
    console.log('Subscribe email:', email);
    // Reset form
    setEmail('');
    // You can add success message or API call here
  };

  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Company Info Section */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-sm transform rotate-45"></div>
              </div>
              <h3 className="text-xl font-bold">
                Axial <span className="text-emerald-400">Construct</span>
              </h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Libero volutpat sed cras ornare arcu dui vivamus. Ac tortor 
              dignissim convallis aenean et tortor at risus viverra
            </p>
          </div>

          {/* Contacts Section */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-white">Contacts</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <div className="text-gray-300">
                  <div>1 - 313 - 645 - 3395</div>
                  <div>1 - 469 - 970 - 2609</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-1" />
                <div className="text-gray-300">
                  <div>2047 Cyrus Viaduct</div>
                  <div>East Jadynchester</div>
                </div>
              </div>
            </div>
          </div>

          {/* Company Links Section */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-white">Company</h4>
            <nav className="space-y-3">
              <a href="#about" className="flex items-center text-gray-300 hover:text-emerald-400 transition-colors group">
                <ArrowRight className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                ABOUT
              </a>
              <a href="#services" className="flex items-center text-gray-300 hover:text-emerald-400 transition-colors group">
                <ArrowRight className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                SERVICES
              </a>
              <a href="#projects" className="flex items-center text-gray-300 hover:text-emerald-400 transition-colors group">
                <ArrowRight className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                PROJECTS
              </a>
              <a href="#blog" className="flex items-center text-gray-300 hover:text-emerald-400 transition-colors group">
                <ArrowRight className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                BLOG
              </a>
            </nav>
          </div>

          {/* Newsletter Section */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-white">Subscribe to Our News</h4>
            <p className="text-gray-300 text-sm leading-relaxed">
              Find out about the last days and the latest promotions of our Corporation
            </p>
            <form onSubmit={handleSubscribe} className="space-y-4">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-colors"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2 group"
              >
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                <span>Subscribe</span>
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Border */}
        <div className="mt-12 pt-8 border-t border-slate-700">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © 2024 Axial Construct. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm text-gray-400">
              <a href="#privacy" className="hover:text-emerald-400 transition-colors">Privacy Policy</a>
              <a href="#terms" className="hover:text-emerald-400 transition-colors">Terms of Service</a>
              <a href="#cookies" className="hover:text-emerald-400 transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button onClick={scrollToTop} className="bg-emerald-500 hover:bg-emerald-600 text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-colors group">
          <div className="w-6 h-6 border-2 border-white rounded-sm flex items-center justify-center">
            <ArrowUp />
          </div>
        </button>
      </div>
    </footer>
  );
};

export default Footer;