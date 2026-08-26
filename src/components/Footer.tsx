
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, Clock, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 pt-16 pb-8 mt-16 border-t border-gray-200">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-voyager-500 to-voyager-700 bg-clip-text text-transparent">
                Voyager
              </h2>
            </Link>
            <p className="text-gray-600 text-sm">
              Experience premium bus travel across India with comfort, reliability, and safety.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-voyager-500 transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-voyager-500 transition-colors" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-voyager-500 transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-voyager-500 transition-colors" aria-label="Youtube">
                <Youtube size={20} />
              </a>
            </div>
          </div>
          
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-800">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-gray-600 text-sm hover:text-voyager-600 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-600 text-sm hover:text-voyager-600 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/routes" className="text-gray-600 text-sm hover:text-voyager-600 transition-colors">
                  Popular Routes
                </Link>
              </li>
              <li>
                <Link to="/offers" className="text-gray-600 text-sm hover:text-voyager-600 transition-colors">
                  Offers & Discounts
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-gray-600 text-sm hover:text-voyager-600 transition-colors">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-800">Support</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/contact" className="text-gray-600 text-sm hover:text-voyager-600 transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/help" className="text-gray-600 text-sm hover:text-voyager-600 transition-colors">
                  Help Center
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-600 text-sm hover:text-voyager-600 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-gray-600 text-sm hover:text-voyager-600 transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/refund" className="text-gray-600 text-sm hover:text-voyager-600 transition-colors">
                  Refund Policy
                </Link>
              </li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-800">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-voyager-500 mt-0.5 flex-shrink-0" />
                <span className="text-gray-600 text-sm">123 Bus Terminal Road, New Delhi, India</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-voyager-500 flex-shrink-0" />
                <span className="text-gray-600 text-sm">+91 1800-XXX-XXXX</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-voyager-500 flex-shrink-0" />
                <span className="text-gray-600 text-sm">support@voyager.com</span>
              </li>
              <li className="flex items-center space-x-3">
                <Clock size={18} className="text-voyager-500 flex-shrink-0" />
                <span className="text-gray-600 text-sm">24/7 Customer Support</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm">
              &copy; {new Date().getFullYear()} Voyager Bus Services. All rights reserved.
            </p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <Link to="/privacy" className="text-gray-500 text-xs hover:text-voyager-600 transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-gray-500 text-xs hover:text-voyager-600 transition-colors">
                Terms of Service
              </Link>
              <Link to="/cookies" className="text-gray-500 text-xs hover:text-voyager-600 transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
