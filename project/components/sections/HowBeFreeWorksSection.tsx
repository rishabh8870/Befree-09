"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HowBeFreeWorksSection() {
  return (
    <section className="relative py-20 bg-black overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-white"
          >
            <motion.h2
              className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-emerald-400 to-green-500 bg-clip-text text-transparent"
            >
              How BeFree Works?
            </motion.h2>
            
            <motion.div
              className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-green-500 mb-8"
              initial={{ width: 0 }}
              whileInView={{ width: 96 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            />
            
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Discover how BeFree connects communities and creates unforgettable experiences. 
              From finding events to building lasting relationships, see how our platform 
              transforms the way you connect with like-minded people in your area.
            </p>

            <motion.div
              className="space-y-4 mb-8"
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              {[
                "🔍 Discover events and meetups near you",
                "🤝 Connect with passionate communities",
                "📅 Create and organize your own events",
                "💬 Chat and network with attendees",
                "⭐ Share experiences and build memories"
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-3 text-gray-300"
                >
                  <span className="text-emerald-400">✓</span>
                  <span>{feature}</span>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              viewport={{ once: true }}
            >
              <Button
                className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/25"
              >
                Get Started
              </Button>
            </motion.div>
          </motion.div>

          {/* Video/Phone Mockup */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex justify-center lg:justify-start"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="relative"
            >
              {/* Video Container with Phone Frame */}
              <div className="relative w-80 h-96 bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 rounded-3xl p-6 shadow-2xl">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">📍</span>
                    </div>
                    <span className="text-white font-semibold">Explore Nearby Activities</span>
                  </div>
                  <div className="text-white">⋯</div>
                </div>

                {/* Title */}
                <h3 className="text-white text-xl font-bold mb-2">How BeFree Works?</h3>
                <p className="text-white/80 text-sm mb-6">Checkout the activities around</p>

                {/* Phone Mockup */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="relative w-48 h-80 bg-white rounded-2xl mx-auto shadow-xl overflow-hidden"
                >
                  {/* Phone Screen */}
                  <div className="absolute inset-2 bg-gray-100 rounded-xl overflow-hidden">
                    {/* Status Bar */}
                    <div className="h-6 bg-white flex items-center justify-between px-3 text-xs">
                      <span>9:41</span>
                      <span>100%</span>
                    </div>
                    
                    {/* Map Area */}
                    <div className="h-32 bg-gradient-to-br from-green-200 to-blue-200 relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                          <Play className="w-4 h-4 text-white fill-white" />
                        </div>
                      </div>
                    </div>
                    
                    {/* Event Cards */}
                    <div className="p-3 space-y-2">
                      {[1, 2].map((i) => (
                        <motion.div
                          key={i}
                          animate={{ x: [0, 2, 0] }}
                          transition={{
                            duration: 2,
                            delay: i * 0.3,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                          className="bg-white rounded-lg p-2 shadow-sm border"
                        >
                          <div className="flex space-x-2">
                            <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-lg"></div>
                            <div className="flex-1">
                              <div className="h-2 bg-gray-300 rounded mb-1"></div>
                              <div className="h-2 bg-gray-200 rounded w-2/3"></div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}