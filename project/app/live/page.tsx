"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Clock, MapPin, Users, Play } from "lucide-react";
import { Header } from "@/components/sections/Header";
import { FloatingDockNav, FloatingDockMobileNav } from "@/components/sections/FloatingDockNav";
import { Footer } from "@/components/sections/Footer";
import { Button } from "@/components/ui/button";
import { CardContainer, CardBody, CardItem } from "@/components/ui/card-container";
import Image from "next/image";

const heroImages = [
  {
    id: 1,
    url: "https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&w=800",
    title: "Mountain Adventure",
    description: "Explore breathtaking mountain landscapes"
  },
  {
    id: 2,
    url: "https://images.pexels.com/photos/1761279/pexels-photo-1761279.jpeg?auto=compress&cs=tinysrgb&w=800",
    title: "Ocean Waves",
    description: "Experience the power of nature"
  },
  {
    id: 3,
    url: "https://images.pexels.com/photos/1366957/pexels-photo-1366957.jpeg?auto=compress&cs=tinysrgb&w=800",
    title: "Forest Trail",
    description: "Discover hidden forest paths"
  },
  {
    id: 4,
    url: "https://images.pexels.com/photos/1323550/pexels-photo-1323550.jpeg?auto=compress&cs=tinysrgb&w=800",
    title: "Desert Sunset",
    description: "Witness stunning desert sunsets"
  },
  {
    id: 5,
    url: "https://images.pexels.com/photos/1366630/pexels-photo-1366630.jpeg?auto=compress&cs=tinysrgb&w=800",
    title: "City Lights",
    description: "Urban adventures await"
  }
];

const recommendedEvents = [
  {
    id: 1,
    title: "Cooking Event",
    description: "Learn to cook delicious meals",
    image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400",
    date: "Dec 25, 2024",
    location: "Kitchen Studio",
    attendees: 24,
    price: "Book Tickets"
  },
  {
    id: 2,
    title: "Cooking Event",
    description: "Master the art of baking",
    image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400",
    date: "Dec 26, 2024",
    location: "Culinary Center",
    attendees: 18,
    price: "Book Tickets"
  },
  {
    id: 3,
    title: "Cooking Event",
    description: "International cuisine workshop",
    image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400",
    date: "Dec 27, 2024",
    location: "Food Academy",
    attendees: 32,
    price: "Book Tickets"
  },
  {
    id: 4,
    title: "Cooking Event",
    description: "Healthy cooking techniques",
    image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400",
    date: "Dec 28, 2024",
    location: "Wellness Kitchen",
    attendees: 15,
    price: "Book Tickets"
  },
  {
    id: 5,
    title: "Cooking Event",
    description: "Dessert making masterclass",
    image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400",
    date: "Dec 29, 2024",
    location: "Sweet Studio",
    attendees: 20,
    price: "Book Tickets"
  },
  {
    id: 6,
    title: "Cooking Event",
    description: "BBQ and grilling workshop",
    image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400",
    date: "Dec 30, 2024",
    location: "Outdoor Kitchen",
    attendees: 28,
    price: "Book Tickets"
  },
  {
    id: 7,
    title: "Cooking Event",
    description: "Vegetarian cooking class",
    image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400",
    date: "Dec 31, 2024",
    location: "Green Kitchen",
    attendees: 22,
    price: "Book Tickets"
  },
  {
    id: 8,
    title: "Cooking Event",
    description: "Wine pairing dinner",
    image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400",
    date: "Jan 1, 2025",
    location: "Wine Bar",
    attendees: 16,
    price: "Book Tickets"
  }
];

export default function LivePage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div className="bg-black text-white min-h-screen">
      <Header />
      <FloatingDockNav />
      <FloatingDockMobileNav />
      
      <main className="pt-16">
        {/* Hero Section with Scrollable Pictures */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Scrollable Background Images */}
          <div className="absolute inset-0 z-0">
            <div className="flex animate-scroll">
              {/* First set of images */}
              {heroImages.concat(heroImages).map((image, index) => (
                <div
                  key={`scroll-${index}`}
                  className="relative flex-shrink-0 w-screen h-screen"
                >
                  <Image
                    src={image.url}
                    alt={image.title}
                    fill
                    className="object-cover"
                    priority={index < 2}
                  />
                  {/* Live Badge */}
                  <div className="absolute top-8 right-8 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold animate-pulse z-10">
                    🔴 LIVE
                  </div>
                </div>
              ))}
            </div>
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-black/80 z-10"></div>
          </div>

          {/* Hero Content */}
          <div className="relative z-20 text-center max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
                Experience{" "}
                <span className="relative">
                  <span className="bg-gradient-to-r from-red-400 to-pink-500 bg-clip-text text-transparent">
                    Live Events
                  </span>
                  {/* Animated Live Icon */}
                  <motion.div
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.7, 1, 0.7],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute -top-2 -right-8"
                  >
                    <div className="w-6 h-6 bg-red-500 rounded-full animate-pulse"></div>
                  </motion.div>
                </span>
              </h1>
              
              <motion.p
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-lg md:text-xl lg:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
              >
                Join live events happening right now around the world. Connect with passionate communities, 
                share experiences in real-time, and be part of something amazing with{" "}
                <span className="text-emerald-400 font-semibold">BeFree Live</span>.
              </motion.p>

              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-6 justify-center"
              >
                <Button
                  className="bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-500/25"
                >
                  🔴 Join Live Now
                </Button>
                <Button
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white hover:text-black px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105 backdrop-blur-sm"
                >
                  📅 Schedule Event
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Carousel Section */}
        <section className="py-20 px-4 bg-gray-950">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <h2 className="text-3xl font-bold text-emerald-400 mb-4 text-center">🎬 Featured Live Events</h2>
            <p className="text-gray-400 text-center max-w-2xl mx-auto">
              Discover amazing live events happening around the world
            </p>
          </motion.div>

          {/* Carousel Container */}
          <div className="relative max-w-6xl mx-auto">
            {/* Main Carousel */}
            <div className="relative h-96 overflow-hidden rounded-3xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, x: 300 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -300 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="absolute inset-0"
                >
                  <Image
                    src={heroImages[currentSlide].url}
                    alt={heroImages[currentSlide].title}
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  
                  {/* Content Overlay */}
                  <div className="absolute bottom-8 left-8 right-8 text-white">
                    <motion.h3
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      className="text-3xl font-bold mb-2 drop-shadow-lg"
                    >
                      {heroImages[currentSlide].title}
                    </motion.h3>
                    <motion.p
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      className="text-lg text-gray-200 drop-shadow-md mb-4"
                    >
                      {heroImages[currentSlide].description}
                    </motion.p>
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                    >
                      <Button className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full">
                        <Play className="w-4 h-4 mr-2" />
                        Join Live
                      </Button>
                    </motion.div>
                  </div>

                  {/* Live Badge */}
                  <div className="absolute top-6 right-6 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold animate-pulse">
                    🔴 LIVE
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Side Cards */}
              <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
                <motion.div
                  whileHover={{ scale: 1.05, x: 10 }}
                  className="w-32 h-48 rounded-2xl overflow-hidden shadow-xl border-2 border-white/20 cursor-pointer"
                  onClick={prevSlide}
                >
                  <Image
                    src={heroImages[(currentSlide - 1 + heroImages.length) % heroImages.length].url}
                    alt="Previous"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40" />
                </motion.div>
              </div>

              <div className="absolute right-4 top-1/2 -translate-y-1/2 z-10">
                <motion.div
                  whileHover={{ scale: 1.05, x: -10 }}
                  className="w-32 h-48 rounded-2xl overflow-hidden shadow-xl border-2 border-white/20 cursor-pointer"
                  onClick={nextSlide}
                >
                  <Image
                    src={heroImages[(currentSlide + 1) % heroImages.length].url}
                    alt="Next"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40" />
                </motion.div>
              </div>
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center justify-center mt-8 space-x-6">
              {/* Previous Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={prevSlide}
                className="w-12 h-12 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center text-white transition-colors duration-300"
              >
                <ChevronLeft className="w-6 h-6" />
              </motion.button>

              {/* Dots Indicator */}
              <div className="flex space-x-3">
                {heroImages.map((_, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.8 }}
                    onClick={() => goToSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentSlide
                        ? 'bg-emerald-500 scale-125'
                        : 'bg-gray-600 hover:bg-gray-500'
                    }`}
                  />
                ))}
              </div>

              {/* Next Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={nextSlide}
                className="w-12 h-12 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center text-white transition-colors duration-300"
              >
                <ChevronRight className="w-6 h-6" />
              </motion.button>
            </div>
          </div>
        </section>

        {/* Recommended Events Section */}
        <section className="px-4 py-12">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <h2 className="text-2xl font-bold text-emerald-400 mb-2">Recommended Events</h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {recommendedEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <CardContainer className="inter-var w-full">
                  <CardBody className="bg-gray-50 relative group/card dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-full max-w-sm mx-auto h-auto rounded-xl p-6 border">
                    <CardItem
                      translateZ="50"
                      className="text-xl font-bold text-neutral-600 dark:text-white"
                    >
                      {event.title}
                    </CardItem>
                    <CardItem
                      as="p"
                      translateZ="60"
                      className="text-neutral-500 text-sm max-w-sm mt-2 dark:text-neutral-300"
                    >
                      {event.description}
                    </CardItem>
                    <CardItem translateZ="100" className="w-full mt-4 relative">
                      <Image
                        src={event.image}
                        height="1000"
                        width="1000"
                        className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                        alt={event.title}
                      />
                      {/* Live Badge */}
                      <div className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold animate-pulse">
                        LIVE
                      </div>
                      {/* Plus Button */}
                      <CardItem
                        translateZ="120"
                        className="absolute top-3 left-3 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center shadow-lg hover:bg-emerald-400 transition-colors duration-300 cursor-pointer"
                      >
                        <span className="text-white text-sm font-bold">+</span>
                      </CardItem>
                    </CardItem>
                    <div className="flex justify-between items-center mt-6">
                      <CardItem
                        translateZ={20}
                        className="flex flex-col space-y-2 text-xs text-neutral-500 dark:text-neutral-400"
                      >
                        <div className="flex items-center space-x-1">
                          <Clock className="w-3 h-3 text-emerald-400" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-3 h-3 text-emerald-400" />
                          <span>{event.location}</span>
                        </div>
                      </CardItem>
                      <div className="flex flex-col items-end space-y-2">
                        <CardItem
                          translateZ={20}
                          as={Button}
                          className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white px-4 py-2 rounded-lg text-xs font-bold hover:shadow-lg hover:shadow-emerald-500/25 transition-all duration-300"
                        >
                          {event.price}
                        </CardItem>
                        <CardItem
                          translateZ={10}
                          className="flex items-center space-x-1 text-xs text-neutral-500 dark:text-neutral-400 bg-gray-800/50 rounded-full px-2 py-1"
                        >
                          <Users className="w-3 h-3 text-emerald-400" />
                          <span className="font-medium">{event.attendees}</span>
                        </CardItem>
                      </div>
                    </div>
                  </CardBody>
                </CardContainer>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}