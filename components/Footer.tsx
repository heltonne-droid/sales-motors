
import React from 'react';
import { Link } from 'react-router-dom';
import { FacebookIcon } from './icons/FacebookIcon';
import { TwitterIcon } from './icons/TwitterIcon';
import { InstagramIcon } from './icons/InstagramIcon';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-gray-300">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/inventory" className="hover:text-white">Inventory</Link></li>
              <li><Link to="/financing" className="hover:text-white">Financing</Link></li>
              <li><Link to="/service" className="hover:text-white">Service</Link></li>
              <li><Link to="/contact" className="hover:text-white">Contact Us</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">About</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white">About Us</a></li>
              <li><a href="#" className="hover:text-white">Careers</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white">Terms of Service</a></li>
            </ul>
          </div>
          <div className="col-span-2 md:col-span-2">
             <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Connect With Us</h3>
             <div className="flex space-x-6 mt-4">
                <a href="#" className="text-gray-400 hover:text-white"><span className="sr-only">Facebook</span><FacebookIcon /></a>
                <a href="#" className="text-gray-400 hover:text-white"><span className="sr-only">Instagram</span><InstagramIcon /></a>
                <a href="#" className="text-gray-400 hover:text-white"><span className="sr-only">Twitter</span><TwitterIcon /></a>
             </div>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-8 text-center">
          <p className="text-base text-gray-400">&copy; {new Date().getFullYear()} Quantum Auto Group. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
