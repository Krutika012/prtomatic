"use client";

import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TestimonialsSection() {

  const testimonials = [
    {
      name: "Thomas Miller",
      role: "Legacy Applications Technician",
      content: "Outstanding work! They delivered exactly what we needed and exceeded our expectations. The team is professional and responsive.",
      rating: 5,
    },
    {
      name: "Sarah Johnson",
      role: "CEO, TechStart Inc.",
      content: "Outstanding work! They delivered exactly what we needed and exceeded our expectations. The team is professional and responsive.",
      rating: 5,
    },
    {
      name: "Teri Ruecker",
      role: "Senior Security Specialist",
      content: "The best development team we've worked with. They understood our vision and brought it to life beautifully.",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Founder, Digital Solutions",
      content: "Fast, reliable, and creative. Our new platform has increased user engagement by 300%. Highly recommended!",
      rating: 5,
    },
    {
      name: "Margarita Jerde",
      role: "Investor Paradigm Liaison",
      content: "Exceptional attention to detail and innovative solutions. They transformed our entire digital infrastructure.",
      rating: 5,
    },
    {
      name: "Virgil Greenholt",
      role: "Chief Usability Engineer",
      content: "Professional, efficient, and results-driven. Our collaboration exceeded all expectations.",
      rating: 5,
    },
  ];


  return (
    <section className="relative py-20 px-4 w-full bg-white overflow-hidden">
      {/* Animated Gradient Waves */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-0 left-0 w-full h-full"
          animate={{
            background: [
              "radial-gradient(circle at 20% 30%, rgba(87, 168, 189, 0.1) 0%, transparent 50%)",
              "radial-gradient(circle at 80% 70%, rgba(6, 182, 212, 0.15) 0%, transparent 50%)",
              "radial-gradient(circle at 50% 50%, rgba(87, 168, 189, 0.1) 0%, transparent 50%)",
              "radial-gradient(circle at 20% 30%, rgba(87, 168, 189, 0.1) 0%, transparent 50%)",
            ],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Floating Blob Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute w-96 h-96 rounded-full bg-gradient-to-br from-[#57a8bd]/20 to-cyan-500/20 blur-3xl"
          style={{ top: "10%", left: "10%" }}
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute w-80 h-80 rounded-full bg-gradient-to-br from-cyan-400/20 to-blue-500/20 blur-3xl"
          style={{ bottom: "10%", right: "10%" }}
          animate={{
            x: [0, -40, 0],
            y: [0, -50, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
      </div>

      {/* Tech Grid Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg width="100%" height="100%" className="text-[#57a8bd]/30">
          <defs>
            <pattern id="tech-grid-testimonials" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#tech-grid-testimonials)"/>
        </svg>
      </div>

      {/* Code Brackets Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none font-mono text-6xl text-[#57a8bd]/20 overflow-hidden">
        {['{', '}', '<', '>', '[', ']', '(', ')', ';', '='].map((char, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3,
            }}
          >
            {char}
          </motion.div>
        ))}
      </div>

      {/* Circuit Board Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-10">
        <defs>
          <linearGradient id="circuitGradientTestimonials" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#57a8bd" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.4" />
          </linearGradient>
        </defs>
        
        {/* Horizontal Circuit Lines */}
        <motion.line
          x1="0"
          y1="25%"
          x2="100%"
          y2="25%"
          stroke="url(#circuitGradientTestimonials)"
          strokeWidth="1.5"
          strokeDasharray="8 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.3 }}
          transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
        />
        <motion.line
          x1="0"
          y1="75%"
          x2="100%"
          y2="75%"
          stroke="url(#circuitGradientTestimonials)"
          strokeWidth="1.5"
          strokeDasharray="8 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.3 }}
          transition={{ duration: 2.5, repeat: Infinity, repeatType: "reverse", delay: 0.5 }}
        />
        
        {/* Vertical Circuit Lines */}
        <motion.line
          x1="20%"
          y1="0"
          x2="20%"
          y2="100%"
          stroke="url(#circuitGradientTestimonials)"
          strokeWidth="1.5"
          strokeDasharray="8 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.2 }}
          transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
        />
        <motion.line
          x1="80%"
          y1="0"
          x2="80%"
          y2="100%"
          stroke="url(#circuitGradientTestimonials)"
          strokeWidth="1.5"
          strokeDasharray="8 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.2 }}
          transition={{ duration: 3.5, repeat: Infinity, repeatType: "reverse", delay: 1 }}
        />
        
        {/* Circuit Nodes */}
        <circle cx="20%" cy="25%" r="4" fill="#57a8bd" opacity="0.3">
          <animate attributeName="opacity" values="0.3;0.6;0.3" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="80%" cy="75%" r="4" fill="#06b6d4" opacity="0.3">
          <animate attributeName="opacity" values="0.3;0.6;0.3" dur="2.5s" repeatCount="indefinite" />
        </circle>
      </svg>

      {/* Main Content */}
      <div className="relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-12">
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
              TESTIMONIALS
            </span>
          </motion.div>
          <motion.h2 
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            What Our{" "}
            <span className="bg-gradient-to-r from-[#57a8bd] via-cyan-400 to-blue-500 text-transparent bg-clip-text">
              Clients Say
            </span>
          </motion.h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Don't just take our word for it - hear from satisfied clients who have transformed their businesses with us.
          </p>
          <button className="mt-2 px-8 py-3 rounded-full bg-gradient-to-r from-[#57a8bd] to-cyan-600 text-white font-semibold shadow-lg hover:shadow-xl transition duration-300 hover:scale-105">
            Get Started
          </button>
        </div>

        {/* Continuous Auto-scrolling Testimonials */}
        <motion.div 
          className="relative w-full overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <motion.div
            className="flex pb-20"
            animate={{
              x: ["0%", "-100%"],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {[...testimonials, ...testimonials].map((testimonial, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-[80vw] md:w-[30vw] px-6"
              >
                <div className="bg-white/90 backdrop-blur-sm p-6 rounded-2xl h-full shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-[#57a8bd]/20 hover:border-[#57a8bd]/50">
                  {testimonial.rating > 0 && (
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-cyan-400 text-cyan-400" />
                      ))}
                    </div>
                  )}
                  <blockquote className="text-lg italic text-gray-800 mb-6 leading-relaxed">
                    "{testimonial.content}"
                  </blockquote>
                  <div className="font-bold text-gray-900 text-lg">
                    {testimonial.name}
                  </div>
                  <div className="text-gray-600">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
