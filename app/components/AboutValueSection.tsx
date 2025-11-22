"use client";

import { motion } from "framer-motion";
import { Users, Eye, Target } from "lucide-react";

export default function AboutValueSection() {
  const features = [
    {
      icon: Users,
      title: "Who We Are",
      description: "Our experienced team of 25+ developers specializes in custom web and mobile app development, product engineering, staff augmentation, and digital transformation.",
      color: "#57a8bd",
      bgColor: "bg-[#57a8bd]/10",
      borderColor: "border-[#57a8bd]/30",
    },
    {
      icon: Eye,
      title: "Our Vision",
      description: "To empower businesses worldwide with cutting-edge technology solutions that foster innovation, enhance efficiency, and drive sustainable growth.",
      color: "#06b6d4",
      bgColor: "bg-cyan-500/10",
      borderColor: "border-cyan-500/30",
    },
    {
      icon: Target,
      title: "Our Mission",
      description: "We are dedicated to delivering exceptional digital experiences, building robust and scalable applications, and partnering closely with clients to solve their real-world business challenges.",
      color: "#3b82f6",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/30",
    },
  ];

  return (
    <section className="relative py-20 bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 overflow-hidden">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" className="text-gray-600">
          <defs>
            <pattern id="grid-pattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-pattern)"/>
        </svg>
      </div>

      {/* Glowing Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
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
              repeat: Infinity as any,
              ease: "easeInOut",
            }}
          >
            <span className="px-4 py-2 bg-[#57a8bd]/10 border border-[#57a8bd]/30 rounded-full text-[#57a8bd] text-sm font-semibold tracking-wider">
              COMPANY OVERVIEW
            </span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Company <span className="bg-gradient-to-r from-[#57a8bd] via-cyan-400 to-blue-500 text-transparent bg-clip-text">Overview</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Building your success through digital innovation
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                className="relative text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                {/* Icon */}
                <div className="relative mb-6 flex justify-center">
                  <div 
                    className={`relative ${feature.bgColor} ${feature.borderColor} border-2 rounded-2xl p-6`}
                    style={{
                      clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
                      width: '80px',
                      height: '80px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Icon 
                      className="w-10 h-10" 
                      style={{ color: feature.color }}
                      strokeWidth={1.5}
                    />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
