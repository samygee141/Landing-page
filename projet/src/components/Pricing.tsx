import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/Button';
import { cn } from '../lib/utils';
import { CheckCircle2 } from 'lucide-react';

export const Pricing = () => {
  return (
    <section id="pricing" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-5xl font-bold text-slate-900 mb-6 tracking-tight"
          >
            Investissez dans <span className="text-indigo-600">votre futur.</span>
          </motion.h2>
          <p className="text-lg text-slate-600">
            Une offre unique et complète pour vous donner toutes les clés du succès.
          </p>
        </div>

        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative p-8 md:p-12 rounded-[40px] border-2 border-indigo-600 bg-white shadow-2xl max-w-xl w-full"
          >
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-indigo-600 text-white px-6 py-2 rounded-full font-bold text-sm uppercase tracking-widest">
              Offre Complète
            </div>

            <div className="text-center mb-10">
              <p className="text-slate-500 font-medium mb-2">Accès à vie</p>
              <div className="flex items-center justify-center gap-2">
                <span className="text-6xl font-extrabold text-slate-900">497€</span>
                <span className="text-slate-400 line-through text-2xl">997€</span>
              </div>
              <p className="text-indigo-600 font-semibold mt-2">Offre limitée pour la session actuelle</p>
            </div>

            <div className="space-y-4 mb-10">
              {[
                'Accès complet aux 4 modules de formation',
                'Accès à la communauté privée Discord',
                'Sessions de coaching hebdomadaires',
                'Templates Figma et code sources inclus',
                'Certification de fin de parcours',
                'Support prioritaire par email',
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                  <CheckCircle2 className="w-6 h-6 text-indigo-600 shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <Button variant="primary" className="w-full py-5 text-xl font-bold">
              Je rejoins la formation
            </Button>

            <p className="text-center text-slate-400 text-sm mt-6">
              Garantie 14 jours satisfait ou remboursé
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
