import React from 'react';
import { Phone, Mail, MapPinned } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="footer" className="bg-gray-900 text-white pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="md:col-span-1">
            <a href="#" className="font-bold text-2xl text-white flex items-center gap-2 mb-4">
              <span className="text-3xl">🚘</span> Pick&Drive
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              The most reliable, safe, and professional pick and drop service in Harunabad. We prioritize your comfort and time.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-gray-100">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Catalog / Services</a></li>
              <li><a href="https://wa.me/923704980700" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">Book Now</a></li>
              <li><a href="#footer" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-gray-100">Contact Us</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-primary"/> 
                <span>+92 370 4980700</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-primary"/> 
                <span>info@pickanddrive.pk</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPinned size={16} className="text-primary mt-1"/> 
                <span>Harunabad, Punjab, Pakistan</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-gray-100">Service Areas</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Harunabad City</li>
              <li>Bahawalnagar Route</li>
              <li>Fort Abbas Route</li>
              <li>Nearby Villages</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Pick&Drive Harunabad. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
