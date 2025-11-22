"use client";

import { useState, useEffect } from 'react';
import { Search, PenTool, Code, Rocket, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProcessSection() {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    {
      icon: Search,
      title: "Discovery",
      description: "We analyze your requirements and understand your business goals",
      number: "01",
      color: "teal"
    },
    {
      icon: PenTool,
      title: "Design",
      description: "Create wireframes and prototypes that align with your vision",
      number: "02",
      color: "cyan"
    },
    {
      icon: Code,
      title: "Development",
      description: "Build your solution using best practices and modern technologies",
      number: "03",
      color: "teal"
    },
    {
      icon: Rocket,
      title: "Launch",
      description: "Deploy and optimize your application for maximum performance",
      number: "04",
      color: "cyan"
    }
  ];

  // Auto-animate through steps
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 3000); // Change step every 3 seconds

    return () => clearInterval(interval);
  }, [steps.length]);

  return (
    <div className="w-full min-h-screen relative overflow-hidden py-16 px-4 bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900">
      {/* Dark Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#57a8bd]/10 via-slate-900/50 to-cyan-900/10"></div>
      
      {/* Tech Grid Lines */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" className="text-[#57a8bd]/30">
          <defs>
            <pattern id="tech-grid-process" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#tech-grid-process)"/>
        </svg>
      </div>

      {/* Circuit Board Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-15">
        <defs>
          <linearGradient id="circuitGradientProcess" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#57a8bd" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.8" />
          </linearGradient>
        </defs>
        
        {/* Horizontal Circuit Lines */}
        <motion.line
          x1="0"
          y1="20%"
          x2="100%"
          y2="20%"
          stroke="url(#circuitGradientProcess)"
          strokeWidth="2"
          strokeDasharray="10 5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
        <motion.line
          x1="0"
          y1="50%"
          x2="100%"
          y2="50%"
          stroke="url(#circuitGradientProcess)"
          strokeWidth="2"
          strokeDasharray="10 5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, delay: 0.3, ease: "easeInOut" }}
        />
        <motion.line
          x1="0"
          y1="80%"
          x2="100%"
          y2="80%"
          stroke="url(#circuitGradientProcess)"
          strokeWidth="2"
          strokeDasharray="10 5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, delay: 0.6, ease: "easeInOut" }}
        />

        {/* Vertical Circuit Lines */}
        <motion.line
          x1="15%"
          y1="0"
          x2="15%"
          y2="100%"
          stroke="url(#circuitGradientProcess)"
          strokeWidth="2"
          strokeDasharray="10 5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, delay: 0.2, ease: "easeInOut" }}
        />
        <motion.line
          x1="50%"
          y1="0"
          x2="50%"
          y2="100%"
          stroke="url(#circuitGradientProcess)"
          strokeWidth="2"
          strokeDasharray="10 5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
        />
        <motion.line
          x1="85%"
          y1="0"
          x2="85%"
          y2="100%"
          stroke="url(#circuitGradientProcess)"
          strokeWidth="2"
          strokeDasharray="10 5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, delay: 0.8, ease: "easeInOut" }}
        />

        {/* Diagonal Connecting Lines */}
        <motion.line
          x1="0"
          y1="0"
          x2="30%"
          y2="40%"
          stroke="url(#circuitGradientProcess)"
          strokeWidth="1.5"
          strokeDasharray="8 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.6 }}
          transition={{ duration: 2.5, delay: 1, ease: "easeInOut" }}
        />
        <motion.line
          x1="100%"
          y1="0"
          x2="70%"
          y2="40%"
          stroke="url(#circuitGradientProcess)"
          strokeWidth="1.5"
          strokeDasharray="8 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.6 }}
          transition={{ duration: 2.5, delay: 1.2, ease: "easeInOut" }}
        />
        <motion.line
          x1="0"
          y1="100%"
          x2="30%"
          y2="60%"
          stroke="url(#circuitGradientProcess)"
          strokeWidth="1.5"
          strokeDasharray="8 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.6 }}
          transition={{ duration: 2.5, delay: 1.4, ease: "easeInOut" }}
        />
        <motion.line
          x1="100%"
          y1="100%"
          x2="70%"
          y2="60%"
          stroke="url(#circuitGradientProcess)"
          strokeWidth="1.5"
          strokeDasharray="8 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.6 }}
          transition={{ duration: 2.5, delay: 1.6, ease: "easeInOut" }}
        />

        {/* Circuit Connection Nodes */}
        {[15, 50, 85].map((x, i) => (
          [20, 50, 80].map((y, j) => (
            <motion.circle
              key={`${i}-${j}`}
              cx={`${x}%`}
              cy={`${y}%`}
              r="4"
              fill="#57a8bd"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.8 }}
              transition={{ duration: 0.5, delay: 1 + (i + j) * 0.1 }}
            />
          ))
        ))}
      </svg>
      
      {/* Tech Background Elements */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        {/* Code Snippets */}
        <div className="absolute bottom-20 right-10 font-mono text-xs text-[#57a8bd]">
          <div className="mb-2">function build() {'{'}</div>
          <div className="ml-4">return {'<'}App /{'>'};</div>
          <div>{'}'}</div>
        </div>

        {/* Binary Code */}
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute font-mono text-xs text-[#57a8bd]"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5 + 0.2,
            }}
          >
            {Math.random() > 0.5 ? '1' : '0'}
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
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
              OUR PROCESS
            </span>
          </motion.div>
          <motion.h2 
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            How We{" "}
            <span className="bg-gradient-to-r from-[#57a8bd] via-cyan-400 to-blue-500 text-transparent bg-clip-text">
              Work
            </span>
          </motion.h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A streamlined approach to delivering exceptional results
          </p>
        </motion.div>

        {/* Creative Process Flow - Horizontal Timeline */}
        <div className="relative">
          {/* Animated connecting line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-2 bg-white/20 rounded-full transform -translate-y-1/2">
            <div 
              className="h-full bg-gradient-to-r from-white via-cyan-200 to-cyan-400 rounded-full transition-all duration-1000 ease-out shadow-lg"
              style={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }}
            ></div>
          </div>

          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = activeStep === index;
              const isPast = activeStep > index;
              
              return (
                <motion.div
                  key={index}
                  onMouseEnter={() => setActiveStep(index)}
                  className="relative group"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  {/* Step Circle */}
                  <div className="relative flex flex-col items-center">
                    {/* Outer glow */}
                    <div className={`absolute inset-0 w-24 h-24 rounded-full bg-gradient-to-br ${
                      step.color === 'teal' ? 'from-white to-cyan-200' : 'from-cyan-200 to-cyan-500'
                    } opacity-0 ${isActive ? 'opacity-40 animate-ping' : ''} transition-opacity duration-500`}></div>
                    
                    {/* Main circle */}
                    <div className={`relative w-24 h-24 rounded-full bg-gradient-to-br ${
                      step.color === 'teal' ? 'from-white via-cyan-100 to-cyan-300' : 'from-cyan-200 via-cyan-300 to-cyan-500'
                    } flex items-center justify-center transform transition-all duration-500 ${
                      isActive ? 'scale-110 shadow-2xl shadow-white/50' : isPast ? 'scale-100' : 'scale-90'
                    } shadow-lg border-2 border-white/30`}>
                      {isPast ? (
                        <div className="w-8 h-8 bg-[#57a8bd] rounded-full flex items-center justify-center border-2 border-white">
                          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      ) : (
                        <Icon className="w-10 h-10 text-cyan-800 transform transition-transform duration-500 group-hover:rotate-12" />
                      )}
                    </div>

                    {/* Step number badge */}
                    <div className={`absolute -top-2 -right-2 w-10 h-10 rounded-full bg-gradient-to-br ${
                      step.color === 'teal' ? 'from-[#57a8bd] to-cyan-600' : 'from-cyan-500 to-cyan-700'
                    } flex items-center justify-center text-white font-black text-sm shadow-lg border-2 border-white transform transition-all duration-500 ${
                      isActive ? 'scale-125' : 'scale-100'
                    }`}>
                      {step.number}
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className={`mt-8 text-center transform transition-all duration-500 ${
                    isActive ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-70'
                  }`}>
                    <div className="bg-white/90 backdrop-blur-xl border-2 border-white/50 rounded-2xl p-6 transform transition-all duration-500 group-hover:border-white group-hover:shadow-2xl shadow-lg">
                      <h3 className="text-2xl font-black text-[#57a8bd] mb-3 group-hover:text-cyan-600 transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-gray-700 leading-relaxed text-sm">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Arrow connector (hidden on last) */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-12 left-full w-full transform -translate-y-1/2">
                      <ArrowRight className={`w-8 h-8 mx-auto text-white/40 transform transition-all duration-500 ${
                        isPast ? 'text-white scale-110' : ''
                      }`} />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
