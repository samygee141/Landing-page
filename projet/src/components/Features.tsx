import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';
import { Zap, Layout, Globe, TrendingUp } from 'lucide-react';

const features = [
  {
    title: 'Apprentissage Accéléré',
    description: 'Une méthode optimisée pour passer de débutant à expert sans perdre de temps avec des concepts inutiles.',
    icon: Zap,
    color: 'text-yellow-500',
    bgColor: 'bg-yellow-50',
  },
  {
    title: 'Design Premium',
    description: 'Ne créez pas juste des sites, créez des expériences. Apprenez les secrets du design moderne et épuré.',
    icon: Layout,
    color: 'text-indigo-500',
    bgColor: 'bg-indigo-50',
  },
  {
    title: 'Optimisation SEO',
    description: 'Un beau site ne sert à rien s\'il n\'est pas vu. Maîtrisez le référencement pour attirer des clients.',
    icon: Globe,
    color: 'text-blue-500',
    bgColor: 'bg-blue-50',
  },
  {
    title: 'Monétisation Rapide',
    description: 'Apprenez comment vendre vos services et fixer vos prix pour transformer vos compétences en revenus.',
    icon: TrendingUp,
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-50',
  },
];

export const Features = () => {
  return (
    <section id="features" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-5xl font-bold text-slate-900 mb-6 tracking-tight"
          >
            Tout ce dont vous avez besoin pour <span className="text-indigo-600">réussir.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600"
          >
            Une approche complète qui allie technique, design et business pour vous propulser sur le marché du web.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-8 bg-white rounded-3xl border border-slate-200 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300"
            >
              <div className={cn('w-12 h-12 rounded-2xl flex items-center justify-center mb-6', feature.bgColor)}>
                <feature.icon className={cn('w-6 h-6', feature.color)} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
