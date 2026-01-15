import React from 'react';
import { Gem, Sparkle, Heart } from 'lucide-react';
import { Service } from '../types';

const services: Service[] = [
  {
    id: '1',
    title: 'Nail Design Premium',
    description: 'Alongamento em fibra de vidro, gel ou blindagem. Arte encapsulada e acabamento natural impecável.',
    icon: 'nail'
  },
  {
    id: '2',
    title: 'Depilação Comfort',
    description: 'Técnicas exclusivas que minimizam a dor. Ceras especiais para peles sensíveis e tratamento pós-depilatório.',
    icon: 'wax'
  },
  {
    id: '3',
    title: 'Spa de Pés e Mãos',
    description: 'Esfoliação profunda, hidratação com parafrina térmica e massagem relaxante para renovar suas energias.',
    icon: 'spa'
  }
];

export const Services: React.FC = () => {
  return (
    <section id="servicos" className="py-24 bg-white relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif text-dark mb-4">Excelência em Cada Detalhe</h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-gray-500">
            Selecionamos os melhores produtos e técnicas do mercado para garantir não apenas beleza, mas saúde e bem-estar.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={service.id}
              className="group bg-[#fcfcfc] border border-gray-100 p-10 rounded-2xl hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-2 cursor-default"
            >
              <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-sm mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                {service.icon === 'nail' && <Sparkle size={24} />}
                {service.icon === 'wax' && <Heart size={24} />}
                {service.icon === 'spa' && <Gem size={24} />}
              </div>
              <h3 className="text-xl font-serif text-dark mb-3">{service.title}</h3>
              <p className="text-gray-500 leading-relaxed text-sm">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};