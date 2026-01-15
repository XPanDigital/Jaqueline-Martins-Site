import React from 'react';
import { ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="experiencia" className="relative w-full h-screen min-h-[600px] flex items-center bg-[#fcfcfc] overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/10 rounded-l-[100px] -z-0 hidden md:block" />
      
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center z-10 w-full">
        
        {/* Text Content */}
        <div className="space-y-8 fade-in-up">
          <div className="inline-block px-3 py-1 bg-primary/20 text-primary-dark rounded-full text-xs font-bold tracking-widest uppercase mb-4">
            Estética Premium
          </div>
          <h1 className="text-5xl md:text-6xl font-serif text-dark leading-[1.1]">
            Descubra sua <br />
            <span className="text-primary italic">melhor versão</span>
          </h1>
          <p className="text-gray-500 text-lg leading-relaxed max-w-md">
            Um refúgio de autocuidado onde técnica de excelência encontra conforto absoluto. Especialistas em unhas artísticas e depilação delicada.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a 
              href="#contato"
              className="group flex items-center justify-center gap-3 bg-primary text-white px-8 py-4 rounded-full text-base font-medium transition-all hover:bg-primary-dark shadow-lg shadow-primary/30"
            >
              Agendar Experiência
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#servicos"
              className="flex items-center justify-center gap-3 border border-gray-300 text-gray-600 px-8 py-4 rounded-full text-base font-medium hover:border-primary hover:text-primary transition-colors bg-white"
            >
              Nossos Serviços
            </a>
          </div>
        </div>

        {/* Image Content */}
        <div className="relative h-[500px] w-full hidden md:block">
           <div className="absolute inset-0 bg-primary rounded-tr-[80px] rounded-bl-[80px] transform rotate-3 opacity-20"></div>
           <img 
            src="https://picsum.photos/600/800?grayscale" 
            alt="Mulher elegante com unhas feitas" 
            className="absolute inset-0 w-full h-full object-cover rounded-tr-[80px] rounded-bl-[80px] shadow-2xl transform -rotate-2 hover:rotate-0 transition-transform duration-700"
           />
        </div>
      </div>
    </section>
  );
};