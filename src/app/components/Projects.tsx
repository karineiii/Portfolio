import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const projects = [
  {
    title: 'TrackAndTaste',
    description: 'Application mobile Android pour la découverte culinaire avec création d\'API REST, intégration OAuth2 et gestion de données',
    image: 'https://images.unsplash.com/photo-1760888549280-4aef010720bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjByZXN0YXVyYW50JTIwZm9vZHxlbnwxfHx8fDE3NzI2MzI1NTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['Android', 'Java', 'Node.js', 'Express'],
    gradient: 'from-pink-500 to-rose-500',
    github: 'https://github.com/karineiii/TrackandTaste'
  },
  {
    title: 'Audit Root-Me CTF',
    description: 'Audit complet de cybersécurité offensive avec fuzzing web, exploitation LaTeX, reverse shell et escalade de privilèges',
    image: 'https://images.unsplash.com/photo-1763128516808-785e80c1dd68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnNlY3VyaXR5JTIwaGFja2luZyUyMGNvZGV8ZW58MXx8fHwxNzcyNTIyMzgzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['Pentesting', 'LaTeX Injection', 'Pinguy', 'Linux'],
    gradient: 'from-purple-500 to-indigo-500',
    github: 'https://github.com/karineiii'
  },
  {
    title: 'Bon-Voyage & Ile-Voyage',
    description: 'Applications de voyage avec gestion d\'itinéraires et découverte de destinations',
    image: 'https://images.unsplash.com/photo-1542909356-08e5625abea7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjB2b3lhZ2UlMjBtYXB8ZW58MXx8fHwxNzcyNjMyNTU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['JavaScript', 'React', 'API REST'],
    gradient: 'from-blue-500 to-cyan-500',
    github: 'https://github.com/karineiii/Bon-voyage'
  },
  {
    title: 'Transmission Morse STM32',
    description: 'Projet embarqué de transmission de données en Morse via son, avec encodage Morse via buzzer et communication STM32',
    image: 'https://images.unsplash.com/photo-1769148023257-02df7ec903be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbWJlZGRlZCUyMHN5c3RlbXMlMjBlbGVjdHJvbmljc3xlbnwxfHx8fDE3NzI2MzI1NTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['STM32', 'UART', 'C', 'Embarqué'],
    gradient: 'from-emerald-500 to-teal-500',
    github: 'https://github.com/karineiii'
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            Mes Projets 🚀
          </h2>
          <p className="text-gray-600 text-lg">
            Quelques projets sur lesquels j'ai travaillé
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="relative overflow-hidden h-64">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-20 transition-opacity`} />
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl mb-3 text-gray-800">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-gradient-to-r from-pink-100 to-purple-100 text-purple-700 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full hover:shadow-lg transition-all"
                  >
                    <Github size={16} />
                    GitHub
                  </a>
                  <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-all">
                    <ExternalLink size={16} />
                    Details
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}