import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { siteData } from '../data/siteData';

export default function About() {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="relative">
              <img
                src={siteData.doctor.image}
                alt={siteData.doctor.name}
                className="w-[90%] h-[500px] object-cover rounded-lg"
              />
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="space-y-4"
          >
            <h2 className="text-3xl font-bold text-[#4c1824] mb-4">
              About Dr. Sameer Chauhan
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Dr. Sameer Chauhan is a highly respected cardiothoracic and vascular surgeon with extensive experience in treating a wide range of heart and vascular conditions. Dr. Chauhan is dedicated to providing the highest quality surgical care to his patients, utilizing a patient-centered approach that emphasizes clear communication and shared decision-making.
            </p>

            <p className="text-gray-600 leading-relaxed">
              Dr. Sameer Chauhan offers a comprehensive range of cardiothoracic and vascular services, from diagnostic testing to surgical interventions. Our clinic is equipped with state-of-the-art technology, including advanced imaging and minimally invasive surgical equipment, to ensure accurate diagnoses and optimal treatment outcomes.
            </p>

            <p className="text-gray-600 leading-relaxed">
              Dr. Chauhan's commitment to excellence is reflected in his impressive track record of successful surgical outcomes and high patient satisfaction rates. He is board-certified in cardiothoracic and vascular surgery and is an active member of several professional organizations, including the Society of Thoracic Surgeons.
            </p>

            <button className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-[#d4b896] text-[#4c1824] rounded-full font-semibold hover:bg-[#c4a04d] transition-all">
              Read More <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
