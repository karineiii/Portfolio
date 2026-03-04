import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Twitter, Send, Heart } from 'lucide-react';
import { EditableText } from './EditableText';
import { useEdit } from '../context/EditContext';

export function Contact() {
  const { data } = useEdit();
  
  return (
    <section id="contact" className="py-24 px-6 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            Contactez-moi ! 💌
          </h2>
          <p className="text-gray-600 text-lg">
            N'hésitez pas à me contacter pour discuter de projets ou d'opportunités
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <h3 className="text-2xl mb-6 text-gray-800">Get in Touch</h3>
              
              <form className="space-y-4">
                <div>
                  <label className="block text-gray-700 mb-2">Name</label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl border-2 border-purple-100 focus:border-purple-300 focus:outline-none transition-colors"
                  />
                </div>
                
                <div>
                  <label className="block text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="your.email@example.com"
                    className="w-full px-4 py-3 rounded-xl border-2 border-purple-100 focus:border-purple-300 focus:outline-none transition-colors"
                  />
                </div>
                
                <div>
                  <label className="block text-gray-700 mb-2">Message</label>
                  <textarea
                    rows={4}
                    placeholder="Tell me about your project..."
                    className="w-full px-4 py-3 rounded-xl border-2 border-purple-100 focus:border-purple-300 focus:outline-none transition-colors resize-none"
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full hover:shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <Send size={18} />
                  Send Message
                </button>
              </form>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-pink-100 to-purple-100 p-8 rounded-3xl shadow-lg">
              <h3 className="text-2xl mb-6 text-gray-800">Retrouvez-moi en ligne</h3>
              
              <div className="space-y-4">
                <a
                  href={`mailto:${data.email}`}
                  className="flex items-center gap-4 p-4 bg-white rounded-2xl hover:shadow-md transition-all group"
                >
                  <div className="bg-pink-100 p-3 rounded-full group-hover:bg-pink-200 transition-colors">
                    <Mail className="text-pink-600" size={24} />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Email</div>
                    <div className="text-gray-800">
                      <EditableText dataKey="email" placeholder="your@email.com" />
                    </div>
                  </div>
                </a>

                <a
                  href="https://github.com/karineiii"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-white rounded-2xl hover:shadow-md transition-all group"
                >
                  <div className="bg-purple-100 p-3 rounded-full group-hover:bg-purple-200 transition-colors">
                    <Github className="text-purple-600" size={24} />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">GitHub</div>
                    <div className="text-gray-800">
                      <EditableText dataKey="github" placeholder="@username" />
                    </div>
                  </div>
                </a>

                <a
                  href="https://www.linkedin.com/in/karineiii"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-white rounded-2xl hover:shadow-md transition-all group"
                >
                  <div className="bg-blue-100 p-3 rounded-full group-hover:bg-blue-200 transition-colors">
                    <Linkedin className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">LinkedIn</div>
                    <div className="text-gray-800">
                      <EditableText dataKey="linkedin" placeholder="Your Name" />
                    </div>
                  </div>
                </a>

                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-white rounded-2xl hover:shadow-md transition-all group"
                >
                  <div className="bg-cyan-100 p-3 rounded-full group-hover:bg-cyan-200 transition-colors">
                    <Twitter className="text-cyan-600" size={24} />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Twitter</div>
                    <div className="text-gray-800">
                      <EditableText dataKey="twitter" placeholder="@username" />
                    </div>
                  </div>
                </a>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-lg text-center">
              <Heart className="text-pink-500 fill-pink-500 mx-auto mb-3" size={32} />
              <p className="text-gray-700">
                Ouverte aux opportunités de stage et collaborations intéressantes !
              </p>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-600">
            Made with <Heart className="inline text-pink-500 fill-pink-500" size={16} /> by Karine • © 2026
          </p>
        </motion.div>
      </div>
    </section>
  );
}