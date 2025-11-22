"use client";
import React, { useState, useRef, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';

interface Tech {
  id: number;
  name: string;
  description: string;
  color: string;
}

interface Line {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

interface TechCardProps {
  tech: Tech;
  index: number;
  isLeft?: boolean;
}

export default function CodingLanguagesLoop() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<{ [key: number]: HTMLDivElement | null }>({});
  const [lines, setLines] = useState<Line[]>([]);

  const leftTechnologies = [
    { 
      id: 1, 
      name: 'React.js', 
      description: 'Web Framework',
      color: 'from-[#57a8bd] to-cyan-500',
    },
    { 
      id: 2, 
      name: 'Angular', 
      description: 'Web Framework',
      color: 'from-cyan-500 to-blue-500',
    },
    { 
      id: 3, 
      name: 'JavaScript', 
      description: 'Web Development',
      color: 'from-blue-500 to-[#57a8bd]',
    },
    { 
      id: 4, 
      name: 'HTML5', 
      description: 'Markup Language',
      color: 'from-[#57a8bd] to-cyan-600',
    },
    { 
      id: 5, 
      name: 'CSS3', 
      description: 'Styling & Design',
      color: 'from-cyan-400 to-blue-500',
    },
  ];

  const rightTechnologies = [
    { 
      id: 6, 
      name: 'Laravel', 
      description: 'Backend Framework',
      color: 'from-blue-500 to-cyan-500',
    },
    { 
      id: 7, 
      name: 'Node.js', 
      description: 'Backend Runtime',
      color: 'from-[#57a8bd] to-blue-600',
    },
    { 
      id: 8, 
      name: 'MySQL', 
      description: 'Database',
      color: 'from-cyan-600 to-[#57a8bd]',
    },
    { 
      id: 9, 
      name: 'MongoDB', 
      description: 'Database',
      color: 'from-blue-600 to-cyan-500',
    },
    { 
      id: 10, 
      name: 'DevOps', 
      description: 'Infrastructure',
      color: 'from-[#57a8bd] to-cyan-400',
    },
  ];

  useEffect(() => {
    // Delay to ensure DOM is ready
    const timer = setTimeout(() => {
      calculateLines();
    }, 100);
    
    window.addEventListener('resize', calculateLines);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', calculateLines);
    };
  }, []);

  const calculateLines = () => {
    if (!containerRef.current) return;
  
    const container = containerRef.current;
  
    const centerElement = document.getElementById("center-hub");
    if (!centerElement) return;
  
    const centerRect = centerElement.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
  
    const centerX = centerRect.left - containerRect.left + centerRect.width / 2;
    const centerY = centerRect.top - containerRect.top + centerRect.height / 2;
  
    const newLines: Line[] = [];
  
    // Draw lines for all tech cards
    Object.entries(cardsRef.current).forEach(([id, element]) => {
      if (element) {
        const rect = element.getBoundingClientRect();
        const cardX = rect.left - containerRect.left + rect.width / 2;
        const cardY = rect.top - containerRect.top + rect.height / 2;
  
        newLines.push({
          id,
          x1: cardX,
          y1: cardY,
          x2: centerX,
          y2: centerY,
        });
      }
    });
  
    setLines(newLines);
  };
  

  const TechCard = ({ tech, index, isLeft = true }: TechCardProps) => {
    return (
      <motion.div
        ref={(el) => {
          if (el) {
            cardsRef.current[tech.id] = el;
          }
        }}
        className="relative group"
        initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
      >
        <motion.div
          className="relative px-6 py-4 rounded-2xl border border-slate-600/30 bg-slate-800/30 backdrop-blur-xl overflow-hidden"
          whileHover={{
            scale: 1.02,
            borderColor: 'rgba(59, 130, 246, 0.5)',
            boxShadow: '0 20px 25px -5px rgba(59, 130, 246, 0.2), 0 10px 10px -5px rgba(59, 130, 246, 0.1)',
          }}
          transition={{ duration: 0.3 }}
        >
          {/* Gradient background on hover */}
          <motion.div
            className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${tech.color}`}
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 0.15 }}
            transition={{ duration: 0.3 }}
          />

          {/* Pulse animation on hover */}
          <motion.div
            className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${tech.color}`}
            initial={{ opacity: 0, scale: 1 }}
            whileHover={{
              opacity: [0, 0.3, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Content */}
          <div className="relative flex items-center gap-4 z-10">
            {/* Icon/Initials circle */}
            <div
              className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg bg-gradient-to-br ${tech.color}`}
            >
              <span className="text-white">{tech.name.substring(0, 2)}</span>
            </div>

            {/* Text content */}
            <div className="flex-1">
              <h3 className="font-bold text-slate-100 text-sm leading-tight">
                {tech.name}
              </h3>
              <p className="text-xs text-slate-400">{tech.description}</p>
            </div>

            {/* Add button */}
            <div
              className="flex-shrink-0 p-2 rounded-lg"
              style={{
                background: 'rgba(100, 116, 139, 0.5)',
                color: 'rgb(148, 163, 184)',
              }}
            >
              <Plus className="w-4 h-4" />
            </div>
          </div>
        </motion.div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-[#0f172a] to-slate-950 py-16 lg:py-24 px-8 overflow-hidden relative">
      {/* Animated background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{
            background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
            animation: 'float 8s ease-in-out infinite'
          }}
        />
        <div 
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{
            background: 'linear-gradient(135deg, #ec4899 0%, #f97316 100%)',
            animation: 'float 8s ease-in-out infinite reverse'
          }}
        />
        <div 
          className="absolute top-1/2 left-1/2 w-96 h-96 rounded-full blur-3xl opacity-10"
          style={{
            background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
            animation: 'float 10s ease-in-out infinite'
          }}
        />
      </div>

      {/* Main container */}
      <div 
        ref={containerRef}
        className="relative max-w-7xl mx-auto"
      >
        {/* SVG Lines Container */}
        <svg 
          className="absolute inset-0 w-full h-full pointer-events-none z-0"
          style={{ overflow: 'visible' }}
        >
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="50%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
          </defs>
          {lines.map((line, index) => (
            <motion.path
              key={line.id}
              d={`M ${line.x1} ${line.y1} L ${line.x2} ${line.y2}`}
              stroke="rgba(100, 116, 139, 0.2)"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
              opacity="0.3"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.3 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.05 }}
            />
          ))}
        </svg>

        {/* Header */}
        <motion.div 
          className="text-center mb-20 relative z-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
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
              TECHNICAL EXPERTISE
            </span>
          </motion.div>
          <motion.h1 
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Technical <span className="bg-gradient-to-r from-[#57a8bd] via-cyan-400 to-blue-500 text-transparent bg-clip-text">Expertise</span>
          </motion.h1>
          <motion.p 
            className="text-gray-400 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Web • Mobile • DevOps • Backend • UI/UX • Databases
          </motion.p>
        </motion.div>

        {/* Main layout */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-32 justify-center items-center relative z-10">
          {/* Left column */}
          <div className="w-full lg:w-auto space-y-6 flex flex-col justify-center">
            {leftTechnologies.map((tech, index) => (
              <TechCard key={tech.id} tech={tech} index={index} isLeft={true} />
            ))}
          </div>

          {/* Center hub */}
          <motion.div 
            className="flex items-center justify-center relative w-full lg:w-auto lg:min-h-[500px]"
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div id="center-hub" className="relative w-40 h-40">
              {/* Outer rotating ring */}
              <div
                className="absolute inset-0 rounded-full border-2 border-transparent bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-border"
                style={{
                  animation: 'rotate 20s linear infinite'
                }}
              />

              {/* Inner glow */}
              <div
                className="absolute inset-3 rounded-full blur-2xl opacity-60"
                style={{
                  background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%)',
                  animation: 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite'
                }}
              />

              {/* Main circle */}
              <div className="absolute inset-3 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-full flex items-center justify-center shadow-2xl border border-slate-700/50">
                {/* Code symbol center */}
                <div className="text-center">
                  <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-2">
                    {'</>'}
                  </div>
                  <p className="text-xs text-slate-400 font-semibold tracking-widest">
                    STACK
                  </p>
                </div>
              </div>

              {/* Floating particles around center */}
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 rounded-full"
                  style={{
                    background: ['#ec4899', '#3b82f6', '#ec4899', '#3b82f6', '#ec4899', '#3b82f6', '#ec4899', '#3b82f6'][i],
                    left: '50%',
                    top: '50%',
                    animation: `orbit ${8 + i}s linear infinite`,
                    transformOrigin: '0 0'
                  }}
                />
              ))}
            </div>
          </motion.div>

          {/* Right column */}
          <div className="w-full lg:w-auto space-y-6 flex flex-col justify-center">
            {rightTechnologies.map((tech, index) => (
              <TechCard key={tech.id} tech={tech} index={index} isLeft={false} />
            ))}
          </div>
        </div>


      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-40px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(40px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes rotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes orbit {
          from {
            transform: rotate(0deg) translateX(90px) rotate(0deg);
          }
          to {
            transform: rotate(360deg) translateX(90px) rotate(-360deg);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(30px);
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 0.6;
          }
          50% {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}