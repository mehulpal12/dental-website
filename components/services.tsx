'use client';

import { motion } from 'framer-motion';
import { Zap, Smile, Sparkles, Scissors } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Scissors,
      title: 'Cavity Filling',
      description: 'Expert cavity treatment and filling to restore your tooth',
    },
    {
      icon: Sparkles,
      title: 'Fluoride Treatment',
      description: 'Strengthen your teeth with professional fluoride therapy',
    },
    {
      icon: Smile,
      title: 'Dental Whitening',
      description: 'Brighten your smile with our advanced whitening solutions',
    },
    {
      icon: Zap,
      title: 'Crown Installation',
      description: 'Durable and natural-looking crowns for damaged teeth',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wide">Our Services</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-neutral-dark mt-3">
            What We Offer You
          </h2>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0, 86, 210, 0.1)' }}
                className="p-8 bg-gradient-to-br from-primary to-primary rounded-2xl text-white shadow-lg transition-all cursor-pointer group"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="mb-4"
                >
                  <Icon size={40} className="text-white/90" />
                </motion.div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-white/80 text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
