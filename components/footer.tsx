'use client';

import { motion } from 'framer-motion';
import { MessageCircle, Heart, Play, Share2 } from 'lucide-react';

export default function Footer() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <footer className="bg-neutral-dark text-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-4 gap-12 mb-12"
        >
          {/* Column 1 - About */}
          <motion.div variants={itemVariants} className="space-y-4">
            <div className="flex items-center space-x-2 font-bold text-xl mb-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">D</span>
              </div>
              <span>Dr. Dental</span>
            </div>
            <p className="text-gray-400 leading-relaxed text-sm">
              Committed to providing the highest quality dental care with compassion and professionalism for over 15 years.
            </p>
            <div className="flex gap-4 pt-4">
              <motion.a
                whileHover={{ scale: 1.2 }}
                href="#"
                className="p-2 bg-primary/20 rounded-lg hover:bg-primary transition-colors"
              >
                <MessageCircle size={18} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2 }}
                href="#"
                className="p-2 bg-primary/20 rounded-lg hover:bg-primary transition-colors"
              >
                <Heart size={18} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2 }}
                href="#"
                className="p-2 bg-primary/20 rounded-lg hover:bg-primary transition-colors"
              >
                <Play size={18} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2 }}
                href="#"
                className="p-2 bg-primary/20 rounded-lg hover:bg-primary transition-colors"
              >
                <Share2 size={18} />
              </motion.a>
            </div>
          </motion.div>

          {/* Column 2 - Services */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="font-bold text-lg">Services</h3>
            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="#" className="hover:text-primary transition-colors text-sm">
                  Cavity Filling
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors text-sm">
                  Fluoride Treatment
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors text-sm">
                  Dental Whitening
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors text-sm">
                  Crown Installation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors text-sm">
                  Oral Surgery
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Column 3 - Quick Links */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="font-bold text-lg">Company</h3>
            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="#" className="hover:text-primary transition-colors text-sm">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors text-sm">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors text-sm">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors text-sm">
                  Support
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors text-sm">
                  Contact
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Column 4 - Contact */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="font-bold text-lg">Contact</h3>
            <div className="bg-primary/20 rounded-lg p-6 border border-primary/30">
              <p className="text-sm text-gray-400 mb-3">Get in touch with us</p>
              <div className="space-y-2">
                <p className="font-semibold text-white">+1 (555) 123-4567</p>
                <p className="text-sm text-gray-400">Mon - Fri: 9:00 AM - 6:00 PM</p>
                <p className="text-sm text-gray-400">Sat: 10:00 AM - 4:00 PM</p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Section */}
        <motion.div
          variants={itemVariants}
          className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-gray-400 text-sm">
            © 2024 Dr. Dental Clinic. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Cookie Settings
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
