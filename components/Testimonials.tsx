import React from 'react';
import { Star } from 'lucide-react';
import { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Ana Clara Souza',
    role: 'Advogada',
    content: 'O ambiente é impecável e o atendimento superou todas as minhas expectativas. Saí me sentindo renovada!',
    rating: 5
  },
  {
    id: '2',
    name: 'Mariana Duarte',
    role: 'Empresária',
    content: 'Difícil encontrar profissionais tão detalhistas. Minhas unhas nunca duraram tanto e com tanta naturalidade.',
    rating: 5
  },
  {
    id: '3',
    name: 'Fernanda Lins',
    role: 'Arquiteta',
    content: 'A depilação é realmente diferenciada, quase indolor. O cuidado com a higiene é visível em tudo.',
    rating: 5
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section id="depoimentos" className="py-24 bg-primary/5">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-serif text-dark text-center mb-16">
          Histórias de <span className="text-primary">Confiança</span>
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-white p-8 rounded-2xl shadow-sm relative">
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-primary text-primary" />
                ))}
              </div>
              <p className="text-gray-600 italic mb-6 leading-relaxed">"{t.content}"</p>
              <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
                 <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-xs font-bold text-gray-500">
                    {t.name.charAt(0)}
                 </div>
                 <div>
                    <h4 className="font-bold text-dark text-sm">{t.name}</h4>
                    <p className="text-xs text-primary">{t.role}</p>
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};