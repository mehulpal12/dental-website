'use client';

import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

export default function WhyDentist() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  };

  const benefits = [
    'Helps prevent tooth decay',
    'Protects against periodontal (gum) disease',
    'Prevents tooth and bone loss',
    'Maintains overall oral health',
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          {/* Left Column - Image */}
          <motion.div
            whileInView={{ x: 0 }}
            initial={{ x: -50 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-8 bg-primary/5 rounded-3xl blur-3xl -z-10" />
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
              <Image 
                src="/dental-smile.png" 
                alt="Professional Dental Care" 
                fill
                className="object-cover"
                priority
              />
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <motion.div variants={itemVariants}>
              <span className="text-primary font-semibold text-sm uppercase tracking-wide">Why It's Important</span>
              <h2 className="text-4xl sm:text-5xl font-bold text-neutral-dark mt-3 leading-tight">
                Why Visiting Your Dentist is So Important?
              </h2>
            </motion.div>

            <motion.p variants={itemVariants} className="text-neutral-gray text-lg leading-relaxed">
              Visiting the dentist regularly will not only help keep your teeth and mouth healthy, but will also help keep the rest of your body healthy. Regular dental care is essential for your overall well-being.
            </motion.p>

            <motion.div variants={containerVariants} className="space-y-4 pt-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex items-start gap-4"
                >
                  <CheckCircle2 size={24} className="text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-neutral-gray text-base leading-relaxed">{benefit}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.button
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-8 px-8 py-3.5 bg-primary text-white rounded-full font-semibold transition-all hover:shadow-xl"
            >
              Read More
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
