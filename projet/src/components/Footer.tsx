import React from 'react';
import { Button } from './ui/Button';
import { cn } from '../lib/utils';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-20 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">S</div>
              <span className="text-xl font-bold tracking-tight">SAM SCOTT</span>
            </div>
            <p className="text-slate-400 max-w-sm leading-relaxed">
              L'académie moderne pour les futurs créateurs du web. Apprenez, construisez et monétisez vos compétences avec une méthodologie prouvée.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-6">Navigation</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#features" className="hover:text-white transition-colors">Avantages</a></li>
              <li><a href="#curriculum" className="hover:text-white transition-colors">Programme</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">À propos</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Tarifs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Légal</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Conditions Générales</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Politique de Confidentialité</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Mentions Légales</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Sam Scott. Tous droits réservés.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Twitter</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Instagram</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
