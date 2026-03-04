import { motion } from 'motion/react';
import { Code2, Shield, Database, Zap, Star } from 'lucide-react';

const skills = [
  {
    icon: Code2,
    name: 'Développement',
    color: 'from-pink-400 to-pink-600',
    bgColor: 'bg-pink-50',
    items: ['Java & Spring Boot', 'Python & PHP', 'JavaScript & React', 'Android Studio']
  },
  {
    icon: Shield,
    name: 'Cybersécurité',
    color: 'from-purple-400 to-purple-600',
    bgColor: 'bg-purple-50',
    items: ['Audit Linux', 'Pentesting', 'XSS & Reverse Shell', 'CTF & Root-Me']
  },
  {
    icon: Database,
    name: 'Systèmes & Outils',
    color: 'from-blue-400 to-blue-600',
    bgColor: 'bg-blue-50',
    items: ['Linux (Ubuntu, Debian)', 'PostgreSQL & SQL', 'Git & GitHub', 'STM32 & UART']
  }
];

export function Skills() {
  return (
    <section className="py-24 px-6 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            Compétences & Expertise 💫
          </h2>
          <p className="text-gray-600 text-lg">
            Technologies et outils que j'utilise
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((skill, index) => {
            const IconComponent = skill.icon;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className={`${skill.bgColor} p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all`}
              >
                <div className={`inline-block p-4 bg-gradient-to-br ${skill.color} rounded-2xl mb-4`}>
                  <IconComponent className="text-white" size={32} />
                </div>
                <h3 className="text-2xl mb-4 text-gray-800">{skill.name}</h3>
                <div className="space-y-2">
                  {skill.items.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-gray-700"
                    >
                      <Star size={16} className="text-yellow-400 fill-yellow-400" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Fun stats */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-16"
        >
          <div className="text-center bg-white p-6 rounded-2xl shadow-md">
            <div className="text-3xl mb-2">20+</div>
            <div className="text-gray-600">Projets Réalisés</div>
          </div>
          <div className="text-center bg-white p-6 rounded-2xl shadow-md">
            <div className="text-3xl mb-2">3</div>
            <div className="text-gray-600">Années d'Études</div>
          </div>
          <div className="text-center bg-white p-6 rounded-2xl shadow-md">
            <div className="text-3xl mb-2">∞</div>
            <div className="text-gray-600">Tasses de Café</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}