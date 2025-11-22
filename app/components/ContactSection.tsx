"use client";

import { useState } from 'react';
import { ArrowRight, Mail, Phone, MapPin, Send, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ContactSection() {
  const [focusedField, setFocusedField] = useState<string | null>(null);

  return (
    <div className="w-full min-h-screen relative overflow-hidden py-16 px-4 bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')"
          }}
        ></div>
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900/90 via-slate-900/85 to-gray-900/90"></div>
      </div>

      {/* Dark Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#57a8bd]/10 via-slate-900/50 to-cyan-900/10"></div>
      {/* Tech Grid Lines */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" className="text-[#57a8bd]/30">
          <defs>
            <pattern id="tech-grid-contact" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#tech-grid-contact)"/>
        </svg>
      </div>

      {/* Circuit Board Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-15">
        <defs>
          <linearGradient id="circuitGradientContact" x1="0%" y1="0%" x2="100%" y2="100%">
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
          stroke="url(#circuitGradientContact)"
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
          stroke="url(#circuitGradientContact)"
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
          stroke="url(#circuitGradientContact)"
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
          stroke="url(#circuitGradientContact)"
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
          stroke="url(#circuitGradientContact)"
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
          stroke="url(#circuitGradientContact)"
          strokeWidth="2"
          strokeDasharray="10 5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, delay: 0.8, ease: "easeInOut" }}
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
      <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
        {/* Code Snippets */}
        <div className="absolute bottom-20 right-10 font-mono text-xs text-[#57a8bd]">
          <div className="mb-2">const contact = {'{'}</div>
          <div className="ml-4">email: "...",</div>
          <div className="ml-4">phone: "...",</div>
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
        <div className="text-center mb-12">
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
              GET IN TOUCH
            </span>
          </motion.div>
          <motion.h2 
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Let's Build{" "}
            <span className="bg-gradient-to-r from-[#57a8bd] via-cyan-400 to-blue-500 text-transparent bg-clip-text">
              Together
            </span>
          </motion.h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Ready to start your project? Get in touch with us today
          </p>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ready to start your project? Get in touch and let's discuss your ideas
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Creative Contact Form */}
          <motion.div 
            className="relative group"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Glow effect */}
            <div className="absolute -inset-4 bg-gradient-to-br from-[#57a8bd]/20 to-cyan-500/20 opacity-0 group-hover:opacity-50 blur-2xl rounded-3xl transition-opacity duration-500"></div>
            
            <div className="relative bg-gray-800/50 backdrop-blur-xl border border-[#57a8bd]/30 rounded-3xl p-10 transform transition-all duration-500 group-hover:border-cyan-400/50 group-hover:shadow-2xl shadow-lg">
              <motion.h3 
                className="text-2xl font-black text-white mb-8 flex items-center gap-3"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <span className="bg-gradient-to-r from-[#57a8bd] to-cyan-400 text-transparent bg-clip-text">
                  Send us a message
                </span>
                <Send className="w-6 h-6 text-cyan-400 animate-pulse" />
              </motion.h3>
              
              <form className="space-y-6">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Your Name"
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full px-6 py-4 bg-gray-900/50 border-2 rounded-xl text-white placeholder-gray-400 focus:outline-none transition-all duration-300 ${
                      focusedField === 'name' 
                        ? 'border-cyan-400 bg-gray-800/70 shadow-lg shadow-cyan-400/20' 
                        : 'border-[#57a8bd]/30 hover:border-[#57a8bd]/50'
                    }`}
                  />
                  {focusedField === 'name' && (
                    <div className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-[#57a8bd] to-cyan-400 rounded-full animate-pulse"></div>
                  )}
                </div>
                
                <div className="relative">
                  <input
                    type="email"
                    placeholder="Your Email"
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full px-6 py-4 bg-gray-900/50 border-2 rounded-xl text-white placeholder-gray-400 focus:outline-none transition-all duration-300 ${
                      focusedField === 'email' 
                        ? 'border-cyan-400 bg-gray-800/70 shadow-lg shadow-cyan-400/20' 
                        : 'border-[#57a8bd]/30 hover:border-[#57a8bd]/50'
                    }`}
                  />
                  {focusedField === 'email' && (
                    <div className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-[#57a8bd] to-cyan-400 rounded-full animate-pulse"></div>
                  )}
                </div>
                
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Subject"
                    onFocus={() => setFocusedField('subject')}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full px-6 py-4 bg-gray-900/50 border-2 rounded-xl text-white placeholder-gray-400 focus:outline-none transition-all duration-300 ${
                      focusedField === 'subject' 
                        ? 'border-cyan-400 bg-gray-800/70 shadow-lg shadow-cyan-400/20' 
                        : 'border-[#57a8bd]/30 hover:border-[#57a8bd]/50'
                    }`}
                  />
                  {focusedField === 'subject' && (
                    <div className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-[#57a8bd] to-cyan-400 rounded-full animate-pulse"></div>
                  )}
                </div>
                
                <div className="relative">
                  <textarea
                    rows={6}
                    placeholder="Your Message"
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full px-6 py-4 bg-gray-900/50 border-2 rounded-xl text-white placeholder-gray-400 focus:outline-none resize-none transition-all duration-300 ${
                      focusedField === 'message' 
                        ? 'border-cyan-400 bg-gray-800/70 shadow-lg shadow-cyan-400/20' 
                        : 'border-[#57a8bd]/30 hover:border-[#57a8bd]/50'
                    }`}
                  ></textarea>
                  {focusedField === 'message' && (
                    <div className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-[#57a8bd] to-cyan-400 rounded-full animate-pulse"></div>
                  )}
                </div>
                
                {/* Consent Checkbox */}
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="consent"
                    required
                    className="mt-1 w-5 h-5 rounded border-2 border-[#57a8bd]/30 bg-gray-900/50 text-cyan-400 focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-gray-800 cursor-pointer transition-all duration-300 checked:bg-cyan-400 checked:border-cyan-400"
                  />
                  <label htmlFor="consent" className="text-gray-300 text-sm leading-relaxed cursor-pointer">
                    I agree to the{' '}
                    <a href="#" className="text-cyan-400 hover:text-cyan-300 underline transition-colors">
                      Privacy Policy
                    </a>
                    {' '}and consent to being contacted by Pritomatic Technologies regarding my inquiry.
                  </label>
                </div>
                
                <button
                  type="submit"
                  className="group w-full px-8 py-5 bg-gradient-to-r from-[#57a8bd] via-cyan-500 to-cyan-600 text-white font-bold rounded-xl hover:shadow-2xl hover:shadow-cyan-500/50 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3 text-lg"
                >
                  <span>Send Message</span>
                  <Send className="w-5 h-5 group-hover:translate-x-2 group-hover:-translate-y-1 transition-transform" />
                </button>
                </form>
              </div>
            </motion.div>

          {/* Creative Contact Info */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div>
              <motion.h3 
                className="text-2xl font-black text-white mb-4"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                Contact{" "}
                <span className="bg-gradient-to-r from-[#57a8bd] to-cyan-400 text-transparent bg-clip-text">
                  Information
                </span>
              </motion.h3>
              <p className="text-gray-300 text-lg">
                We're here to help! Reach out through any of these channels.
              </p>
            </div>

            <div className="space-y-6">
              {/* Email */}
              <div className="group relative">
                <div className="absolute -inset-2 bg-gradient-to-br from-[#57a8bd]/20 to-cyan-600/20 opacity-0 group-hover:opacity-50 blur-xl rounded-2xl transition-opacity duration-500"></div>
                <div className="relative flex items-center gap-6 p-6 bg-gray-800/50 backdrop-blur-xl border border-[#57a8bd]/30 rounded-2xl transform transition-all duration-500 group-hover:border-cyan-400/50 group-hover:scale-105 group-hover:shadow-xl shadow-lg">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#57a8bd] to-cyan-600 rounded-xl flex items-center justify-center transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-500 shadow-lg">
                    <Mail className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg mb-1">Email</h4>
                    <p className="text-gray-300 group-hover:text-cyan-400 transition-colors">info@pritamgroup.com</p>
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="group relative">
                <div className="absolute -inset-2 bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 opacity-0 group-hover:opacity-50 blur-xl rounded-2xl transition-opacity duration-500"></div>
                <div className="relative flex items-center gap-6 p-6 bg-gray-800/50 backdrop-blur-xl border border-[#57a8bd]/30 rounded-2xl transform transition-all duration-500 group-hover:border-cyan-400/50 group-hover:scale-105 group-hover:shadow-xl shadow-lg">
                  <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl flex items-center justify-center transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-500 shadow-lg">
                    <Phone className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg mb-1">Phone</h4>
                    <p className="text-gray-300 group-hover:text-cyan-400 transition-colors">+91 96079200001</p>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="group relative">
                <div className="absolute -inset-2 bg-gradient-to-br from-[#57a8bd]/20 to-cyan-600/20 opacity-0 group-hover:opacity-50 blur-xl rounded-2xl transition-opacity duration-500"></div>
                <div className="relative flex items-center gap-6 p-6 bg-gray-800/50 backdrop-blur-xl border border-[#57a8bd]/30 rounded-2xl transform transition-all duration-500 group-hover:border-cyan-400/50 group-hover:scale-105 group-hover:shadow-xl shadow-lg">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#57a8bd] to-cyan-600 rounded-xl flex items-center justify-center transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-500 shadow-lg">
                    <MapPin className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg mb-1">Location</h4>
                    <p className="text-gray-300 group-hover:text-cyan-400 transition-colors">Pune, Maharashtra, India</p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-8">
              <button className="group w-full px-8 py-5 border-2 border-cyan-400 text-cyan-400 font-bold rounded-xl hover:bg-cyan-400/20 hover:shadow-2xl hover:shadow-cyan-400/50 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3 text-lg">
                <span>Schedule a Call</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
