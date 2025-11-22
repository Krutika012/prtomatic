"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState, useEffect, useRef } from "react";

export default function ProjectsSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  const originalProjects = [
    {
      category: "Business",
      title: "Event Management Platform",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80",
      completion: null,
    },
    {
      category: "Connect",
      title: "Digital Marketing Campaign",
      image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&q=80",
      completion: null,
    },
    {
      category: "Empower",
      title: "Interactive Learning Platform",
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80",
      completion: 65,
    },
    {
      category: "Business",
      title: "Enterprise Resource Planning",
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80",
      completion: null,
    },
    {
      category: "Connect",
      title: "Social Media Analytics",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
      completion: 80,
    },
  ];

  // Duplicate projects for seamless infinite loop
  const projects = [...originalProjects, ...originalProjects, ...originalProjects];

  // Auto-slide functionality
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => {
        const next = prev + 1;
        // Reset to beginning of original projects when we reach the end of first set
        if (next >= originalProjects.length) {
          return 0;
        }
        return next;
      });
    }, 4000); // Change slide every 4 seconds

    return () => clearInterval(interval);
  }, [originalProjects.length, isPaused]);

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
            <pattern id="tech-grid-portfolio" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#tech-grid-portfolio)"/>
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
              OUR WORK
            </span>
          </motion.div>
          <motion.h2 
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Featured{" "}
            <span className="bg-gradient-to-r from-[#57a8bd] via-cyan-400 to-blue-500 text-transparent bg-clip-text">
              Projects
            </span>
          </motion.h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Showcasing our best work and successful projects
          </p>
        </motion.div>

        {/* Projects Container - Smooth Scroll One by One */}
        <div 
          className="overflow-hidden"
          ref={carouselRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onClick={() => setIsPaused(true)}
        >
          <motion.div
            className="flex gap-6"
            animate={{
              x: `-${currentSlide * (100 / 3)}%`
            }}
            transition={{
              duration: 0.8,
              ease: [0.25, 0.1, 0.25, 1]
            }}
          >
            {projects.map((project, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-full md:w-1/2 lg:w-1/3"
              >
                <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg">
                  {/* Top Section - Category and Arrow */}
                  <div className="p-6 pb-4 flex items-start justify-between">
                    <div className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg">
                      {project.category}
                    </div>
                    <motion.div
                      className="w-12 h-12 border-2 border-[#57a8bd] rounded-full flex items-center justify-center cursor-pointer"
                      whileHover={{ scale: 1.1, rotate: 45 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <ArrowUpRight className="w-5 h-5 text-[#57a8bd]" />
                    </motion.div>
                  </div>

                  {/* Title */}
                  <div className="px-6 pb-6">
                    <h3 className="text-xl lg:text-2xl font-bold text-gray-900">
                      {project.title}
                    </h3>
                  </div>

                  {/* Image */}
                  <div className="relative h-80 overflow-hidden rounded-b-2xl">
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.6 }}
                    />
                    
                    {/* Completion Badge */}
                    {project.completion && (
                      <div className="absolute bottom-6 right-6 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-xl">
                        <span className="text-gray-900 font-bold text-sm">
                          {project.completion}%
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}