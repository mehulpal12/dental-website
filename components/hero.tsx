'use client';

import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          {/* Left Column */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl font-bold text-neutral-dark leading-tight">
                Keep Your Smile <span className="text-primary">Clean & Great</span>
              </h1>
              <p className="text-lg text-neutral-gray leading-relaxed">
                Every day we justify the trust of our clients with high quality services, professional dentists and nurses. Your dental health is our priority.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3.5 bg-primary text-white rounded-full font-semibold transition-all hover:shadow-xl"
              >
                More About Us
              </motion.button>
            </div>

          </motion.div>

          {/* Right Column */}
          <motion.div variants={itemVariants}>
            <div className="relative h-96 sm:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <Image 
                src="/images/img.avif" 
                alt="Happy Patient" 
                fill
                className="object-cover"
                priority
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
