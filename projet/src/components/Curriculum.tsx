import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';
import { CheckCircle2 } from 'lucide-react';

const modules = [
  {
    title: 'Module 1 : Les Fondations',
    items: ['Introduction au Web', 'HTML5 & CSS3 Modernes', 'Architecture d\'un site', 'Responsive Design'],
    description: 'Maîtrisez les bases indispensables pour construire des pages web solides et adaptables.',
  },
  {
    title: 'Module 2 : L\'Art du Design',
    items: ['Principes de l\'UI/UX', 'Maquettage avec Figma', 'Théorie des couleurs & Typographie', 'Psychologie de conversion'],
    description: 'Apprenez à créer des interfaces visuellement époustouflantes qui captivent vos visiteurs.',
  },
  {
    title: 'Module 3 : Développement Avancé',
    items: ['JavaScript Essentiel', 'Frameworks Modernes', 'Animations Fluides', 'Optimisation Performance'],
    description: 'Rendez vos sites interactifs et rapides grâce aux technologies de pointe.',
  },
  {
    title: 'Module 4 : Business & Lancement',
    items: ['Stratégie de Prix', 'Acquisition de Clients', 'Gestion de Projet', 'Déploiement & Hébergement'],
    description: 'Transformez vos compétences en business rentable et lancez vos premiers projets.',
  },
];

export const Curriculum = () => {
  return (
    <section id="curriculum" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-5xl font-bold text-slate-900 mb-6 tracking-tight"
          >
            Un parcours <span className="text-indigo-600">structuré</span> vers le succès.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600"
          >
            De zéro à pro. Nous vous guidons pas à pas à travers un programme intensif et pratique.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {modules.map((module, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 rounded-3xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-indigo-100 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-lg shadow-lg shadow-indigo-200">
                  {index + 1}
                </div>
                <h3 className="text-2xl font-bold text-slate-900">{module.title}</h3>
              </div>
              
              <p className="text-slate-600 mb-8 leading-relaxed">
                {module.description}
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {module.items.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-indigo-500 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
