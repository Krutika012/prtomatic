"use client";

import { useState, useEffect, useRef } from 'react';
import { ArrowRight, Play, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Header from './components/Header';
import Footer from './components/Footer';
import AboutValueSection from './components/AboutValueSection';
import CodingLanguagesLoop from './components/CodingLanguagesLoop';
import ServicesSection from './components/ServicesSection';
import PortfolioSection from './components/PortfolioSection';
import ProcessSection from './components/ProcessSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import StatsSection from './components/StatsSection';
import CoreStrengthsSection from './components/CoreStrengthsSection';

// Counter component for animated numbers
function Counter({ end, suffix = '', duration = 2000 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            let startTime: number | null = null;
            const animate = (currentTime: number) => {
              if (startTime === null) startTime = currentTime;
              const progress = Math.min((currentTime - startTime) / duration, 1);
              const currentCount = Math.floor(progress * end);
              setCount(currentCount);
              if (progress < 1) {
                requestAnimationFrame(animate);
              } else {
                setCount(end);
              }
            };
            requestAnimationFrame(animate);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [end, duration, hasAnimated]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function AIAutomationBanner() {
  return (
    <div className="w-full">
      {/* Header */}
      <Header />
      <div id="home" className="w-full min-h-screen overflow-hidden relative">
        {/* Full Background Image */}
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: 'url(/images/ban.jpg)',
            }}
          ></div>
          {/* Dark overlay for better text readability - Gradient from left to right */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-800/70 to-slate-700/60"></div>
          {/* Additional overlay for better contrast */}
          <div className="absolute inset-0 bg-black/30"></div>
        </div>

        {/* Floating Statistics Overlay - Top Right (Below Header) */}
        <motion.div 
          className="absolute top-24 lg:top-28 right-4 lg:right-8 bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/20 shadow-xl z-30"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#57a8bd] to-cyan-600 border-2 border-white"></div>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 border-2 border-white"></div>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-blue-400 border-2 border-white"></div>
            </div>
            <CheckCircle2 className="w-5 h-5 text-[#57a8bd]" />
          </div>
          <div className="text-white">
            <div className="text-xl font-bold">80K+</div>
            <div className="text-xs text-gray-300">Projects Delivered</div>
          </div>
        </motion.div>

        {/* Content Container - Right Bottom Positioned */}
        <div className="relative z-10 min-h-screen flex items-end justify-end px-4 sm:px-6 lg:px-8 py-20 pb-32">
          <div className="max-w-2xl w-full">
            
            {/* Text Content - Right Bottom */}
            <motion.div 
              className="space-y-4 z-20 text-center mb-4"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Main Heading - Reduced Size */}
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
                Building Your Success Through{' '}<br />
                <span className="bg-gradient-to-r from-[#57a8bd] via-cyan-400 to-blue-500 text-transparent bg-clip-text">
                  Digital Innovation
                </span>
              </h1>

              {/* Company Name - Reduced Size */}
              <div className="flex items-center justify-center gap-2">
                {/* <div className="h-px w-16 bg-[#57a8bd]"></div> */}
                <h2 className="text-base sm:text-lg text-white font-semibold">Pritomatic Technologies</h2>
              </div>

              {/* CTA Button with Play Icon - Reduced Size */}
              <motion.button 
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#57a8bd] to-cyan-600 hover:from-[#57a8bd] hover:to-cyan-500 text-white text-sm font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-[#57a8bd]/50 mx-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <Play className="w-4 h-4 text-white ml-0.5" />
                </div>
                <span>See how we work</span>
              </motion.button>
            </motion.div>
          </div>

          {/* Bottom Statistics Bar - With Counter Animation */}
          <motion.div 
            className="absolute bottom-0 left-0 right-0 bg-white/10 backdrop-blur-xl border-t border-white/20 z-20"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                {/* Stat 1 */}
                <motion.div 
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                >
                  <div className="text-2xl lg:text-3xl xl:text-4xl font-bold text-white mb-1">
                    <Counter end={80} suffix="+" />
                  </div>
                  <div className="text-xs lg:text-sm text-gray-200">Global Clients</div>
                </motion.div>
                {/* Stat 2 */}
                <motion.div 
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  <div className="text-2xl lg:text-3xl xl:text-4xl font-bold text-white mb-1">
                    <Counter end={95} suffix="%" />
                  </div>
                  <div className="text-xs lg:text-sm text-gray-200">Client Satisfaction</div>
                </motion.div>
                {/* Stat 3 */}
                <motion.div 
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                >
                  <div className="text-2xl lg:text-3xl xl:text-4xl font-bold text-white mb-1">
                    <Counter end={50} suffix="+" />
                  </div>
                  <div className="text-xs lg:text-sm text-gray-200">Applications Delivered</div>
                </motion.div>
                {/* Stat 4 */}
                <motion.div 
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                >
                  <div className="text-2xl lg:text-3xl xl:text-4xl font-bold text-white mb-1">
                    <Counter end={6} suffix="+" />
                  </div>
                  <div className="text-xs lg:text-sm text-gray-200">Years in Business</div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* About Value Section */}
      <AboutValueSection />



      {/* Services Section */}
      <div id="services">
        <ServicesSection />
      </div>

      <div id="coding">
        <CodingLanguagesLoop />
      </div>

      {/* Portfolio Section */}
      <div id="portfolio">
        <PortfolioSection />
      </div>



      {/* Core Strengths Section */}
      <CoreStrengthsSection />

      {/* Process Section */}
      {/* <div id="process">
        <ProcessSection />
      </div> */}

      {/* Testimonials Section */}
      <div id="testimonials">
        <TestimonialsSection />
      </div>

      {/* Contact Section */}
      <div id="contact">
        <ContactSection />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}