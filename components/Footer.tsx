import React from 'react';
import { Instagram, Facebook, MapPin, Phone, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-white pt-20 pb-10">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-12 border-b border-white/10 pb-16">
        <div className="col-span-1 md:col-span-2 space-y-6">
           <div className="flex items-center gap-2">
              <span className="text-3xl font-serif tracking-widest font-bold text-white uppercase">
                  JAQUELINE MARTINS
              </span>
           </div>
           <p className="text-gray-400 max-w-sm leading-relaxed text-sm">
             Um espaço dedicado à beleza e bem-estar da mulher moderna. Trazendo a excelência da técnica brasileira para os Estados Unidos.
           </p>
           <div className="flex gap-4 pt-2">
             <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors text-white">
               <Instagram size={18} />
             </a>
             <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors text-white">
               <Facebook size={18} />
             </a>
             <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors text-white">
               <Mail size={18} />
             </a>
           </div>
        </div>

        <div>
          <h4 className="text-lg font-serif mb-6 text-primary">Links Rápidos</h4>
          <ul className="space-y-3 text-gray-400 text-sm">
            <li><a href="#sobre" className="hover:text-white transition-colors">Quem Somos</a></li>
            <li><a href="#servicos" className="hover:text-white transition-colors">Nossos Serviços</a></li>
            <li><a href="#portfolio" className="hover:text-white transition-colors">Galeria</a></li>
            <li><a href="#depoimentos" className="hover:text-white transition-colors">Depoimentos</a></li>
          </ul>
        </div>

        <div>
           <h4 className="text-lg font-serif mb-6 text-primary">Contato</h4>
           <ul className="space-y-4 text-gray-400 text-sm">
            <li className="flex items-start gap-3">
              <Phone size={18} className="text-primary mt-0.5" />
              <span>+1 (407) 555-0123<br/><span className="text-xs text-gray-500">Agendamento via WhatsApp</span></span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-primary mt-0.5" />
              <span>8550 International Dr,<br/>Orlando, FL 32819</span>
            </li>
           </ul>
        </div>
      </div>
      <div className="mt-8 text-center text-gray-600 text-xs">
        <p>© {new Date().getFullYear()} Jaqueline Martins. All rights reserved.</p>
      </div>
    </footer>
  );
};