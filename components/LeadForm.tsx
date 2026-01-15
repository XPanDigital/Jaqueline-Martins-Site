import React, { useState } from 'react';
import { LeadForm as LeadFormType } from '../types';
import { Calendar } from 'lucide-react';

export const LeadForm: React.FC = () => {
  const [form, setForm] = useState<LeadFormType>({ name: '', phone: '', interest: 'nails' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
    }, 1000);
  };

  if (submitted) {
    return (
      <section id="contato" className="py-24 bg-white px-6">
        <div className="max-w-4xl mx-auto bg-primary/10 rounded-3xl p-12 text-center fade-in-up">
          <div className="w-20 h-20 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
            <Calendar size={40} />
          </div>
          <h2 className="text-3xl font-serif text-dark mb-4">Solicitação Recebida!</h2>
          <p className="text-gray-600 text-lg">
            Obrigada, {form.name.split(' ')[0]}. Nossa equipe entrará em contato pelo WhatsApp ({form.phone}) em instantes para confirmar seu horário exclusivo.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="contato" className="py-24 px-6 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
        <div>
           <h2 className="text-4xl md:text-5xl font-serif text-dark mb-6">
             Agende seu <br/> 
             <span className="text-primary italic">momento de cuidado</span>
           </h2>
           <p className="text-gray-500 mb-8 leading-relaxed">
             Preencha seus dados para receber nosso catálogo de horários disponíveis. 
             Atendemos com exclusividade, garantindo pontualidade e um ambiente tranquilo e seguro.
           </p>
           
           <div className="space-y-8">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center text-primary font-serif font-bold text-xl shrink-0">1</div>
                <div>
                  <h4 className="font-bold text-dark text-lg font-serif">Solicite o contato</h4>
                  <p className="text-sm text-gray-500 mt-1">Deixe seus dados no formulário ao lado.</p>
                </div>
              </div>
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center text-primary font-serif font-bold text-xl shrink-0">2</div>
                <div>
                  <h4 className="font-bold text-dark text-lg font-serif">Concierge Digital</h4>
                  <p className="text-sm text-gray-500 mt-1">Nossa equipe falará com você via WhatsApp.</p>
                </div>
              </div>
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center text-primary font-serif font-bold text-xl shrink-0">3</div>
                <div>
                  <h4 className="font-bold text-dark text-lg font-serif">Bem-vinda a Jaqueline Martins</h4>
                  <p className="text-sm text-gray-500 mt-1">Compareça ao estúdio e aproveite sua experiência.</p>
                </div>
              </div>
           </div>
        </div>

        <div className="bg-[#fcfcfc] p-8 md:p-12 rounded-3xl shadow-xl shadow-primary/5 border border-gray-100 relative">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Nome Completo</label>
              <input 
                required
                type="text" 
                id="name"
                className="w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-300"
                placeholder="Seu nome"
                value={form.name}
                onChange={e => setForm({...form, name: e.target.value})}
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Celular / WhatsApp</label>
              <input 
                required
                type="tel" 
                id="phone"
                className="w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-300"
                placeholder="+1 (555) 000-0000"
                value={form.phone}
                onChange={e => setForm({...form, phone: e.target.value})}
              />
            </div>

            <div>
              <label htmlFor="interest" className="block text-sm font-medium text-gray-700 mb-2">Interesse Principal</label>
              <select 
                id="interest"
                className="w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-gray-600"
                value={form.interest}
                onChange={e => setForm({...form, interest: e.target.value})}
              >
                <option value="nails">Design de Unhas (Nails)</option>
                <option value="wax">Depilação (Waxing)</option>
                <option value="spa">Spa Completo</option>
                <option value="other">Outros</option>
              </select>
            </div>

            <button 
              type="submit"
              className="w-full bg-primary text-white font-bold py-4 rounded-lg hover:bg-primary-dark transition-all duration-300 shadow-lg shadow-primary/20 mt-4 uppercase tracking-wider text-sm flex justify-center items-center gap-2"
            >
              Solicitar Horário VIP
            </button>
            <p className="text-center text-xs text-gray-400 mt-4">
              Your privacy is our priority.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};