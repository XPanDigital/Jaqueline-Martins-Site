import React from 'react';
import { Star, CheckCircle2 } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="sobre" className="py-24 bg-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* Image Side */}
        <div className="relative fade-in-up">
          <div className="absolute inset-0 border-2 border-primary/30 rounded-t-[100px] rounded-b-2xl translate-x-4 translate-y-4"></div>
          <img 
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Empresária Jaqueline Martins" 
            className="relative w-full h-[500px] object-cover rounded-t-[100px] rounded-b-2xl shadow-2xl"
          />
          <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl border border-gray-100 max-w-xs hidden md:block">
            <div className="flex items-center gap-2 mb-2">
                <Star className="w-5 h-5 fill-primary text-primary" />
                <Star className="w-5 h-5 fill-primary text-primary" />
                <Star className="w-5 h-5 fill-primary text-primary" />
                <Star className="w-5 h-5 fill-primary text-primary" />
                <Star className="w-5 h-5 fill-primary text-primary" />
            </div>
            <p className="text-sm text-gray-600 italic">"Minha autoestima mudou completamente depois de conhecer o trabalho da Jaqueline Martins."</p>
          </div>
        </div>

        {/* Text Side */}
        <div className="space-y-8 fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div>
            <span className="text-primary font-bold tracking-widest text-xs uppercase mb-2 block">Nossa História</span>
            <h2 className="text-4xl md:text-5xl font-serif text-dark leading-tight">
              Mais do que estética, <br/>
              <span className="text-primary italic">um compromisso com você.</span>
            </h2>
          </div>
          
          <p className="text-gray-500 text-lg leading-relaxed">
            Olá! Sou Jaqueline Martins. Minha jornada começou no Brasil e, há 5 anos, trouxe para os Estados Unidos a excelência e o calor do atendimento brasileiro.
          </p>
          
          <p className="text-gray-500 text-lg leading-relaxed">
            Entendo que a mulher moderna busca mais do que um serviço: ela busca um momento de pausa, confiança e resultados impecáveis. Nosso estúdio foi desenhado para ser esse refúgio.
          </p>

          <div className="space-y-4 pt-2">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-dark font-serif">Técnica Brasileira</h4>
                <p className="text-sm text-gray-500">Reconhecida mundialmente pelo acabamento minucioso em unhas e depilação.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-dark font-serif">Biossegurança Absoluta</h4>
                <p className="text-sm text-gray-500">Materiais 100% esterilizados e descartáveis, seguindo rigorosos padrões de higiene dos EUA.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};