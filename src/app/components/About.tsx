import { motion } from 'motion/react';
import { Heart, Coffee, Code } from 'lucide-react';
import { EditableText } from './EditableText';

export function About() {
  return (
    <section id="about" className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            À propos de moi ✨
          </h2>
          <p className="text-gray-600 text-lg">
            Un peu plus sur qui je suis et ce que j'aime
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-3xl p-8 shadow-lg">
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                <EditableText dataKey="aboutText1" as="textarea" />
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                <EditableText dataKey="aboutText2" as="textarea" />
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <div className="flex items-start gap-4 bg-pink-50 p-6 rounded-2xl">
              <div className="bg-pink-200 p-3 rounded-full">
                <Heart className="text-pink-600" size={24} />
              </div>
              <div>
                <h3 className="text-xl mb-2 text-gray-800">Curieuse</h3>
                <p className="text-gray-600">
                  Toujours à la recherche de nouveaux défis techniques et de vulnérabilités à explorer
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-purple-50 p-6 rounded-2xl">
              <div className="bg-purple-200 p-3 rounded-full">
                <Code className="text-purple-600" size={24} />
              </div>
              <div>
                <h3 className="text-xl mb-2 text-gray-800">Rigoureuse</h3>
                <p className="text-gray-600">
                  Analyse méthodique et attention aux détails dans le code et la sécurité
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-blue-50 p-6 rounded-2xl">
              <div className="bg-blue-200 p-3 rounded-full">
                <Coffee className="text-blue-600" size={24} />
              </div>
              <div>
                <h3 className="text-xl mb-2 text-gray-800">Créative</h3>
                <p className="text-gray-600">
                  Approche innovante pour résoudre des problèmes complexes
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}