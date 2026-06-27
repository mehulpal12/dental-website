'use client';

import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export default function Doctors() {
  const [currentDoctor, setCurrentDoctor] = useState(0);

  const doctors = [
    {
      name: 'Dr. Louise Ashley',
      title: 'General Dentist',
      specialization: 'Cosmetic & General Dentistry',
      experience: '12 years',
      bio: 'Expert in cosmetic dentistry and smile design with a passion for patient care.',
    },
    {
      name: 'Dr. Monica Rourke',
      title: 'Orthodontist',
      specialization: 'Orthodontics & Alignment',
      experience: '10 years',
      bio: 'Specialist in creating perfect smiles through advanced orthodontic techniques.',
    },
    {
      name: 'Dr. James Wilson',
      title: 'Oral Surgeon',
      specialization: 'Oral Surgery & Implants',
      experience: '15 years',
      bio: 'Experienced surgeon specializing in dental implants and complex extractions.',
    },
  ];

  const nextDoctor = () => {
    setCurrentDoctor((prev) => (prev + 1) % doctors.length);
  };

  const prevDoctor = () => {
    setCurrentDoctor((prev) => (prev - 1 + doctors.length) % doctors.length);
  };

  const doctor = doctors[currentDoctor];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  return (
    <section id="doctors" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wide">Our Team</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-neutral-dark mt-3">
            Qualified Doctors
          </h2>
        </motion.div>

        {/* Carousel */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          {/* Doctor Image */}
          <motion.div
            key={currentDoctor}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            transition={{ duration: 0.5 }}
            className="relative h-96 rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <div className="text-center">
                <div className="text-8xl mb-4">👨‍⚕️</div>
                <p className="text-white font-semibold text-lg">{doctor.name}</p>
              </div>
            </div>
          </motion.div>

          {/* Doctor Info */}
          <motion.div
            key={`info-${currentDoctor}`}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-4xl font-bold text-neutral-dark mb-2">
                {doctor.name}
              </h3>
              <p className="text-primary font-semibold text-lg">{doctor.title}</p>
            </div>

            <div className="space-y-4 border-l-4 border-primary pl-6">
              <div>
                <p className="text-neutral-gray text-sm uppercase tracking-wide">Specialization</p>
                <p className="font-semibold text-neutral-dark">{doctor.specialization}</p>
              </div>
              <div>
                <p className="text-neutral-gray text-sm uppercase tracking-wide">Experience</p>
                <p className="font-semibold text-neutral-dark">{doctor.experience}</p>
              </div>
            </div>

            <p className="text-neutral-gray text-base leading-relaxed italic">
              &quot;{doctor.bio}&quot;
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3.5 bg-primary text-white rounded-full font-semibold transition-all hover:shadow-xl"
            >
              Schedule Appointment
            </motion.button>

            {/* Carousel Controls */}
            <div className="flex items-center gap-4 pt-8 border-t border-border">
              <button
                onClick={prevDoctor}
                className="p-2 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition-all"
              >
                <ChevronLeft size={20} />
              </button>

              <div className="flex gap-2 flex-1">
                {doctors.map((_, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setCurrentDoctor(index)}
                    className={`h-3 rounded-full transition-all ${
                      index === currentDoctor
                        ? 'bg-primary w-8'
                        : 'bg-border w-3 hover:bg-neutral-gray'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextDoctor}
                className="p-2 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition-all"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
