import { motion } from 'motion/react';
import { Sparkles, ArrowDown } from 'lucide-react';
import { EditableText } from './EditableText';

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 px-6 relative overflow-hidden">
      {/* Floating decorative elements */}
      <motion.div
        className="absolute top-20 left-10 text-pink-300"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <Sparkles size={32} />
      </motion.div>
      <motion.div
        className="absolute bottom-32 right-20 text-purple-300"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <Sparkles size={24} />
      </motion.div>
      <motion.div
        className="absolute top-40 right-32 text-blue-300"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <Sparkles size={28} />
      </motion.div>

      <div className="text-center max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <div className="inline-block mb-4 px-4 py-2 bg-white/70 rounded-full shadow-sm">
            <span className="text-purple-600">✨ Bienvenue sur mon portfolio</span>
          </div>
          <h1 className="text-6xl md:text-7xl mb-4 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
            Hi, I'm <EditableText dataKey="name" placeholder="Your Name" />! 👋
          </h1>
          <p className="text-2xl md:text-3xl text-gray-700 mb-2">
            <EditableText dataKey="title" placeholder="Your Title" />
          </p>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            <EditableText dataKey="bio" placeholder="Your bio" />
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex gap-4 justify-center flex-wrap"
        >
          <a
            href="#projects"
            className="px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full hover:shadow-lg transition-all hover:scale-105"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-8 py-3 bg-white text-purple-600 rounded-full hover:shadow-lg transition-all hover:scale-105 border-2 border-purple-200"
          >
            Get In Touch
          </a>
        </motion.div>

        <motion.div
          className="mt-16"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <a href="#about" className="inline-block text-purple-400">
            <ArrowDown size={32} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}