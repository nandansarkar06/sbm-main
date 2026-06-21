import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  Stethoscope,
  Cpu,
  HeartPulse,
  Wind,
  Activity,
  ShieldCheck,
  Zap,
  X,
} from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { siteData } from '../data/siteData';

const iconMap: Record<string, React.ElementType> = {
  Heart,
  Stethoscope,
  Cpu,
  HeartPulse,
  Wind,
  Activity,
  ShieldCheck,
  Zap,
};

export default function Services() {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const [selectedService, setSelectedService] = useState<number | null>(null);

  const selected = siteData.services.find((s) => s.id === selectedService);

  return (
    <section id="services" className="py-20 bg-[#4c1824]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Our Services
          </h2>
          <div className="w-24 h-1 bg-[#d4b896] mx-auto" />
        </motion.div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteData.services.map((service, i) => {
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                onClick={() => setSelectedService(service.id)}
                className="group relative bg-[#4c1824] border border-[#d4b896]/30 rounded-lg overflow-hidden cursor-pointer hover:border-[#d4b896] transition-all duration-300"
              >
                {/* Service Image */}
                <div className="h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                
                {/* Content */}
                <div className="p-6">
                  <h3 className="font-semibold text-[#d4b896] mb-2 group-hover:text-[#e7bf5c] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-white/70 text-sm leading-relaxed line-clamp-3 mb-4">
                    {service.description}
                  </p>
                  <button className="inline-flex items-center gap-1 px-4 py-2 border border-[#d4b896] text-[#d4b896] text-sm rounded hover:bg-[#d4b896] hover:text-[#4c1824] transition-all">
                    Read More
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl p-8"
            >
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
              {(() => {
                const Icon = iconMap[selected.icon] || Heart;
                return (
                  <>
                    <div className="w-14 h-14 rounded-xl bg-[#4c1824]/10 flex items-center justify-center mb-4">
                      <Icon className="w-7 h-7 text-[#4c1824]" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#4c1824] mb-3">
                      {selected.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-6">
                      {selected.description}
                    </p>
                    <a
                      href={`tel:${siteData.clinic.phone}`}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#4c1824] text-white rounded-lg font-semibold hover:bg-[#3d131d] transition-colors"
                    >
                      Book Consultation
                    </a>
                  </>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
