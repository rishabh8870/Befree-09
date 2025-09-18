"use client";

import { motion } from "framer-motion";
import { features, statistics } from "@/lib/data";
import { Users, Calendar, Heart } from "lucide-react";
import { useEffect, useState } from "react";

const iconMap = {
  Users: Users,
  Calendar: Calendar,
  Heart: Heart,
};

export function AboutSection() {
  return (
    <section className="relative py-20 bg-black overflow-hidden">
      {/* Floating Orbs */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            x: [0, 120, 0],
            y: [0, -80, 0],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-16 left-20 w-40 h-40 bg-gradient-to-r from-emerald-500/15 to-green-600/15 rounded-full blur-xl"
        />
        <motion.div
          animate={{
            x: [0, -90, 0],
            y: [0, 60, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute bottom-32 right-16 w-32 h-32 bg-gradient-to-r from-purple-500/15 to-pink-600/15 rounded-full blur-xl"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            ✨ <span className="bg-gradient-to-r from-emerald-400 to-green-500 bg-clip-text text-transparent">About BeFree</span>
          </h2>
          <motion.div
            className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-green-500 mx-auto mb-6"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          />
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            BeFree is more than a platform—it's a community where connections happen, experiences are shared, and memories are made.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => {
            const IconComponent = iconMap[feature.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={feature.id}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center hover:border-emerald-500/50 transition-all duration-300 hover:bg-gradient-to-br hover:from-gray-900 hover:to-gray-800 hover:shadow-lg hover:shadow-emerald-500/10">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-emerald-500 to-green-600 rounded-full flex items-center justify-center"
                  >
                    <IconComponent className="w-8 h-8 text-white" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Statistics */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {statistics.map((stat, index) => (
            <div key={stat.id} className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <CountUp
                  end={stat.value}
                  className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-400 to-green-500 bg-clip-text text-transparent"
                />
                <p className="text-gray-400 mt-2 text-sm md:text-base">{stat.label}</p>
              </motion.div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function CountUp({ end, className }: { end: string; className: string }) {
  const [count, setCount] = useState("0");
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (!hasAnimated) return;

    // Extract number from string like "10K+" -> "10"
    const numericValue = parseInt(end.replace(/[^\d]/g, ''));
    const suffix = end.replace(/[\d]/g, '');
    
    let start = 0;
    const duration = 2000;
    const increment = numericValue / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= numericValue) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start) + suffix);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end, hasAnimated]);

  return (
    <motion.div
      className={className}
      onViewportEnter={() => setHasAnimated(true)}
      viewport={{ once: true }}
    >
      {count}
    </motion.div>
  );
}