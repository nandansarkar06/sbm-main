import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { siteData } from '../data/siteData';

export default function Blogs() {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const [selectedBlog, setSelectedBlog] = useState<number | null>(null);

  const selected = siteData.blogs.find((blog) => blog.id === selectedBlog);

  return (
    <section id="blogs" className="py-20 bg-[#f5f5f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-[#2c2d3f] mb-4">
            Blogs
          </h2>
          <div className="w-24 h-1 bg-[#d4b896] mx-auto" />
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Stay informed with expert insights on heart health, surgical advances, and patient care.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteData.blogs.map((blog, i) => (
            <motion.article
              key={blog.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group bg-white rounded-xl overflow-hidden shadow-md border border-gray-100 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="p-6 pb-4">
                <h3 className="font-semibold text-[#4c1824] text-lg mb-2 group-hover:text-[#6b2436] transition-colors line-clamp-2">
                  {blog.title}
                </h3>
                <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{blog.date}</span>
                </div>
              </div>

              <div className="h-48 overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-6 pt-4">
                <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-4">
                  {blog.description}
                </p>
                <button
                  onClick={() => setSelectedBlog(blog.id)}
                  className="inline-flex items-center gap-1 px-4 py-2 border border-[#4c1824] text-[#4c1824] text-sm rounded hover:bg-[#4c1824] hover:text-white transition-all"
                >
                  Read More
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setSelectedBlog(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl"
            >
              <button
                onClick={() => setSelectedBlog(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-lg bg-white/80 hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>

              <div className="h-56 sm:h-64 overflow-hidden rounded-t-2xl">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-8">
                <div className="flex items-center gap-1.5 text-gray-400 text-sm mb-3">
                  <Calendar className="w-4 h-4" />
                  <span>{selected.date}</span>
                </div>
                <h3 className="text-2xl font-bold text-[#4c1824] mb-4">
                  {selected.title}
                </h3>
                <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                  {selected.content}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
