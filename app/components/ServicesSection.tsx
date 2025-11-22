"use client";

import { useState, useEffect, useRef } from 'react';
import { ArrowRight, CheckCircle2, Globe, Code, Smartphone, ShoppingCart, Cloud, Palette } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

export default function ServicesSection() {
  const [activeTab, setActiveTab] = useState(1);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const tabs = [
    {
      id: 1,
      title: "Web & Mobile App Development",
      content: "Crafting custom web and mobile applications tailored to your business needs, from concept to deployment.",
      gradient: "from-cyan-400 to-cyan-600",
      image: "/images/design.jpg",
      icon: Globe
    },
    {
      id: 2,
      title: "Product Engineering & Consulting",
      content: "Guiding you through the product lifecycle with expert engineering and strategic consulting.",
      gradient: "from-[#57a8bd] to-blue-600",
      image: "/images/web dev.jpg",
      icon: Code
    },
    {
      id: 3,
      title: "UI/UX Design",
      content: "Designing intuitive and engaging user interfaces for an exceptional digital experience.",
      gradient: "from-cyan-500 to-blue-500",
      image: "/images/ui ux.jpg",
      icon: Palette
    },
    {
      id: 4,
      title: "Staff Augmentation",
      content: "Providing skilled talent to seamlessly integrate with your existing teams and scale your projects.",
      gradient: "from-blue-500 to-cyan-500",
      image: "/images/mob.jpg",
      icon: Smartphone
    },
    {
      id: 5,
      title: "DevOps",
      content: "Ensuring seamless operations and scalable infrastructure with robust DevOps practices.",
      gradient: "from-cyan-600 to-[#57a8bd]",
      image: "/images/devops.jpg",
      icon: Cloud
    },
    {
      id: 6,
      title: "Product Testing & Modernization",
      content: "Enhancing product quality and performance through rigorous testing and modernization strategies.",
      gradient: "from-blue-600 to-cyan-600",
      image: "/images/ecommerce.jpg",
      icon: ShoppingCart
    },
  ];

  // Auto-animate tabs
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab((prev) => {
        const currentIndex = tabs.findIndex(tab => tab.id === prev);
        const nextIndex = (currentIndex + 1) % tabs.length;
        return tabs[nextIndex].id;
      });
    }, 4000); // Change tab every 4 seconds

    return () => clearInterval(interval);
  }, [tabs]);

  // Scroll-triggered animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const activeTabData = tabs.find(tab => tab.id === activeTab);

  return (
    <section ref={sectionRef} className="w-full relative overflow-hidden py-12 px-4 bg-white">
      {/* Animated background elements - Blue only */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        <div className="absolute top-20 left-10 w-64 h-64 bg-[#57a8bd]/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-40 right-20 w-80 h-80 bg-cyan-500/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Tech Grid Background */}
      <div className="absolute inset-0 opacity-20">
        <svg width="100%" height="100%" className="text-[#57a8bd]">
          <defs>
            <pattern id="tech-grid-services" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#tech-grid-services)"/>
        </svg>
      </div>

      {/* Code Syntax Background */}
      <div className="absolute inset-0 opacity-15 font-mono text-xs text-[#57a8bd]/60 overflow-hidden">
        {['function', 'const', 'return', 'import', 'export', 'async', 'await', 'class', 'interface', 'type'].map((word, i) => (
          <div
            key={i}
            className="absolute animate-pulse"
            style={{
              left: `${5 + (i % 6) * 16}%`,
              top: `${10 + Math.floor(i / 6) * 20}%`,
              animationDelay: `${i * 0.3}s`
            }}
          >
            {word}()
          </div>
        ))}
      </div>

      {/* Circuit Nodes - Blue only */}
      <div className="absolute inset-0 opacity-20">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-[#57a8bd]/60 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      {/* Animated background - Blue gradients only */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, rgba(87, 168, 189, 0.2) 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, rgba(6, 182, 212, 0.2) 0%, transparent 50%)`,
        }}></div>
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Header */}
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-block mb-4"
            animate={{
              boxShadow: [
                "0 0 20px rgba(87, 168, 189, 0.3)",
                "0 0 40px rgba(87, 168, 189, 0.5)",
                "0 0 20px rgba(87, 168, 189, 0.3)",
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <span className="px-4 py-2 bg-[#57a8bd]/10 border border-[#57a8bd]/30 rounded-full text-[#57a8bd] text-sm font-semibold tracking-wider">
              OUR SERVICES
            </span>
          </motion.div>
          <motion.h2 
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            What We{" "}
            <span className="bg-gradient-to-r from-[#57a8bd] via-cyan-400 to-blue-500 text-transparent bg-clip-text">
              Offer
            </span>
          </motion.h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Comprehensive solutions tailored to your business needs
          </p>
          <p className="text-base text-gray-600 max-w-2xl mx-auto">
            Comprehensive digital solutions designed to elevate your business to the next level
          </p>
        </motion.div>

        {/* Main Content Wrapper - Bigger width */}
        <motion.div 
          className="flex flex-col lg:flex-row max-w-[1400px] mx-auto p-6 lg:p-8 gap-6 lg:gap-8"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* LEFT SIDEBAR - Tabs */}
          <div className="w-full lg:w-[38%] bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-[40px] p-5 lg:p-6 flex flex-col gap-3">
            {tabs.map((tab, index) => {
              const isActive = activeTab === tab.id;
              return (
                <motion.div
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className={`relative cursor-pointer transition-all duration-500 rounded-[50px] flex justify-between items-center group ${
                    isActive
                      ? `bg-gradient-to-r ${tab.gradient} text-white px-4 py-3 pr-8 scale-105 z-10`
                      : 'bg-transparent text-gray-300 px-4 py-3 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span className="font-semibold text-sm lg:text-base">
                    {tab.id}. {tab.title}
                  </span>
                  <motion.div 
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isActive
                        ? 'bg-white/20 translate-x-1'
                        : 'bg-white/10 group-hover:bg-white/15'
                    }`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ArrowRight className={`w-4 h-4 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          {/* RIGHT CONTENT BOX - Bigger */}
          <div className="w-full lg:w-[62%] bg-gradient-to-br from-white to-gray-50 rounded-[40px] p-6 lg:p-8">
            <AnimatePresence mode="wait">
              {activeTabData && (
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <div className="flex items-center gap-2 mb-4">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${activeTabData.gradient} flex items-center justify-center`}>
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    </div>
                    <h2 className="text-xl lg:text-2xl font-black text-gray-900">
                      {activeTabData.title}
                    </h2>
                  </div>
                  
                  {/* Service Image */}
                  <motion.div 
                    className="relative w-full h-64 lg:h-80 rounded-xl overflow-hidden mb-5 group"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${activeTabData.gradient} opacity-30`}></div>
                    <div className="relative w-full h-full">
                      {activeTabData.image ? (
                        <Image
                          src={activeTabData.image}
                          alt={activeTabData.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                          onError={(e) => {
                            // Hide image and show icon fallback
                            const target = e.target as HTMLImageElement;
                            target.style.display = 'none';
                            const fallback = target.parentElement?.querySelector('.icon-fallback') as HTMLElement;
                            if (fallback) fallback.style.display = 'flex';
                          }}
                        />
                      ) : null}
                      
                      {/* Icon Fallback - Always rendered but hidden if image exists */}
                      <div 
                        className={`icon-fallback w-full h-full bg-gradient-to-br ${activeTabData.gradient} flex items-center justify-center relative ${activeTabData.image ? 'hidden' : 'flex'}`}
                      >
                        {activeTabData.icon && (() => {
                          const Icon = activeTabData.icon;
                          return (
                            <div className="relative z-10">
                              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm mb-2">
                                <Icon className="w-10 h-10 text-white" />
                              </div>
                              <div className="text-white/90 text-base font-bold text-center">
                                {activeTabData.title}
                              </div>
                            </div>
                          );
                        })()}
                        {/* Animated background pattern */}
                        <div className="absolute inset-0 opacity-10">
                          <div className="absolute top-4 left-4 w-20 h-20 border-2 border-white/30 rounded-lg rotate-45 animate-pulse"></div>
                          <div className="absolute bottom-4 right-4 w-16 h-16 border-2 border-white/30 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                          <div className="absolute top-1/2 right-8 w-12 h-12 border-2 border-white/30 rounded-lg rotate-12 animate-pulse" style={{ animationDelay: '1s' }}></div>
                        </div>
                      </div>
                    </div>
                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none"></div>
                    {/* Shine effect on hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none"></div>
                  </motion.div>
                  
                  <p className="text-sm lg:text-base text-gray-700 leading-relaxed mb-6">
                    {activeTabData.content}
                  </p>
                  
                  <motion.button 
                    className={`group bg-gradient-to-r ${activeTabData.gradient} text-white px-6 py-3 rounded-[40px] font-semibold text-sm border-none cursor-pointer transition-all duration-300 flex items-center gap-2`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>GET A FREE AUDIT</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
