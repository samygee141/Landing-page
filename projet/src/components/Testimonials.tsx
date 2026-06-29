import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

const testimonials = [
  {
    name: 'Lucas Bernard',
    role: 'Freelance Web Designer',
    content: 'La formation de Sam a totalement changé ma vision du web. Je suis passé de "je bidouille" à "je crée des sites professionnels" en 3 mois. Mon premier client m\'a payé 1200€ !',
    image: 'https://i.pravatar.cc/150?u=lucas',
  },
  {
    name: 'Emma Petit',
    role: 'Entrepreneure',
    content: 'Le module sur le design et la conversion est une pépite. Mon site a maintenant un taux de conversion bien plus élevé. L\'approche est moderne et très concrète.',
    image: 'https://i.pravatar.cc/150?u=emma',
  },
  {
    name: 'Thomas Morel',
    role: 'Développeur Junior',
    content: 'L\'aspect business est ce que j\'ai préféré. Savoir coder c\'est bien, savoir vendre ses services c\'est mieux. Sam nous donne toutes les clés pour réussir.',
    image: 'https://i.pravatar.cc/150?u=thomas',
  },
];

export const Testimonials = () => {
  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-5xl font-bold text-slate-900 mb-6 tracking-tight"
          >
            Ils ont sauté le pas. <br />
            <span className="text-indigo-600">Et vous ?</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="flex items-center gap-4 mb-6">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="font-bold text-slate-900">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
              <p className="text-slate-600 italic leading-relaxed flex-grow">
                "{t.content}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
