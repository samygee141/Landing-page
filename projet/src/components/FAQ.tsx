import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Est-ce que je peux suivre la formation si je n\'y connais rien ?',
    answer: 'Absolument ! Le programme est conçu pour vous prendre par la main depuis le niveau zéro. On commence par les bases fondamentales avant de passer aux concepts avancés.',
  },
  {
    question: 'Combien de temps faut-il pour voir des résultats ?',
    answer: 'Cela dépend de votre investissement, mais la plupart de nos élèves créent leur premier site professionnel dès le deuxième module (environ 4 à 6 semaines).',
  },
  {
    question: 'L\'accès est-il vraiment à vie ?',
    answer: 'Oui, une fois inscrit, vous avez accès à toutes les vidéos, ressources et mises à jour futures sans jamais payer de frais supplémentaires.',
  },
  {
    question: 'Comment se passe le support ?',
    answer: 'Vous rejoignez notre communauté privée sur Discord où Sam et ses mentors répondent à vos questions quotidiennement. Vous n\'êtes jamais seul.',
  },
];

export const FAQ = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
            Questions <span className="text-indigo-600">Fréquentes</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem key={index} faq={faq} />
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQItem = ({ faq }: { faq: typeof faqs[0] }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden transition-all duration-300">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
      >
        <span className="font-bold text-slate-900">{faq.question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronDown className="w-5 h-5 text-slate-400" />
        </motion.div>
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        className="overflow-hidden"
      >
        <div className="p-6 pt-0 text-slate-600 leading-relaxed border-t border-slate-50">
          {faq.answer}
        </div>
      </motion.div>
    </div>
  );
};
