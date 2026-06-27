'use client';

import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    'Handled by general dentists and professional specialists',
    'Professional dental care of the highest standards',
    'Up-to-date dental technologies and techniques',
    'Cooperating with various insurance companies',
    'On-site oral health care services to schools and corporates',
    '80K+ satisfied patients trusted our clinic',
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="why-us" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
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
            <div className="relative h-96 bg-gradient-to-br from-secondary to-primary-light rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-6xl mb-4">👨‍👩‍👧‍👦</p>
                  <p className="text-neutral-dark font-semibold">Happy Families</p>
                </div>
              </div>
            </div>

            {/* Rating Badge */}
            <motion.div
              whileInView={{ y: 0, opacity: 1 }}
              initial={{ y: 20, opacity: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-6 -right-6 bg-card p-6 rounded-2xl shadow-2xl border border-border"
            >
              <div className="flex items-center gap-2 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="font-bold text-neutral-dark">4.8/5.0 Rating</p>
              <p className="text-sm text-neutral-gray">2,400+ Reviews</p>
            </motion.div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8"
          >
            <motion.div variants={itemVariants}>
              <span className="text-primary font-semibold text-sm uppercase tracking-wide">Why Choose Us</span>
              <h2 className="text-4xl sm:text-5xl font-bold text-neutral-dark mt-3 leading-tight">
                Why Dr. Dental Clinic?
              </h2>
            </motion.div>

            <motion.div variants={containerVariants} className="space-y-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex items-start gap-4"
                >
                  <Check size={24} className="text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-neutral-gray text-base">{feature}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
