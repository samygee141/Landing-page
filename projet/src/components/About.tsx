import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/Button';
import { cn } from '../lib/utils';
import { Star } from 'lucide-react';

export const About = () => {
  return (
    <section id="about" className="py-24 bg-slate-900 text-white overflow-hidden relative">
      {/* Ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden border-4 border-white/10 shadow-2xl bg-[#005bb5]">
              <img 
                src="/images/sam-scott.jpg" 
                alt="Sam Scott" 
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-600 rounded-3xl -z-10 rotate-12" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-indigo-500 rounded-full -z-10 animate-pulse" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <div className="flex items-center gap-1 text-indigo-400">
              {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
              <span className="ml-2 text-sm font-bold uppercase tracking-widest">Mentor Certifié</span>
            </div>
            
            <h2 className="text-4xl lg:text-6xl font-bold leading-tight">
              Je suis <span className="text-indigo-400">Sam Scott</span>, et je vais vous apprendre à créer.
            </h2>
            
            <p className="text-lg text-slate-400 leading-relaxed">
              Après avoir travaillé pour certaines des plus grandes agences de design au monde et lancé mes propres produits SaaS, j'ai réalisé que la barrière entre une idée et un produit fini était souvent simplement la technique.
            </p>
            
            <p className="text-lg text-slate-400 leading-relaxed">
              Ma mission est simple : donner aux jeunes créateurs les outils, la méthodologie et la confiance nécessaires pour bâtir un empire numérique. Pas de théorie ennuyeuse, uniquement du concret et du résultat.
            </p>

            <div className="grid grid-cols-2 gap-8 mt-4">
              <div>
                <p className="text-3xl font-bold text-white">10+ ans</p>
                <p className="text-slate-400">d'expérience Web</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">500+</p>
                <p className="text-slate-400">élèves formés</p>
              </div>
            </div>

            <Button variant="primary" className="w-fit mt-4">
              Rejoindre l'aventure
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
