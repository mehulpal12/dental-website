'use client';

import { motion } from 'framer-motion';
import { User, Menu, X } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';
import { ThemeToggle } from './theme-toggle';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Why Us', href: '#why-us' },
    { label: 'Doctors', href: '#doctors' },
    { label: 'Blog', href: '#blog' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-border shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="#" className="flex items-center space-x-2 font-bold text-xl">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">D</span>
            </div>
            <span className="hidden sm:block text-primary">Dr. Dental</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-neutral-gray hover:text-primary transition-colors text-sm font-medium"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            <ThemeToggle />

            <button className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full hover:bg-secondary transition-colors">
              <User size={20} className="text-neutral-gray" />
            </button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden sm:block px-6 py-2.5 bg-primary text-white rounded-full font-semibold text-sm transition-all hover:shadow-lg"
            >
              Book Now
            </motion.button>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden pb-4 border-t border-border"
          >
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="block px-4 py-2 text-neutral-gray hover:text-primary hover:bg-secondary transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <button className="w-full m-4 px-6 py-2.5 bg-primary text-white rounded-full font-semibold text-sm">
              Book Now
            </button>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
