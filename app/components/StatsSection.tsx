"use client";

import { motion } from "framer-motion";
import { Globe, Code, Zap, Users } from "lucide-react";

export default function StatsSection() {
  const stats = [
    {
      icon: Globe,
      number: "80+",
      label: "Global Clients",
      description: "Rapid Deployment"
    },
    {
      icon: Code,
      number: "50+",
      label: "Applications Delivered",
      description: "UX-First Development"
    },
    {
      icon: Zap,
      number: "6+",
      label: "Years in Business",
      description: "Robust Security"
    },
    {
      icon: Users,
      number: "50+",
      label: "Resources Deployed",
      description: "Diverse Expertise"
    }
  ];

  return (
    <section className="relative py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#57a8bd]/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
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
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <span className="px-4 py-2 bg-[#57a8bd]/10 border border-[#57a8bd]/30 rounded-full text-[#57a8bd] text-sm font-semibold tracking-wider">
              WHY CHOOSE US
            </span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Why Work <span className="bg-gradient-to-r from-[#57a8bd] via-cyan-400 to-blue-500 text-transparent bg-clip-text">With Us</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Proven track record of delivering exceptional results
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl p-8 border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#57a8bd] to-cyan-600 rounded-xl flex items-center justify-center mb-6">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#57a8bd] to-cyan-400 mb-2">
                  {stat.number}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{stat.label}</h3>
                <p className="text-cyan-300 text-sm">{stat.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

