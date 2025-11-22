"use client";

import { motion } from "framer-motion";
import { Clock, Users, Shield, Handshake, Zap } from "lucide-react";

export default function CoreStrengthsSection() {
  const strengths = [
    {
      icon: Clock,
      title: "Rapid Deployment",
      description: "Experience speedy onboarding and resource deployment within 24-48 hours, getting your projects started quickly.",
      color: "from-[#57a8bd] to-cyan-600",
      particles: 12,
    },
    {
      icon: Users,
      title: "UX-First Development",
      description: "Our UX-first development process ensures intuitive user experiences with continuous client involvement.",
      color: "from-cyan-500 to-blue-600",
      particles: 15,
    },
    {
      icon: Shield,
      title: "Diverse Expertise",
      description: "Benefit from our in-house talent pool, boasting expertise across a wide range of diverse technologies.",
      color: "from-[#57a8bd] to-teal-700",
      particles: 10,
    },
    {
      icon: Zap,
      title: "Robust Security",
      description: "Rest assured with ISO-grade data security and comprehensive IP protection for all your projects.",
      color: "from-blue-500 to-cyan-600",
      particles: 14,
    },
    {
      icon: Handshake,
      title: "Partnership Approach",
      description: "We believe in building long-term partnerships, working closely with clients for sustained success.",
      color: "from-cyan-600 to-[#57a8bd]",
      particles: 13,
    }
  ];

  return (
    <section className="relative py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 overflow-hidden">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(87, 168, 189, 0.3) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(87, 168, 189, 0.3) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }} />
      </div>

      {/* Glowing Orbs */}
      <motion.div
        className="absolute top-20 left-10 w-96 h-96 bg-[#57a8bd] rounded-full blur-3xl opacity-20"
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-80 h-80 bg-cyan-500 rounded-full blur-3xl opacity-20"
        animate={{
          x: [0, -80, 0],
          y: [0, -60, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <motion.div
          className="text-center mb-20"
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
              WHAT SETS US APART
            </span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Our Core <span className="bg-gradient-to-r from-[#57a8bd] via-cyan-400 to-blue-500 text-transparent bg-clip-text">Strengths</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Cutting-edge solutions powered by innovation and expertise
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {strengths.map((strength, index) => {
            const Icon = strength.icon;
            return (
              <motion.div
                key={index}
                className="group relative"
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
              >
                {/* Hexagon-inspired container */}
                <motion.div 
                  className="relative h-full backdrop-blur-sm rounded-3xl p-8 overflow-hidden transition-all duration-500"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 + 0.2 }}
                >
                  
                  {/* Animated corner accents */}
                  <motion.div
                    className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#57a8bd]/20 to-transparent"
                    style={{ clipPath: "polygon(100% 0, 0 0, 100% 100%)" }}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: [0.3, 0.6, 0.3], scale: 1 }}
                    viewport={{ once: true }}
                    animate={{
                      opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.2,
                    }}
                  />
                  
                  {/* Floating particles */}
                  <div className="absolute inset-0 overflow-hidden">
                    {[...Array(strength.particles)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-[#57a8bd] rounded-full"
                        initial={{
                          x: Math.random() * 300,
                          y: Math.random() * 300,
                          opacity: 0,
                        }}
                        whileInView={{
                          y: [null, -20, -40],
                          opacity: [0, 0.6, 0],
                        }}
                        viewport={{ once: true }}
                        animate={{
                          y: [null, -20, -40],
                          opacity: [0, 0.6, 0],
                        }}
                        transition={{
                          duration: 2 + Math.random() * 2,
                          repeat: Infinity,
                          delay: Math.random() * 2,
                          ease: "easeOut",
                        }}
                      />
                    ))}
                  </div>

                  {/* Icon */}
                  <div
                    className={`relative w-20 h-20 rounded-2xl bg-gradient-to-br ${strength.color} flex items-center justify-center mb-6 overflow-hidden`}
                  >
                    <Icon className="w-10 h-10 text-white relative z-10" />
                  </div>

                  {/* Content */}
                  <motion.h3 
                    className="text-2xl font-bold text-white mb-4 group-hover:text-[#57a8bd] transition-colors duration-300"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.15 + 0.4 }}
                  >
                    {strength.title}
                  </motion.h3>
                  <motion.p 
                    className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.15 + 0.5 }}
                  >
                    {strength.description}
                  </motion.p>

                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Circuit pattern decoration */}
        <div className="absolute top-1/2 left-0 w-64 h-64 opacity-10 pointer-events-none">
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <motion.path
              d="M 10 10 L 50 10 L 50 50 L 90 50 L 90 90 L 130 90"
              stroke="#57a8bd"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
          </svg>
        </div>
      </div>
    </section>
  );
}