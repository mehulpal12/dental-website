'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Blog() {
  const posts = [
    {
      category: 'PROMO',
      categoryColor: 'bg-red-100 text-red-700',
      title: 'August Special Offer',
      description: 'Discount up to 80% on selected dental services. Limited time offer!',
      icon: '🎉',
      cta: 'GET PROMO',
    },
    {
      category: 'TIPS',
      categoryColor: 'bg-blue-100 text-blue-700',
      title: 'The Secret of Dental Health',
      description: 'Learn the key secrets to maintaining excellent dental health for life.',
      icon: '✨',
      cta: 'READ NOW',
    },
    {
      category: 'TIPS',
      categoryColor: 'bg-green-100 text-green-700',
      title: 'Whitening Secrets',
      description: 'Discover professional tips to keep your smile bright and white.',
      icon: '🌟',
      cta: 'CHECK OUT',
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
    <section id="blog" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wide">
            Tips, News & Promos
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-neutral-dark mt-3">
            Latest Updates
          </h2>
        </motion.div>

        {/* Blog Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {posts.map((post, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all bg-card border border-border"
            >
              {/* Card Header */}
              <div className="h-40 bg-gradient-to-br from-secondary to-primary-light flex items-center justify-center relative overflow-hidden">
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="text-6xl"
                >
                  {post.icon}
                </motion.div>

                <div className="absolute top-4 right-4">
                  <span className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${post.categoryColor}`}>
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold text-neutral-dark line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-neutral-gray text-sm leading-relaxed">
                  {post.description}
                </p>

                <motion.button
                  whileHover={{ gap: 8 }}
                  className="mt-6 w-full px-6 py-3 bg-primary text-white rounded-full font-semibold text-sm flex items-center justify-center gap-2 transition-all hover:shadow-lg group"
                >
                  {post.cta}
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* See All Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <button className="text-primary font-semibold hover:underline flex items-center gap-2 mx-auto group">
            See all posts
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
