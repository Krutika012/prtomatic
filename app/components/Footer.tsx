"use client";

import { Mail, Phone, ArrowUp } from 'lucide-react';
import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Process', href: '#process' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative bg-gray-900 text-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" className="text-[#57a8bd]/20">
          <defs>
            <pattern id="footer-grid" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#footer-grid)"/>
        </svg>
      </div>

      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute top-20 left-10 w-64 h-64 bg-[#57a8bd]/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-40 right-20 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Main Footer Content */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-6">
          {/* Logo */}
          <div className="flex items-center">
            <a href="#home" className="flex items-center group">
              <div className="w-42 h-22 transform group-hover:rotate-12 transition-transform duration-300 relative">
                <Image 
                  src="/images/Group 1321318341.png" 
                  alt="Pritomatic Logo" 
                  width={48} 
                  height={48}
                  className="object-contain w-full h-full"
                />
              </div>
            </a>
          </div>
          
          {/* Contact Info - Clickable */}
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            <a 
              href="mailto:info@pritamgroup.com" 
              className="flex items-center gap-2 text-gray-300 hover:text-[#57a8bd] transition-colors text-sm"
            >
              <Mail className="w-4 h-4" />
              <span>info@pritamgroup.com</span>
            </a>
            <a 
              href="tel:+9196079200001" 
              className="flex items-center gap-2 text-gray-300 hover:text-[#57a8bd] transition-colors text-sm"
            >
              <Phone className="w-4 h-4" />
              <span>+91 96079200001</span>
            </a>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="border-t border-white/10 pt-6 mb-6">
          <nav className="flex flex-wrap justify-center items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-400 hover:text-[#57a8bd] transition-colors text-sm font-medium"
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-6">
          <p className="text-gray-400 text-sm text-center">
            © {new Date().getFullYear()} Pritomatic Technologies India Pvt Ltd. All rights reserved.
          </p>
        </div>
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-br from-[#57a8bd] to-cyan-600 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 z-50"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-6 h-6" />
        </button>
      )}
    </footer>
  );
}

