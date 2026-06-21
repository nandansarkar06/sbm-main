import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const faqs = [
  {
    question: 'What should I bring to my first appointment?',
    answer:
      'Please bring your medical history, current medications, insurance details, and any previous test results. This helps us provide a more accurate evaluation and treatment plan.',
  },
  {
    question: 'Do you offer virtual consultations?',
    answer:
      'Yes, we offer teleconsultations for follow-up visits and initial assessments when appropriate. Contact our team to schedule a virtual appointment.',
  },
  {
    question: 'How do I prepare for cardiac surgery?',
    answer:
      'Our care team will provide preoperative instructions, including fasting guidelines, medication adjustments, and tests. We also offer education to help you feel confident before surgery.',
  },
  {
    question: 'What insurance plans do you accept?',
    answer:
      'We accept many major insurance providers. Please contact our office with your insurance details so we can verify coverage before your visit.',
  },
];

export default function FrequentlyAskedQuestions() {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section id="faq" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-[#2c2d3f] mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Get answers to common patient questions about appointments, surgery preparation, and our clinic services.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2">
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 25 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm"
            >
              <h3 className="text-xl font-semibold text-[#2c2d3f] mb-3">
                {faq.question}
              </h3>
              <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
