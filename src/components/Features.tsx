import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { siteData } from '../data/siteData';

const features = [
  {
    title: 'Advanced CTVS Expertise, Exceptional Results',
    desc: 'Years of experience providing leading-edge cardiothoracic and vascular surgery.',
  },
  {
    title: 'Minimally Invasive Techniques for Faster Recovery',
    desc: 'Smaller incisions mean less pain and a quicker return to your life.',
  },
  {
    title: 'Comprehensive Care, From Diagnosis to Recovery',
    desc: 'Personalized treatment plans designed for your specific needs and well-being.',
  },
  {
    title: 'State-of-the-Art Technology, Superior Outcomes',
    desc: 'Cutting-edge equipment for accurate diagnoses and precise surgical interventions.',
  },
];

export default function Features() {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section className="relative py-20 bg-[#2c3e50] overflow-hidden" ref={ref}>
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Medical instruments"
          className="w-full h-full object-cover opacity-20"
        />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Dr. Sameer Chauhan : Heart & Lung Care, Expertly Delivered
          </h2>
          <p className="text-white/70 text-lg">
            Advanced CTVS solutions, personalized care, and exceptional patient outcomes.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              className="flex items-start gap-4 p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10"
            >
              <Check className="w-6 h-6 text-[#d4b896] flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-[#d4b896] mb-1">{feature.title}</h3>
                <p className="text-white/70 text-sm">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center"
        >
          <a
            href={`tel:${siteData.clinic.phone}`}
            className="inline-flex items-center gap-2 px-8 py-3 bg-[#d4b896] text-[#4c1824] font-bold rounded hover:bg-[#c4a04d] transition-all"
          >
            Book Appointment <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
