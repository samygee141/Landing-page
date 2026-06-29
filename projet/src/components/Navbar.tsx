import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/Button';
import { cn } from '../lib/utils';

export const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 mx-auto max-w-7xl',
        'backdrop-blur-md bg-white/70 border-b border-slate-200/50'
      )}
    >
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">S</div>
        <span className="text-xl font-bold tracking-tight text-slate-900">SAM SCOTT</span>
      </div>
      
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
        <a href="#features" className="hover:text-indigo-600 transition-colors">Avantages</a>
        <a href="#curriculum" className="hover:text-indigo-600 transition-colors">Programme</a>
        <a href="#about" className="hover:text-indigo-600 transition-colors">À propos</a>
        <a href="#pricing" className="hover:text-indigo-600 transition-colors">Tarifs</a>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="primary" className="text-sm py-2 px-4">
          S'inscrire maintenant
        </Button>
      </div>
    </motion.nav>
  );
};
