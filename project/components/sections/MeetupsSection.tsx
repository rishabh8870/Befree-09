"use client";

import { motion } from "framer-motion";
import { meetups } from "@/lib/data";
import { CardContainer, CardBody, CardItem } from "@/components/ui/card-container";
import { Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function MeetupsSection() {
  return (
    <section className="relative py-20 bg-gray-950 overflow-hidden">
      {/* Floating Orbs */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-32 right-16 w-28 h-28 bg-gradient-to-r from-blue-500/20 to-cyan-600/20 rounded-full blur-xl"
        />
        <motion.div
          animate={{
            x: [0, 60, 0],
            y: [0, -70, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute bottom-20 left-32 w-20 h-20 bg-gradient-to-r from-purple-500/20 to-blue-600/20 rounded-full blur-xl"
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
            🤝 <span className="bg-gradient-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent">Meetups</span>
          </h2>
          <motion.div
            className="w-24 h-1 bg-gradient-to-r from-blue-400 to-cyan-500 mx-auto mb-6"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          />
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Join regular meetups with passionate communities. Learn, share, and grow together with like-minded individuals.
          </p>
        </motion.div>

        {/* Meetups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {meetups.map((meetup, index) => (
            <motion.div
              key={meetup.id}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <CardContainer className="inter-var w-full">
                <CardBody className="bg-gray-50 relative group/card dark:hover:shadow-2xl dark:hover:shadow-blue-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-full max-w-sm mx-auto h-auto rounded-xl p-6 border">
                  <CardItem
                    translateZ="50"
                    className="text-xl font-bold text-neutral-600 dark:text-white"
                  >
                    {meetup.title}
                  </CardItem>
                  <CardItem
                    as="p"
                    translateZ="60"
                    className="text-neutral-500 text-sm max-w-sm mt-2 dark:text-neutral-300"
                  >
                    {meetup.description}
                  </CardItem>
                  <CardItem translateZ="100" className="w-full mt-4">
                    <Image
                      src={meetup.image}
                      height="1000"
                      width="1000"
                      className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                      alt={meetup.title}
                    />
                  </CardItem>
                  <div className="flex justify-between items-center mt-6">
                    <CardItem
                      translateZ={20}
                      className="flex flex-col space-y-2 text-xs text-neutral-500 dark:text-neutral-400"
                    >
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{meetup.date}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-3 h-3" />
                        <span>{meetup.location}</span>
                      </div>
                    </CardItem>
                    <CardItem
                      translateZ={20}
                      as={Button}
                      className="bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white px-4 py-2 rounded-lg text-xs font-bold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
                    >
                      Join Now
                    </CardItem>
                  </div>
                </CardBody>
              </CardContainer>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}