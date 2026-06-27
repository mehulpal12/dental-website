'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Clock } from 'lucide-react';
import { useState } from 'react';

export default function Appointment() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-12"
        >
          {/* Left Column - Form */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold text-neutral-dark mb-3">
                Make an Appointment Today!
              </h2>
              <p className="text-neutral-gray text-lg">
                Book your dental appointment with our experienced team.
              </p>
            </div>

            <form className="space-y-6">
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-semibold text-neutral-dark mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name..."
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-neutral-dark placeholder-neutral-gray focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                />
              </motion.div>

              <motion.div variants={itemVariants}>
                <label className="block text-sm font-semibold text-neutral-dark mb-2">
                  Your Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number..."
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-neutral-dark placeholder-neutral-gray focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                />
              </motion.div>

              <motion.div variants={itemVariants}>
                <label className="block text-sm font-semibold text-neutral-dark mb-2">
                  Choose a Service
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-neutral-dark focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                >
                  <option value="">Select a service...</option>
                  <option value="filling">Cavity Filling</option>
                  <option value="fluoride">Fluoride Treatment</option>
                  <option value="whitening">Dental Whitening</option>
                  <option value="crown">Crown Installation</option>
                  <option value="checkup">General Checkup</option>
                </select>
              </motion.div>

              <motion.button
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="w-full px-8 py-3.5 bg-primary text-white rounded-full font-semibold transition-all hover:shadow-xl"
              >
                Submit
              </motion.button>
            </form>
          </motion.div>

          {/* Right Column - Map & Info */}
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-8">
            {/* Map Placeholder */}
            <motion.div variants={itemVariants}>
              <div className="h-72 bg-gradient-to-br from-primary to-accent rounded-2xl overflow-hidden shadow-2xl relative flex items-center justify-center">
                <div className="text-center">
                  <MapPin size={48} className="text-white/70 mx-auto mb-4" />
                  <p className="text-white font-semibold">Clinic Location Map</p>
                </div>
              </div>
            </motion.div>

            {/* Contact Info Cards */}
            <motion.div variants={containerVariants} className="space-y-4">
              {/* Phone */}
              <motion.div
                variants={itemVariants}
                className="p-6 bg-card rounded-lg border border-border shadow-md hover:shadow-lg transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Phone size={24} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-dark">Call Us</p>
                    <p className="text-neutral-gray mt-1">+1 (555) 123-4567</p>
                    <p className="text-neutral-gray">+1 (555) 123-4568</p>
                  </div>
                </div>
              </motion.div>

              {/* Address */}
              <motion.div
                variants={itemVariants}
                className="p-6 bg-card rounded-lg border border-border shadow-md hover:shadow-lg transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <MapPin size={24} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-dark">Address</p>
                    <p className="text-neutral-gray mt-1">123 Dental Street</p>
                    <p className="text-neutral-gray">New York, NY 10001</p>
                  </div>
                </div>
              </motion.div>

              {/* Hours */}
              <motion.div
                variants={itemVariants}
                className="p-6 bg-card rounded-lg border border-border shadow-md hover:shadow-lg transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Clock size={24} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-dark">Hours</p>
                    <p className="text-neutral-gray mt-1">Mon - Fri: 9:00 AM - 6:00 PM</p>
                    <p className="text-neutral-gray">Sat: 10:00 AM - 4:00 PM</p>
                    <p className="text-neutral-gray">Sun: Closed</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
