import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { siteData } from '../data/siteData';

export default function Contact() {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: Phone,
      label: 'Call Us Now',
      value: siteData.clinic.phone,
      href: `tel:${siteData.clinic.phone}`,
    },
    {
      icon: Mail,
      label: 'Mail Us Now',
      value: siteData.clinic.email,
      href: `mailto:${siteData.clinic.email}`,
    },
    {
      icon: MapPin,
      label: 'Address',
      value: siteData.clinic.address,
      href: '#',
    },
    {
      icon: Clock,
      label: 'Working Hours',
      value: siteData.clinic.hours,
      href: '#',
    },
  ];

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-[#2c2d3f] mb-4">
            Get In Touch With Us
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We value open communication and are always here to assist you with your healthcare needs.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-4"
          >
            {contactInfo.map((item, i) => (
              <a
                key={i}
                href={item.href}
                className="flex items-start gap-4 p-5 rounded-xl bg-gray-50 hover:bg-gray-100 transition-all group"
              >
                <div className="w-12 h-12 rounded-lg bg-[#4c1824]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#4c1824]/20 transition-colors">
                  <item.icon className="w-5 h-5 text-[#4c1824]" />
                </div>
                <div>
                  <div className="text-sm text-gray-500 mb-1">{item.label}</div>
                  <div className="text-[#2c2d3f] font-medium">{item.value}</div>
                </div>
              </a>
            ))}

            {/* Branches */}
            <div className="p-6 rounded-xl bg-[#4c1824] text-white mt-6">
              <h3 className="font-bold text-lg mb-4">Our Branches</h3>
              <div className="space-y-4">
                {siteData.branches.map((branch, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#d4b896] flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold">{branch.city}</div>
                      <div className="text-white/70 text-sm">{branch.address}</div>
                      <div className="text-white/50 text-xs mt-1">{branch.timing}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="bg-gray-50 rounded-2xl p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-[#2c2d3f] mb-2">Thank You!</h3>
                  <p className="text-gray-600">
                    Your message has been received. We will get back to you shortly.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#4c1824]/20 focus:border-[#4c1824] transition-all"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#4c1824]/20 focus:border-[#4c1824] transition-all"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#4c1824]/20 focus:border-[#4c1824] transition-all"
                        placeholder="+91-XXXXXXXXXX"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#4c1824]/20 focus:border-[#4c1824] transition-all resize-none"
                      placeholder="Describe your concern or inquiry..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-[#4c1824] text-white rounded-lg font-semibold hover:bg-[#3d131d] transition-all"
                  >
                    <Send className="w-4 h-4" />
                    Contact Us
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
