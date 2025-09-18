"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Smartphone } from "lucide-react";

export function AppShowcaseSection() {
  return (
    <section className="relative py-20 bg-gradient-to-br from-emerald-600 via-green-600 to-emerald-700 overflow-hidden">
      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Phone Mockup */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex justify-center lg:justify-end"
          >
            <motion.div
              whileHover={{ 
                rotateY: 5, 
                rotateX: 5,
                scale: 1.05 
              }}
              transition={{ type: "spring", stiffness: 300 }}
              className="relative perspective-1000"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="w-80 h-[600px] bg-gray-900 rounded-[3rem] border-8 border-gray-800 shadow-2xl relative overflow-hidden">
                {/* Screen */}
                <div className="absolute inset-4 bg-black rounded-[2rem] overflow-hidden">
                  {/* Status Bar */}
                  <div className="h-8 bg-gray-900 flex items-center justify-between px-4">
                    <div className="text-white text-xs font-medium">9:41</div>
                    <div className="text-white text-xs">100%</div>
                  </div>
                  
                  {/* App Content */}
                  <div className="p-4 space-y-4 bg-gradient-to-b from-gray-900 to-black">
                    <div className="text-center mb-6">
                      <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl mx-auto mb-2 flex items-center justify-center">
                        <span className="text-white font-bold text-xl">B</span>
                      </div>
                      <h3 className="text-white font-bold">BeFree</h3>
                    </div>
                    
                    {/* Mock Event Cards */}
                    {[1, 2, 3].map((i) => (
                      <motion.div
                        key={i}
                        animate={{ y: [0, -2, 0] }}
                        transition={{
                          duration: 2,
                          delay: i * 0.2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                        className="bg-gray-800 rounded-xl p-3"
                      >
                        <div className="w-full h-20 bg-gradient-to-r from-emerald-500/20 to-green-600/20 rounded-lg mb-2"></div>
                        <div className="h-2 bg-white/80 rounded mb-1"></div>
                        <div className="h-2 bg-white/40 rounded w-2/3"></div>
                      </motion.div>
                    ))}
                  </div>
                </div>
                
                {/* Home Indicator */}
                <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white/30 rounded-full"></div>
              </div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-white"
          >
            <motion.h2
              className="text-4xl md:text-6xl font-bold mb-6"
              style={{
                textShadow: "0 0 20px rgba(255,255,255,0.5)"
              }}
            >
              Your Scene,
              <br />
              <span className="relative">
                Your Pocket!
                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0 bg-white/10 blur-xl -z-10"
                />
              </span>
            </motion.h2>
            
            <p className="text-lg md:text-xl text-emerald-100 mb-8 leading-relaxed">
              Take BeFree with you wherever you go. Discover events on the move, 
              connect instantly with your community, and never miss out on the experiences that matter most.
            </p>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                className="bg-white text-emerald-600 hover:bg-emerald-50 px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 hover:shadow-lg"
              >
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="mr-2"
                >
                  📱
                </motion.div>
                Download App
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}