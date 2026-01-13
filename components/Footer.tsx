import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Search, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  const { siteConfig } = useApp();

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Section */}
          <div className="space-y-4">
             <div className="flex items-center gap-2">
                {siteConfig.logo ? (
                    <img src={siteConfig.logo} alt="Logo" className="h-10 w-auto object-contain brightness-0 invert" />
                ) : (
                    <>
                        <div className="bg-indigo-600 p-2 rounded-lg">
                            <Search className="h-6 w-6 text-white" />
                        </div>
                        <span className="font-bold text-xl tracking-tight text-white">
                            Search<span className="text-indigo-400">2</span>Service
                        </span>
                    </>
                )}
             </div>
             <p className="text-gray-400 text-sm leading-relaxed">
               Connecting you with the best local professionals, shops, and job opportunities in your area. Your one-stop solution for all daily needs.
             </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white border-b border-indigo-500 inline-block pb-1">Quick Links</h3>
            <ul className="space-y-3 text-gray-400">
              <li><Link to="/" className="hover:text-indigo-400 transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>Home</Link></li>
              <li><Link to="/services" className="hover:text-indigo-400 transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>Find Services</Link></li>
              <li><Link to="/about" className="hover:text-indigo-400 transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>About Us</Link></li>
              <li><Link to="/contact" className="hover:text-indigo-400 transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>Contact Us</Link></li>
              <li><Link to="/faq" className="hover:text-indigo-400 transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>FAQ</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white border-b border-indigo-500 inline-block pb-1">Contact Us</h3>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3 group cursor-default">
                <div className="bg-gray-800 p-2 rounded-lg group-hover:bg-indigo-600 transition-colors">
                    <MapPin className="h-5 w-5 text-indigo-400 group-hover:text-white" />
                </div>
                <span className="text-sm">Shivpuri, Ramchandrapur,<br/>Biharsharif, Nalanda</span>
              </li>
              <li className="flex items-center gap-3 group cursor-default">
                 <div className="bg-gray-800 p-2 rounded-lg group-hover:bg-indigo-600 transition-colors">
                    <Phone className="h-5 w-5 text-indigo-400 group-hover:text-white" />
                 </div>
                <span className="text-sm">+91 7909007265</span>
              </li>
              <li className="flex items-center gap-3 group cursor-default">
                 <div className="bg-gray-800 p-2 rounded-lg group-hover:bg-indigo-600 transition-colors">
                    <Mail className="h-5 w-5 text-indigo-400 group-hover:text-white" />
                 </div>
                <span className="text-sm">search2service1@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white border-b border-indigo-500 inline-block pb-1">Follow Us</h3>
            <p className="text-gray-400 text-sm mb-6">Stay updated with our latest offers, new features and news.</p>
            <div className="flex gap-4">
              <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-blue-600 hover:text-white text-gray-400 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg transform hover:shadow-blue-500/30">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-sky-500 hover:text-white text-gray-400 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg transform hover:shadow-sky-500/30">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-pink-600 hover:text-white text-gray-400 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg transform hover:shadow-pink-500/30">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-blue-700 hover:text-white text-gray-400 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg transform hover:shadow-blue-700/30">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm gap-4">
          <div className="flex gap-6">
              <Link to="/privacy" className="hover:text-indigo-400 transition-colors">Privacy Policy</Link>
              <Link to="/disclaimer" className="hover:text-indigo-400 transition-colors">Disclaimer</Link>
          </div>
          <p>&copy; {new Date().getFullYear()} Search2Service. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Made with</span>
            <Heart className="h-4 w-4 text-red-500 fill-current animate-pulse" />
            <span>in India</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;