"use client";

import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Process', href: '#process' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-lg border-b border-[#57a8bd]/20'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#home" className="flex items-center gap-2 group">
              {/* Default Logo - Shown when not scrolled */}
              {!isScrolled && (
                <div className="w-50 h-50 transform group-hover:rotate-12 transition-transform duration-300 relative">
                  <Image 
                    src="/images/Group 1321318341.png" 
                    alt="Pritomatic Logo" 
                    width={64} 
                    height={64}
                    className="object-contain w-full h-full"
                    priority
                  />
                </div>
              )}
              {/* Sticky Logo - Shown when scrolled (Replace with your second logo path) */}
              {isScrolled && (
                <div className="w-32 h-32 transform group-hover:rotate-12 transition-transform duration-300 relative">
                  <Image 
                    src="/images/Frame 2147224158.svg" 
                    alt="Pritomatic Logo Sticky" 
                    width={48} 
                    height={48}
                    className="object-contain w-full h-full"
                    priority
                  />
                </div>
              )}
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-semibold transition-all duration-300 hover:scale-110 ${
                  isScrolled
                    ? 'text-gray-700 hover:text-[#57a8bd]'
                    : 'text-white hover:text-cyan-200'
                }`}
              >
                {link.name}
              </a>
            ))}
            <button
              className={`group px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 flex items-center gap-2 ${
                isScrolled
                  ? 'bg-gradient-to-r from-[#57a8bd] to-cyan-500 text-white hover:shadow-lg hover:shadow-[#57a8bd]/50'
                  : 'bg-white text-[#57a8bd] hover:bg-cyan-50 hover:scale-105'
              }`}
            >
              Get Started
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-6 animate-fade-in">
            <div className="flex flex-col gap-4 mt-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-base font-semibold transition-colors ${
                    isScrolled
                      ? 'text-gray-700 hover:text-[#57a8bd]'
                      : 'text-white hover:text-cyan-200'
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <button
                className={`w-full mt-2 px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 ${
                  isScrolled
                    ? 'bg-gradient-to-r from-[#57a8bd] to-cyan-500 text-white'
                    : 'bg-white text-[#57a8bd]'
                }`}
              >
                Get Started
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

