import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { siteData } from '../data/siteData';

export default function Testimonials() {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const [current, setCurrent] = useState(0);

  const itemsPerPage = 3;
  const totalPages = Math.ceil(siteData.testimonials.length / itemsPerPage);
  const startIdx = current * itemsPerPage;
  const visibleTestimonials = siteData.testimonials.slice(startIdx, startIdx + itemsPerPage);

  return (
    <section id="testimonials" className="py-20 bg-[#f5f5f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-[#2c2d3f] mb-4">
            Testimonials
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <AnimatePresence mode="wait">
          <div className="grid md:grid-cols-3 gap-6 min-h-[400px]">
            {visibleTestimonials.map((testimonial, i) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-md border border-gray-100"
              >
                {/* Avatar */}
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 rounded-full bg-gray-300 flex items-center justify-center">
                    <svg className="w-8 h-8 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                    </svg>
                  </div>
                </div>

                {/* Name */}
                <h3 className="text-center font-semibold text-[#2c2d3f] mb-2">
                  {testimonial.name}
                </h3>

                {/* Stars */}
                <div className="flex justify-center gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 text-yellow-400" fill="currentColor" />
                  ))}
                </div>

                {/* Text */}
                <p className="text-gray-600 text-sm leading-relaxed text-center line-clamp-6">
                  "{testimonial.text}"
                </p>
              </motion.div>
            ))}
          </div>
        </AnimatePresence>

        {/* Navigation Dots */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === current
                    ? 'bg-[#4c1824] w-6'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
