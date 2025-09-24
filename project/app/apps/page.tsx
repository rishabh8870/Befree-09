"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/sections/Header";
import { FloatingDockNav, FloatingDockMobileNav } from "@/components/sections/FloatingDockNav";
import { Footer } from "@/components/sections/Footer";
import { Button } from "@/components/ui/button";
import { Play, Apple, Smartphone } from "lucide-react";
import Image from "next/image";

const testimonials = [
  "Lorem ipsum dolor sit amet consectetur. Aliquam aliquet nec risus pellentesque egestas lacus ac.",
  "Sit non egestas tellus odio pulvinar eget ut velit adipiscing.",
  "Lectus quis eros accumsan velit amet placerat sit duis. Elit lectus fermentum in cursus enim magna eget."
];

const galleryImages = [
  {
    id: 1,
    url: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400",
    alt: "Coffee and flowers"
  },
  {
    id: 2,
    url: "https://images.pexels.com/photos/1323550/pexels-photo-1323550.jpeg?auto=compress&cs=tinysrgb&w=400",
    alt: "Dark leaves"
  },
  {
    id: 3,
    url: "https://images.pexels.com/photos/1366630/pexels-photo-1366630.jpeg?auto=compress&cs=tinysrgb&w=400",
    alt: "Mountain landscape"
  },
  {
    id: 4,
    url: "https://images.pexels.com/photos/1366957/pexels-photo-1366957.jpeg?auto=compress&cs=tinysrgb&w=400",
    alt: "Green leaf"
  },
  {
    id: 5,
    url: "https://images.pexels.com/photos/1761279/pexels-photo-1761279.jpeg?auto=compress&cs=tinysrgb&w=400",
    alt: "Minimalist setup"
  }
];

export default function AppsPage() {
  const [selectedLayer, setSelectedLayer] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    const scrollWidth = scrollContainer.scrollWidth;
    const clientWidth = scrollContainer.clientWidth;
    const maxScroll = scrollWidth - clientWidth;
    
    let scrollPosition = 0;
    const scrollSpeed = 1; // pixels per interval
    const scrollInterval = 30; // milliseconds

    const autoScroll = setInterval(() => {
      scrollPosition += scrollSpeed;
      
      // Reset to beginning when reaching the end
      if (scrollPosition >= maxScroll) {
        scrollPosition = 0;
      }
      
      scrollContainer.scrollTo({
        left: scrollPosition,
        behavior: 'smooth'
      });
    }, scrollInterval);

    // Pause auto-scroll on hover
    const handleMouseEnter = () => clearInterval(autoScroll);
    const handleMouseLeave = () => {
      // Restart auto-scroll when mouse leaves
      const newAutoScroll = setInterval(() => {
        scrollPosition += scrollSpeed;
        
        if (scrollPosition >= maxScroll) {
          scrollPosition = 0;
        }
        
        scrollContainer.scrollTo({
          left: scrollPosition,
          behavior: 'smooth'
        });
      }, scrollInterval);
      
      return () => clearInterval(newAutoScroll);
    };

    scrollContainer.addEventListener('mouseenter', handleMouseEnter);
    scrollContainer.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      clearInterval(autoScroll);
      scrollContainer.removeEventListener('mouseenter', handleMouseEnter);
      scrollContainer.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className="bg-black text-white min-h-screen">
      <Header />
      <FloatingDockNav />
      <FloatingDockMobileNav />
      
      <main className="pt-16">
        {/* Main Content Section */}
        <section className="py-12 md:py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
              
              {/* Left Side - App Download */}
              <motion.div
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="space-y-6 md:space-y-8 order-2 lg:order-1"
              >
                <div>
                  <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 text-center lg:text-left">
                    <span className="text-emerald-400">Be connected with</span>
                    <br />
                    <span className="text-white">BeFree</span>
                  </h1>
                </div>

                {/* Download Buttons */}
                <div className="space-y-3 md:space-y-4 flex flex-col items-center lg:items-start">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-3 bg-gray-800 hover:bg-gray-700 rounded-lg px-4 md:px-6 py-3 md:py-4 transition-all duration-300 w-full max-w-xs"
                  >
                    <Play className="w-6 md:w-8 h-6 md:h-8 text-emerald-400" />
                    <div className="text-left">
                      <div className="text-xs md:text-sm text-gray-400">GET IT ON</div>
                      <div className="text-base md:text-lg font-semibold">Google Play</div>
                    </div>
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-3 bg-gray-800 hover:bg-gray-700 rounded-lg px-4 md:px-6 py-3 md:py-4 transition-all duration-300 w-full max-w-xs"
                  >
                    <Apple className="w-6 md:w-8 h-6 md:h-8 text-emerald-400" />
                    <div className="text-left">
                      <div className="text-xs md:text-sm text-gray-400">Download on the</div>
                      <div className="text-base md:text-lg font-semibold">App Store</div>
                    </div>
                  </motion.button>
                </div>

                {/* Phone Mockup */}
                <motion.div
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="relative flex justify-center lg:justify-start"
                >
                  <div className="w-48 md:w-64 h-72 md:h-96 bg-gray-300 rounded-3xl relative overflow-hidden shadow-2xl">
        
                    <div className="absolute inset-4 bg-gray-100 rounded-2xl overflow-hidden">
         
                      <div className="h-full bg-gradient-to-b from-gray-300 to-gray-400 relative">
                        <Image
                          src="https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&w=400"
                          alt="Mountain landscape"
                          fill
                          className="object-cover opacity-60"
                        />
                        
                    
                        <motion.div
                          animate={selectedLayer ? { scale: 1.1 } : { scale: 1 }}
                          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                        >
                          <div className="border-2 border-blue-400 border-dashed rounded-lg p-4 md:p-8 bg-white/80 backdrop-blur-sm">
                            <div className="text-center">
                              <div className="text-gray-600 text-xs md:text-sm mb-1 md:mb-2">Select a layer</div>
                              <div className="text-lg md:text-2xl font-bold text-gray-800">375×812</div>
                              <div className="w-3 md:w-4 h-3 md:h-4 bg-gray-400 rounded-full mx-auto mt-1 md:mt-2"></div>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

         
              <motion.div
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="space-y-6 md:space-y-8 order-1 lg:order-2"
              >
                <div>
                  <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 md:mb-8 text-center lg:text-left">
                    <span className="text-emerald-400">What other says:</span>
                  </h2>
                  
                 
                  <div className="space-y-4 md:space-y-6">
                    {testimonials.map((testimonial, index) => (
                      <motion.div
                        key={index}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                        className="flex items-start space-x-3"
                      >
                        <div className="w-2 h-2 bg-emerald-400 rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-sm md:text-base text-gray-300 leading-relaxed">{testimonial}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

              
                <motion.div
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="relative"
                >
                  <div className="flex flex-wrap gap-3 md:gap-4 justify-center lg:justify-start">
                    {[1, 2, 3, 4, 5].map((item, index) => (
                      <motion.button
                        key={item}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        initial={{ 
                          x: Math.random() * 200 - 100,
                          y: Math.random() * 100 - 50,
                          opacity: 0 
                        }}
                        animate={{ 
                          x: 0, 
                          y: 0, 
                          opacity: 1 
                        }}
                        transition={{ 
                          duration: 0.6, 
                          delay: 1 + index * 0.1,
                          type: "spring",
                          stiffness: 100
                        }}
                        className="border-2 border-emerald-400 text-emerald-400 hover:bg-emerald-400 hover:text-black px-4 md:px-6 py-2 rounded-full transition-all duration-300 font-medium text-sm md:text-base"
                      >
                        Explore more
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

  
        <section className="py-8 md:py-12">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            ref={scrollRef}
            className="overflow-x-auto scrollbar-hide cursor-grab active:cursor-grabbing"
            style={{ scrollBehavior: 'smooth' }}
          >
            <div className="flex space-x-0 min-w-max">
              {galleryImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 100
                  }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, zIndex: 10 }}
                  className="relative w-64 md:w-80 h-64 md:h-80 overflow-hidden cursor-pointer flex-shrink-0"
                >
                  <Image
                    src={image.url}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/20 hover:bg-black/10 transition-all duration-300"></div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Call to Action Section */}
        <section className="py-12 md:py-20 bg-gradient-to-r from-emerald-500 to-green-600">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center px-4"
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 md:mb-6">
              Create your own event and meetups
            </h2>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button className="bg-white text-emerald-600 hover:bg-emerald-50 px-6 md:px-8 py-3 md:py-4 text-base md:text-lg font-semibold rounded-full transition-all duration-300">
                Get Started
              </Button>
            </motion.div>
          </motion.div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}