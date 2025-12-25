/**
 * Footer Component - Reliance Fashion World
 * 
 * Footer with company info and links
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#003399] text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-[#FF7A00]">Reliance Fashion World</h3>
            <p className="text-white/80 text-sm leading-relaxed">
              Your trusted fashion retail partner. We value your feedback and 
              continuously strive to improve your shopping experience.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/submit-feedback" className="text-white/80 hover:text-[#FF7A00] transition-colors">
                  Submit Feedback
                </Link>
              </li>
              <li>
                <Link to="/view-feedback" className="text-white/80 hover:text-[#FF7A00] transition-colors">
                  View Feedback
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-white/80 hover:text-[#FF7A00] transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-white/80 hover:text-[#FF7A00] transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-white/80">
                <Mail size={16} className="text-[#FF7A00]" />
                support@reliancefashionworld.com
              </li>
              <li className="flex items-center gap-2 text-white/80">
                <Phone size={16} className="text-[#FF7A00]" />
                1800-123-4567
              </li>
              <li className="flex items-start gap-2 text-white/80">
                <MapPin size={16} className="text-[#FF7A00] mt-1" />
                <span>123 Fashion Street,<br />Mumbai, Maharashtra 400001</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 mt-8 pt-6 text-center text-sm text-white/70">
          <p>&copy; {new Date().getFullYear()} Reliance Fashion World. All rights reserved.</p>
          <p className="mt-1">Developed by: Biplov Ghosh | Minor Project Submission</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
